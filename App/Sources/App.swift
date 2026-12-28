// Knight School for iOS: a small native shell that shows the web app.
import AuthenticationServices
import AVFoundation
import StoreKit
import SwiftUI
import WebKit

private let fallbackURL = AppSchemeHandler.home

/// The page tells the shell which theme it wears, so the status bar and the colour behind the web view match.
final class ThemeState: ObservableObject {
    static let shared = ThemeState()
    @Published var dark = false
    @Published var background = Color(red: 0.957, green: 0.945, blue: 0.918) // #f4f1ea, Sober

    func set(dark: Bool, hex: String) {
        let clean = hex.trimmingCharacters(in: CharacterSet(charactersIn: "#"))
        guard clean.count == 6, let value = UInt32(clean, radix: 16) else { return }
        self.dark = dark
        background = Color(red: Double((value >> 16) & 0xFF) / 255, green: Double((value >> 8) & 0xFF) / 255, blue: Double(value & 0xFF) / 255)
    }
}

struct Root: View {
    @ObservedObject private var theme = ThemeState.shared

    var body: some View {
        WebScreen()
            .preferredColorScheme(theme.dark ? .dark : .light)
            .onOpenURL { PushBridge.shared.open(url: $0) } // knightschool://join/CODE
    }
}

@main
struct KnightSchool: App {
    @UIApplicationDelegateAdaptor(AppDelegate.self) private var appDelegate

    init() {
        // Sounds and music are played by the web page (Web Audio). Without this, iOS mutes them whenever the ringer
        // switch is on silent. Mixing keeps the player's own music playing underneath.
        try? AVAudioSession.sharedInstance().setCategory(.playback, mode: .default, options: [.mixWithOthers])
        try? AVAudioSession.sharedInstance().setActive(true)
        // After a call, Siri or another app's audio the session can be left inactive: switch it back on.
        let wake = { _ = try? AVAudioSession.sharedInstance().setActive(true) }
        NotificationCenter.default.addObserver(forName: UIApplication.didBecomeActiveNotification, object: nil, queue: .main) { _ in wake() }
        NotificationCenter.default.addObserver(forName: AVAudioSession.interruptionNotification, object: nil, queue: .main) { note in
            if let raw = note.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt, AVAudioSession.InterruptionType(rawValue: raw) == .ended { wake() }
        }
    }

    var body: some Scene {
        WindowGroup {
            Root()
        }
    }
}

struct WebScreen: View {
    @State private var loading = true
    @ObservedObject private var theme = ThemeState.shared

    private var url: URL {
        guard let value = Bundle.main.object(forInfoDictionaryKey: "AppURL") as? String,
              let url = URL(string: value) else { return fallbackURL }
        return url
    }

    var body: some View {
        ZStack {
            theme.background.ignoresSafeArea() // the page background, set by the page
            // Edge to edge: the page pads itself for the notch and the home bar, so no bars show.
            WebView(url: url, loading: $loading).ignoresSafeArea()
            if loading {
                ProgressView().controlSize(.large)
            }
        }
    }
}

struct WebView: UIViewRepresentable {
    let url: URL
    @Binding var loading: Bool

    func makeCoordinator() -> Coordinator { Coordinator(loading: $loading) }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.allowsInlineMediaPlayback = true
        // The page asks for Sign in with Apple through the "apple" message handler.
        // The web app is bundled in the app and served here, so everything works offline.
        config.setURLSchemeHandler(AppSchemeHandler(), forURLScheme: AppSchemeHandler.scheme)
        config.userContentController.add(context.coordinator, name: "apple")
        config.userContentController.add(context.coordinator, name: "notify")
        config.userContentController.add(context.coordinator, name: "haptic")
        config.userContentController.add(context.coordinator, name: "theme")
        config.userContentController.add(context.coordinator, name: "rate")
        config.userContentController.add(context.coordinator, name: "push")
        config.userContentController.addScriptMessageHandler(context.coordinator.cloud, contentWorld: .page, name: "cloud")
        var boot = "window.__appleUser = \(AppleAccount.json(AppleAccount.load())); window.__lowPower = \(ProcessInfo.processInfo.isLowPowerModeEnabled);"
        #if DEBUG
        boot += " window.__errs = []; window.addEventListener('error', e => window.__errs.push(String(e.message) + ' @' + e.filename + ':' + e.lineno)); window.addEventListener('unhandledrejection', e => window.__errs.push('rejection: ' + String(e.reason)));"
        #endif
        config.userContentController.addUserScript(
            WKUserScript(source: boot, injectionTime: .atDocumentStart, forMainFrameOnly: true))
        let view = WKWebView(frame: .zero, configuration: config)
        context.coordinator.webView = view
        PushBridge.shared.webView = view
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        view.isOpaque = false
        view.backgroundColor = .clear
        view.scrollView.backgroundColor = .clear
        view.scrollView.contentInsetAdjustmentBehavior = .never
        view.scrollView.bounces = false
        view.load(URLRequest(url: url))
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler,
        ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
        private let loading: Binding<Bool>
        weak var webView: WKWebView?
        let cloud = CloudBridge()

        init(loading: Binding<Bool>) {
            self.loading = loading
            super.init()
            cloud.onExternalChange = { [weak self] in
                self?.webView?.evaluateJavaScript("window.onCloudChange && window.onCloudChange()")
            }
            // Low Power Mode: tell the page so it can save battery (the evaluation bar goes quiet).
            NotificationCenter.default.addObserver(forName: .NSProcessInfoPowerStateDidChange, object: nil, queue: .main) { [weak self] _ in
                let low = ProcessInfo.processInfo.isLowPowerModeEnabled
                self?.webView?.evaluateJavaScript("window.__lowPower = \(low); window.onPowerState && window.onPowerState(\(low))")
            }
        }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            loading.wrappedValue = false
            PushBridge.shared.pageReady()
            #if DEBUG
            // Debug builds log what the page really contains, so offline loading can be checked without a screen.
            DispatchQueue.main.asyncAfter(deadline: .now() + 4) {
                let probe = """
                JSON.stringify({ url: location.href, title: document.title, tabbar: !!document.querySelector('.tabbar'),
                  welcome: !document.getElementById('welcome')?.classList.contains('hidden'),
                  bodyHeight: document.body.scrollHeight, worker: typeof Worker, errors: window.__errs || [] })
                """
                webView.evaluateJavaScript(probe) { result, error in
                    NSLog("KS-PROBE %@ %@", String(describing: result), String(describing: error))
                }
                // Does Stockfish (a WebAssembly worker, bundled in the app) start and answer?
                let stockfish = """
                const m = await import('./js/analysis.js');
                const started = Date.now();
                const a = await m.analyzeFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1', { sfDepth: 12, sfTime: 300 });
                return JSON.stringify({ analysis: a, ms: Date.now() - started });
                """
                webView.callAsyncJavaScript(stockfish, arguments: [:], in: nil, in: .page) { outcome in
                    NSLog("KS-SF %@", String(describing: outcome))
                }
            }
            #endif
            // Sign out if the user revoked Sign in with Apple for this app in Settings.
            guard let account = AppleAccount.load() else { return }
            Task { @MainActor in
                if await AppleAccount.stillAuthorized(account) == false {
                    AppleAccount.clear()
                    push(nil)
                }
            }
        }

        // MARK: JavaScript dialogs
        // Without these, a page's confirm() silently answers "no", so "Delete account" would do nothing.

        func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor (Bool) -> Void) {
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "Cancel", style: .cancel) { _ in completionHandler(false) })
            alert.addAction(UIAlertAction(title: "OK", style: .destructive) { _ in completionHandler(true) })
            present(alert, from: webView) { completionHandler(false) }
        }

        func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor () -> Void) {
            let alert = UIAlertController(title: nil, message: message, preferredStyle: .alert)
            alert.addAction(UIAlertAction(title: "OK", style: .default) { _ in completionHandler() })
            present(alert, from: webView) { completionHandler() }
        }

        private func present(_ alert: UIAlertController, from webView: WKWebView, orElse fallback: () -> Void) {
            guard var top = webView.window?.rootViewController else { fallback(); return }
            while let next = top.presentedViewController { top = next }
            top.present(alert, animated: true)
        }

        // MARK: Sign in with Apple

        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            if message.name == "notify" {
                Reminders.handle(message.body)
                return
            }
            if message.name == "push" {
                PushBridge.shared.handle(message.body)
                return
            }
            if message.name == "theme" {
                if let body = message.body as? [String: Any] {
                    let dark = body["dark"] as? Bool ?? false
                    let hex = body["bg"] as? String ?? ""
                    DispatchQueue.main.async { ThemeState.shared.set(dark: dark, hex: hex) }
                }
                return
            }
            if message.name == "haptic" {
                Haptics.play(message.body as? String)
                return
            }
            if message.name == "rate" {
                // The system decides whether to show the rating sheet; the page only asks at a happy moment.
                if let scene = UIApplication.shared.connectedScenes.first(where: { $0.activationState == .foregroundActive }) as? UIWindowScene {
                    SKStoreReviewController.requestReview(in: scene)
                }
                return
            }
            switch message.body as? String {
            case "signIn":
                let request = ASAuthorizationAppleIDProvider().createRequest()
                request.requestedScopes = [.fullName, .email]
                let auth = ASAuthorizationController(authorizationRequests: [request])
                auth.delegate = self
                auth.presentationContextProvider = self
                auth.performRequests()
            case "signOut":
                AppleAccount.clear()
                push(nil)
            case "deleteAccount":
                if let account = AppleAccount.load() { cloud.deleteAll(userID: account.userID) }
                AppleAccount.clear()
                push(nil)
            default:
                break
            }
        }

        func authorizationController(controller: ASAuthorizationController, didCompleteWithAuthorization authorization: ASAuthorization) {
            guard let credential = authorization.credential as? ASAuthorizationAppleIDCredential else { return }
            var account = AppleAccount.from(credential)
            // Apple sends name and email only once: reuse what another device saved in iCloud.
            if let saved = cloud.savedAccount(userID: account.userID) {
                if account.name.isEmpty { account.name = saved.name }
                if account.email.isEmpty { account.email = saved.email }
            }
            account.save()
            cloud.saveAccount(account)
            push(account)
            // Online play needs Apple's identity token (it proves who you are to the game server). It is only
            // handed to the page; the page decides whether to use it.
            if let data = credential.identityToken, let token = String(data: data, encoding: .utf8),
               token.range(of: "^[A-Za-z0-9._-]+$", options: .regularExpression) != nil {
                webView?.evaluateJavaScript("window.onAppleToken && window.onAppleToken('\(token)')")
            }
        }

        func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
            // A cancelled sheet is not an error. Tell the page about real failures.
            if (error as? ASAuthorizationError)?.code == .canceled { return }
            webView?.evaluateJavaScript("window.onAppleError && window.onAppleError()")
        }

        func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
            webView?.window ?? ASPresentationAnchor()
        }

        private func push(_ account: AppleAccount?) {
            webView?.evaluateJavaScript("window.onAppleUser && window.onAppleUser(\(AppleAccount.json(account)))")
        }

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            loading.wrappedValue = false
        }

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            loading.wrappedValue = false
            // No connection: show a message with a retry link instead of a blank page.
            let retry = Bundle.main.object(forInfoDictionaryKey: "AppURL") as? String ?? fallbackURL.absoluteString
            let page = """
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <body style="font-family:-apple-system;text-align:center;padding:30vh 24px 0;color:#eef2f9;background:#0e1522">
            <h2>You are offline</h2><p>Knight School needs a connection to load.</p>
            <p><a href="\(retry)" style="font-size:20px">Try again</a></p></body>
            """
            webView.loadHTMLString(page, baseURL: nil)
        }
    }
}
