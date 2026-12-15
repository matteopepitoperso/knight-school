// A small tap on wins, solved puzzles and mistakes. The page sends "success", "error" or anything else for a light tap.
import UIKit

enum Haptics {
    static func play(_ kind: String?) {
        switch kind {
        case "success": UINotificationFeedbackGenerator().notificationOccurred(.success)
        case "error": UINotificationFeedbackGenerator().notificationOccurred(.error)
        default: UIImpactFeedbackGenerator(style: .light).impactOccurred()
        }
    }
}
