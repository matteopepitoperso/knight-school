// Daily reminder: a local notification in the evening if you have not played yet. No server needed.
// The page sends { action: "schedule", enabled, playedToday, streak } whenever something changes.
import Foundation
import UserNotifications

enum Reminders {
    private static let hour = 18
    private static let minute = 30
    private static let days = 3 // after three unopened days we stop, so the app never nags
    private static let ids = (0..<days).map { "daily-reminder-\($0)" }

    static func handle(_ body: Any) {
        guard let dict = body as? [String: Any], dict["action"] as? String == "schedule" else { return }
        let enabled = dict["enabled"] as? Bool ?? false
        let playedToday = dict["playedToday"] as? Bool ?? false
        let streak = dict["streak"] as? Int ?? 0

        let center = UNUserNotificationCenter.current()
        center.removePendingNotificationRequests(withIdentifiers: ids)
        guard enabled else { return }

        center.getNotificationSettings { settings in
            switch settings.authorizationStatus {
            case .notDetermined:
                // The system prompt appears here, after the first puzzle or game (or when the switch is turned on).
                center.requestAuthorization(options: [.alert, .sound, .badge]) { granted, _ in
                    if granted { schedule(playedToday: playedToday, streak: streak) }
                }
            case .authorized, .provisional, .ephemeral:
                schedule(playedToday: playedToday, streak: streak)
            default:
                break
            }
        }
    }

    private static func schedule(playedToday: Bool, streak: Int) {
        let calendar = Calendar.current
        let now = Date()
        var first = calendar.date(bySettingHour: hour, minute: minute, second: 0, of: now) ?? now
        if playedToday || first <= now { first = calendar.date(byAdding: .day, value: 1, to: first) ?? first }

        for index in 0..<days {
            guard let day = calendar.date(byAdding: .day, value: index, to: first) else { continue }
            let content = UNMutableNotificationContent()
            content.title = "Knight School"
            content.body = message(index: index, streak: streak)
            content.sound = .default
            let parts = calendar.dateComponents([.year, .month, .day, .hour, .minute], from: day)
            let trigger = UNCalendarNotificationTrigger(dateMatching: parts, repeats: false)
            UNUserNotificationCenter.current().add(UNNotificationRequest(identifier: ids[index], content: content, trigger: trigger))
        }
    }

    private static func message(index: Int, streak: Int) -> String {
        if streak == 0 { return "One puzzle a day builds your rating. Ready for today's?" }
        if index == 0 { return "Keep your \(streak)-day streak alive. One puzzle takes a minute." }
        return "Your chess streak is waiting. Come back for a quick puzzle."
    }
}
