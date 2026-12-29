// Knight School for the Mac: the same web app as the iPhone and iPad app, in a native window.
// It runs from the copy bundled in the app (served under app://local/), so it works with no connection.
import AppKit
import AuthenticationServices
import SwiftUI
import StoreKit
import WebKit

/// The page tells the app which theme it wears, so the window background and the appearance match.
final class MacTheme: ObservableObject {
    static let shared = MacTheme()
    @Published var dark = false
    @Published var background = Color(red: 0.957, green: 0.945, blue: 0.918) // #f4f1ea, Sober

    func set(dark: Bool, hex: String) {
        let clean = hex.trimmingCharacters(in: CharacterSet(charactersIn: "#"))
        guard clean.count == 6, let value = UInt32(clean, radix: 16) else { return }
        self.dark = dark
        background = Color(red: Double((value >> 16) & 0xFF) / 255, green: Double((value >> 8) & 0xFF) / 255, blue: Double(value & 0xFF) / 255)
    }
}

@main
struct KnightSchoolMac: App {
    var body: some Scene {
        Window("Knight School", id: "main") {
            MacRoot()
                .frame(minWidth: 420, minHeight: 640)
        }
        .defaultSize(width: 560, height: 900)
    }
}

struct MacRoot: View {
    @ObservedObject private var theme = MacTheme.shared

    var body: some View {
        ZStack {
            theme.background.ignoresSafeArea()
            MacWebView()
        }
        .preferredColorScheme(theme.dark ? .dark : .light)
    }
}

struct MacWebView: NSViewRepresentable {
    func makeCoordinator() -> Coordinator { Coordinator() }

    func makeNSView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.setURLSchemeHandler(AppSchemeHandler(), forURLScheme: AppSchemeHandler.scheme)
        config.userContentController.add(context.coordinator, name: "theme")
        config.userContentController.add(context.coordinator, name: "rate")
        // Sign in with Apple and iCloud sync, the same bridges as the iPhone and iPad app.
        config.userContentController.add(context.coordinator, name: "apple")
        config.userContentController.addScriptMessageHandler(context.coordinator.cloud, contentWorld: .page, name: "cloud")
        // The page checks these: who is signed in, no reminders on the Mac, no Low Power Mode.
        config.userContentController.addUserScript(
            WKUserScript(source: "window.__isMac = true; window.__appleUser = \(AppleAccount.json(AppleAccount.load())); window.__lowPower = false;", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        let view = WKWebView(frame: .zero, configuration: config)
        context.coordinator.webView = view
        view.navigationDelegate = context.coordinator
        view.uiDelegate = context.coordinator
        view.allowsMagnification = false
        view.load(URLRequest(url: AppSchemeHandler.home))
        return view
    }

    func updateNSView(_ view: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler,
        ASAuthorizationControllerDelegate, ASAuthorizationControllerPresentationContextProviding {
        weak var webView: WKWebView?
        let cloud = CloudBridge()

        override init() {
            super.init()
            cloud.onExternalChange = { [weak self] in
                self?.webView?.evaluateJavaScript("window.onCloudChange && window.onCloudChange()")
            }
        }

        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            if message.name == "theme", let body = message.body as? [String: Any] {
                let dark = body["dark"] as? Bool ?? false
                let hex = body["bg"] as? String ?? ""
                DispatchQueue.main.async { MacTheme.shared.set(dark: dark, hex: hex) }
            }
            if message.name == "rate" {
                DispatchQueue.main.async { SKStoreReviewController.requestReview() }
            }
            if message.name == "apple" {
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
            if let data = credential.identityToken, let token = String(data: data, encoding: .utf8),
               token.range(of: "^[A-Za-z0-9._-]+$", options: .regularExpression) != nil {
                webView?.evaluateJavaScript("window.onAppleToken && window.onAppleToken('\(token)')")
            }
        }

        func authorizationController(controller: ASAuthorizationController, didCompleteWithError error: Error) {
            if (error as? ASAuthorizationError)?.code == .canceled { return }
            webView?.evaluateJavaScript("window.onAppleError && window.onAppleError()")
        }

        func presentationAnchor(for controller: ASAuthorizationController) -> ASPresentationAnchor {
            webView?.window ?? ASPresentationAnchor()
        }

        private func push(_ account: AppleAccount?) {
            webView?.evaluateJavaScript("window.onAppleUser && window.onAppleUser(\(AppleAccount.json(account)))")
        }

        // Links to other sites open in the browser, never inside the game window.
        func webView(_ webView: WKWebView, decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping @MainActor (WKNavigationActionPolicy) -> Void) {
            if let url = navigationAction.request.url, let scheme = url.scheme?.lowercased(), scheme == "http" || scheme == "https" {
                NSWorkspace.shared.open(url)
                decisionHandler(.cancel)
            } else {
                decisionHandler(.allow)
            }
        }

        // The page asks "Resign this game?" and similar with window.confirm.
        func webView(_ webView: WKWebView, runJavaScriptConfirmPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor (Bool) -> Void) {
            let alert = NSAlert()
            alert.messageText = message
            alert.addButton(withTitle: "OK")
            alert.addButton(withTitle: "Cancel")
            completionHandler(alert.runModal() == .alertFirstButtonReturn)
        }

        func webView(_ webView: WKWebView, runJavaScriptAlertPanelWithMessage message: String,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor () -> Void) {
            let alert = NSAlert()
            alert.messageText = message
            alert.addButton(withTitle: "OK")
            alert.runModal()
            completionHandler()
        }

        // Choosing a picture for your profile.
        func webView(_ webView: WKWebView, runOpenPanelWith parameters: WKOpenPanelParameters,
                     initiatedByFrame frame: WKFrameInfo, completionHandler: @escaping @MainActor ([URL]?) -> Void) {
            let panel = NSOpenPanel()
            panel.allowsMultipleSelection = parameters.allowsMultipleSelection
            panel.canChooseDirectories = false
            panel.begin { result in completionHandler(result == .OK ? panel.urls : nil) }
        }
    }
}
