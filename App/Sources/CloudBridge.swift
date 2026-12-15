// Cross-device sync without a server: progress lives in iCloud key-value storage,
// keyed by the Apple user ID, so any device signed in with the same Apple ID gets it.
import Foundation
import WebKit

final class CloudBridge: NSObject, WKScriptMessageHandlerWithReply {
    private let store = NSUbiquitousKeyValueStore.default
    var onExternalChange: (() -> Void)?

    override init() {
        super.init()
        NotificationCenter.default.addObserver(
            forName: NSUbiquitousKeyValueStore.didChangeExternallyNotification, object: store, queue: .main
        ) { [weak self] _ in self?.onExternalChange?() }
        store.synchronize()
    }

    static func stateKey(_ userID: String) -> String { "state.\(userID)" }
    static func accountKey(_ userID: String) -> String { "account.\(userID)" }

    /// Name and email that another device saved for this Apple user (Apple only sends them once).
    func savedAccount(userID: String) -> AppleAccount? {
        guard let data = store.data(forKey: Self.accountKey(userID)) else { return nil }
        return try? JSONDecoder().decode(AppleAccount.self, from: data)
    }

    func saveAccount(_ account: AppleAccount) {
        if let data = try? JSONEncoder().encode(account) { store.set(data, forKey: Self.accountKey(account.userID)) }
        store.synchronize()
    }

    /// Removes this user's progress and saved name and email from iCloud.
    func deleteAll(userID: String) {
        store.removeObject(forKey: Self.stateKey(userID))
        store.removeObject(forKey: Self.accountKey(userID))
        store.synchronize()
    }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping @MainActor @Sendable (Any?, String?) -> Void) {
        guard let body = message.body as? [String: Any], let action = body["action"] as? String,
              let account = AppleAccount.load() else {
            replyHandler(nil, nil)
            return
        }
        let key = Self.stateKey(account.userID)
        switch action {
        case "pull":
            replyHandler(store.string(forKey: key), nil)
        case "push":
            if let payload = body["payload"] as? String {
                store.set(payload, forKey: key)
                store.synchronize()
            }
            replyHandler(nil, nil)
        default:
            replyHandler(nil, nil)
        }
    }
}
