// Online play: push notifications and links from outside the page.
// The page talks to this through the "push" message handler:
//   "register"            ask for permission and register with APNs (the page does this when the first online game starts)
//   { openGame: id|null } which game is on screen (a push for it is not shown as a banner)
//   { badge: n }          games waiting for your move, shown on the app icon
// and receives: window.onPushToken(hex, env), window.onOpenGame(id), window.onJoinCode(code).
// Anything that arrives before the page has loaded is also left in window.__pushToken, __pendingGame and
// __pendingJoinCode, and replayed once the page is ready.
import UIKit
import UserNotifications
import WebKit

final class PushBridge: NSObject, UNUserNotificationCenterDelegate {
    static let shared = PushBridge()
    weak var webView: WKWebView?
    private var openGameID: String?
    private var pending: [String] = []
    private var ready = false

    #if DEBUG
    private let environment = "sandbox"
    #else
    private let environment = "production" // TestFlight and the App Store use the production APNs servers
    #endif

    // MARK: From the page

    func handle(_ body: Any) {
        if let action = body as? String {
            if action == "register" { register() }
            return
        }
        guard let dict = body as? [String: Any] else { return }
        if dict.keys.contains("openGame") { openGameID = Self.clean(dict["openGame"] as? String, pattern: "^[A-Za-z0-9]{1,64}$") }
        if let badge = dict["badge"] as? Int { UNUserNotificationCenter.current().setBadgeCount(max(0, badge)) }
    }

    private func register() {
        let center = UNUserNotificationCenter.current()
        center.requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
            guard granted else { return }
            DispatchQueue.main.async { UIApplication.shared.registerForRemoteNotifications() }
        }
    }

    // MARK: To the page

    func pageReady() {
        ready = true
        let scripts = pending
        pending = []
        for script in scripts { run(script) }
    }

    private func run(_ script: String) {
        guard ready, let webView else {
            pending.append(script)
            return
        }
        DispatchQueue.main.async { webView.evaluateJavaScript(script) }
    }

    func didRegister(deviceToken: Data) {
        let hex = deviceToken.map { String(format: "%02x", $0) }.joined()
        run("window.__pushToken = '\(hex)'; window.onPushToken && window.onPushToken('\(hex)', '\(environment)')")
    }

    func openGame(_ id: String) {
        guard let id = Self.clean(id, pattern: "^[A-Za-z0-9]{1,64}$") else { return }
        run("window.__pendingGame = '\(id)'; window.onOpenGame && window.onOpenGame('\(id)')")
    }

    func joinCode(_ code: String) {
        guard let code = Self.clean(code.uppercased(), pattern: "^[A-Z0-9]{4,16}$") else { return }
        run("window.__pendingJoinCode = '\(code)'; window.onJoinCode && window.onJoinCode('\(code)')")
    }

    /// knightschool://join/CODE opens the join flow, knightschool://game/ID opens a game.
    func open(url: URL) {
        guard url.scheme == "knightschool" else { return }
        let value = url.lastPathComponent
        switch url.host {
        case "join": joinCode(value)
        case "game": openGame(value)
        default: break
        }
    }

    /// Only plain identifiers are ever put into JavaScript.
    private static func clean(_ value: String?, pattern: String) -> String? {
        guard let value, value.range(of: pattern, options: .regularExpression) != nil else { return nil }
        return value
    }

    // MARK: UNUserNotificationCenterDelegate

    func userNotificationCenter(_ center: UNUserNotificationCenter, willPresent notification: UNNotification) async -> UNNotificationPresentationOptions {
        // The page already shows the game on screen: no banner for it.
        if let id = notification.request.content.userInfo["gameId"] as? String, id == openGameID { return [] }
        return [.banner, .sound, .badge]
    }

    func userNotificationCenter(_ center: UNUserNotificationCenter, didReceive response: UNNotificationResponse) async {
        if let id = response.notification.request.content.userInfo["gameId"] as? String { openGame(id) }
    }
}

final class AppDelegate: NSObject, UIApplicationDelegate {
    func application(_ application: UIApplication, didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil) -> Bool {
        UNUserNotificationCenter.current().delegate = PushBridge.shared
        return true
    }

    func application(_ application: UIApplication, didRegisterForRemoteNotificationsWithDeviceToken deviceToken: Data) {
        PushBridge.shared.didRegister(deviceToken: deviceToken)
    }

    func application(_ application: UIApplication, didFailToRegisterForRemoteNotificationsWithError error: Error) {
        NSLog("KS-PUSH registration failed: %@", String(describing: error))
    }
}
