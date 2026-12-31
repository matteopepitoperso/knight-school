// Chapter 8, section 2: Middlegame ideas.
import { after, read, quiz } from "./_theory.js";

export default {
  id: "c8s2",
  title: "Middlegame ideas",
  blurb: "The big concepts behind good plans.",
  lessons: [
    {
      id: "c8s2l1",
      title: "Imbalances",
      goal: "Name what is different between the two sides",
      steps: [
        read("Find what is different", "A position is rarely equal in every way. The differences between the two sides are called **imbalances**, and a good plan is built on them. The main ones:\n\n- **Material**: who has more, or what kind.\n- **Minor pieces**: bishop against knight, the bishop pair.\n- **Pawn structure**: weak or strong pawns, passed pawns.\n- **Space**: who controls more squares.\n- **King safety**: whose king is more exposed.\n- **Initiative**: who is making the threats."),
        read("Reading a position", "Take a moment before you move: list two or three imbalances for each side. Then ask which ones **favour you** and make a plan that uses them.\n\nIn this Sicilian White has more space in the centre (the e4 pawn against d6), while Black has a half-open c-file to play on.", { fen: after("e4 c5 Nf3 d6 d4 cxd4 Nxd4 Nf6 Nc3 a6"), say: "An open Sicilian: the two sides want different things." }),
        quiz("What is an imbalance?", ["A difference between the two sides", "A blunder", "A pawn that is attacked"], 0, "Right. Plans come from using your imbalances.", "It is about what is not the same."),
        read("Trade into what you like", "A useful habit: **trade when it changes the imbalances in your favour**. If you have a better pawn structure, trade pieces to reach an endgame. If you have the better attack, keep the pieces on.\n\nExchanges are not good or bad by themselves. They are good when the position you reach suits you."),
        quiz("You have a safer king and a better pawn structure. What suits you?", ["Trading pieces and playing the endgame", "Keeping every piece for a wild attack", "Sacrificing a rook at once"], 0, "Yes. Fewer pieces highlight your advantages.", "Which side does simplification help?"),
        read("Compare, then choose", "Before each plan, write down in your head: **my trumps**, **his trumps**. The plan with the best chance is usually the one that makes your trumps matter and removes his."),
      ],
    },
    {
      id: "c8s2l2",
      title: "Static and dynamic advantages",
      goal: "Know which advantages fade and which last",
      steps: [
        read("Two kinds of advantage", "A **static** advantage lasts: a better pawn structure, a bishop pair in an open position, a safer king, an extra pawn. A **dynamic** advantage is temporary: a lead in development, the initiative, active pieces, an attack.\n\nStatic edges are patient. Dynamic edges **fade** if you do not use them."),
        read("Use the clock", "If you have a dynamic advantage, you must **cash in** before your opponent catches up: attack, win material or damage the structure. Waiting lets him finish development and the advantage disappears.\n\nIf you have a static advantage, take your time: improve your pieces and avoid giving the opponent counterplay." ),
        quiz("Which advantage fades if you wait?", ["A lead in development", "An extra pawn", "A better pawn structure"], 0, "Yes. Development can be caught up, so use it fast.", "Which one is about speed, not structure?"),
        read("Turning one into the other", "Skilled players **convert** advantages. A lead in development can win a pawn or damage the opponent's structure, a static gain. Later the extra pawn can become the basis for an endgame.\n\nAsk: what can my temporary edge turn into something permanent?"),
        quiz("You are ahead in development and the centre is open. Best idea?", ["Attack now, before he catches up", "Wait and see", "Trade queens at once"], 0, "Right. Strike while the edge lasts.", "Dynamic edges need quick action."),
        read("The defender's view", "If you are the one with the static weakness, look for **activity** and counterplay. Being a little worse but active is far easier to defend than being passive."),
      ],
    },
    {
      id: "c8s2l3",
      title: "Open and closed positions",
      goal: "Choose the right pieces for the structure",
      steps: [
        read("Open positions", "In an **open** position pawns are traded and files and diagonals are free. Here **bishops** and **rooks** shine because they need long lines, and speed matters: the side that is better developed or has the safer king usually wins.", { fen: after("e4 e5 Nf3 Nc6 d4 exd4 Nxd4 Bc5 Be3 Qf6 c3 Nge7"), say: "Lines are open and pieces are active." }),
        read("Closed positions", "In a **closed** position pawn chains block the centre. Pieces have less room, so manoeuvring matters. **Knights** are strong because they jump over pawns, and plans usually involve pawn breaks on the wings.", { fen: after("e4 e6 d4 d5 e5 c5 c3 Nc6 Nf3 Qb6"), say: "The French Advance: the pawns lock the centre." }),
        quiz("Which piece usually likes a closed position?", ["The knight", "The bishop", "The rook"], 0, "Yes. Knights jump over the locked pawns.", "Which piece does not need open lines?"),
        read("Pawn breaks", "In closed positions the way forward is a **pawn break**: a pawn move that challenges the opponent's chain and opens lines for your pieces. The side that finds the right break at the right moment usually gets the play.\n\nBefore you break, check that your pieces are ready to use the lines you open."),
        quiz("What is the main plan in a closed position?", ["Prepare a pawn break to open lines", "Trade every piece", "Push all pawns at once"], 0, "Right. Break with a plan, not at random.", "Think about how to open the position."),
        read("Do not open lines for the other side", "A common mistake is to open the position when the opponent has the better pieces for it. If he has the bishop pair, keep things closed. If he has the stronger knights, open the position."),
      ],
    },
    {
      id: "c8s2l4",
      title: "The principle of two weaknesses",
      goal: "Stretch the defender with a second target",
      steps: [
        read("One weakness can be defended", "A single weakness, such as an isolated pawn, can often be defended by tying a piece to it. The attacker then needs something more.\n\nThe **principle of two weaknesses**: when the defender must guard one weakness, create a **second** one on the other side. His pieces cannot be everywhere."),
        read("Switch the attack", "Attack the first weakness until the opponent's pieces rush over to defend it. Then **switch** your forces to the second target, far away. His defence cannot reach in time.\n\nThis is how many endings are won: not by one big blow, but by forcing the defender to cover two places at once."),
        quiz("What does the principle of two weaknesses recommend?", ["Create a second target far from the first", "Attack the same pawn forever", "Trade all the queens"], 0, "Yes. Two targets overload the defence.", "One target is not enough, so what do you add?"),
        read("Switching in practice", "Often the second weakness is not a pawn but **space**, the **king** or an **open file**. A rook or the king that can invade on the other wing counts too.\n\nThe more your pieces can move quickly from one side to the other, the easier it is to use this principle: keep them flexible and well placed."),
        quiz("Why do you switch the attack to the other wing?", ["The defender's pieces cannot reach it in time", "It is allowed once per game", "It is checkmate"], 0, "Right. Distance is on your side.", "Think about where the defender's pieces are."),
        read("A habit to build", "When you are better, ask: what is his only weakness, and can I add another? When you are worse, ask: **which of my weaknesses could be attacked twice**? Fixing the second weakness early saves many games."),
      ],
    },
  ],
};
