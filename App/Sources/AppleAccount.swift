// Sign in with Apple for the web shell. The account lives on the device, like Dump:
// Apple sends name and email only the first time, so we keep them.
import AuthenticationServices
import Foundation

struct AppleAccount: Codable, Equatable {
    var userID: String
    var name: String
    var email: String

    private static let key = "appleAccount"

    static func load() -> AppleAccount? {
        guard let data = UserDefaults.standard.data(forKey: key) else { return nil }
        return try? JSONDecoder().decode(AppleAccount.self, from: data)
    }

    func save() {
        if let data = try? JSONEncoder().encode(self) { UserDefaults.standard.set(data, forKey: Self.key) }
    }

    static func clear() { UserDefaults.standard.removeObject(forKey: key) }

    /// JSON for the page, or "null" when signed out.
    static func json(_ account: AppleAccount?) -> String {
        guard let account else { return "null" }
        let object: [String: String] = ["name": account.name, "email": account.email]
        let data = (try? JSONSerialization.data(withJSONObject: object)) ?? Data("{}".utf8)
        return String(decoding: data, as: UTF8.self)
    }

    /// Merges a fresh credential with what we already stored for this Apple user.
    static func from(_ credential: ASAuthorizationAppleIDCredential) -> AppleAccount {
        let old = load()?.userID == credential.user ? load() : nil
        let given = credential.fullName?.givenName ?? ""
        let family = credential.fullName?.familyName ?? ""
        let fresh = [given, family].filter { !$0.isEmpty }.joined(separator: " ")
        return AppleAccount(
            userID: credential.user,
            name: fresh.isEmpty ? (old?.name ?? "") : fresh,
            email: credential.email ?? old?.email ?? ""
        )
    }

    /// Signs out if the user revoked Sign in with Apple for this app in Settings.
    static func stillAuthorized(_ account: AppleAccount) async -> Bool {
        await withCheckedContinuation { continuation in
            ASAuthorizationAppleIDProvider().getCredentialState(forUserID: account.userID) { state, _ in
                continuation.resume(returning: state != .revoked)
            }
        }
    }
}
