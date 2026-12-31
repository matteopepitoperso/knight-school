import UIKit

// Generators are kept and primed, so a tick while dragging a piece has no start-up delay.
enum Haptics {
    private static let light = UIImpactFeedbackGenerator(style: .light)
    private static let medium = UIImpactFeedbackGenerator(style: .medium)
    private static let heavy = UIImpactFeedbackGenerator(style: .heavy)
    private static let rigid = UIImpactFeedbackGenerator(style: .rigid)
    private static let soft = UIImpactFeedbackGenerator(style: .soft)
    private static let selection = UISelectionFeedbackGenerator()
    private static let notify = UINotificationFeedbackGenerator()

    static func play(_ kind: String?) {
        switch kind {
        case "success": notify.notificationOccurred(.success); notify.prepare()
        case "error": notify.notificationOccurred(.error); notify.prepare()
        case "warning": notify.notificationOccurred(.warning); notify.prepare()
        case "medium": medium.impactOccurred(); medium.prepare()
        case "rigid": rigid.impactOccurred(); rigid.prepare()
        case "heavy": heavy.impactOccurred(); heavy.prepare()
        case "soft": soft.impactOccurred(); soft.prepare()
        case "selection": selection.selectionChanged(); selection.prepare()
        default: light.impactOccurred(); light.prepare()
        }
    }

}
