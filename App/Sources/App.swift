// Knight School for iOS: a small native shell that shows the web app.
import SwiftUI
import WebKit

private let fallbackURL = URL(string: "https://knight-school-lln15x-preview.freebuff.site/")!

@main
struct KnightSchool: App {
    var body: some Scene {
        WindowGroup { WebScreen() }
    }
}

struct WebScreen: View {
    @State private var loading = true

    private var url: URL {
        guard let value = Bundle.main.object(forInfoDictionaryKey: "AppURL") as? String,
              let url = URL(string: value) else { return fallbackURL }
        return url
    }

    var body: some View {
        ZStack {
            Color(red: 0.97, green: 0.98, blue: 0.98).ignoresSafeArea()
            WebView(url: url, loading: $loading)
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
        let view = WKWebView(frame: .zero, configuration: config)
        view.navigationDelegate = context.coordinator
        view.isOpaque = false
        view.backgroundColor = .clear
        view.load(URLRequest(url: url))
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate {
        private let loading: Binding<Bool>

        init(loading: Binding<Bool>) { self.loading = loading }

        func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
            loading.wrappedValue = false
        }

        func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
            loading.wrappedValue = false
        }

        func webView(_ webView: WKWebView, didFailProvisionalNavigation navigation: WKNavigation!, withError error: Error) {
            loading.wrappedValue = false
        }
    }
}
