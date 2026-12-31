// Chapter 8, section 6: Advanced tactics (the themes beyond forks, pins and discoveries).
import { after, read, quiz } from "./_theory.js";

export default {
  id: "c8s6",
  title: "Advanced tactics",
  blurb: "Interference, clearance, desperado and other sharp ideas.",
  lessons: [
    {
      id: "c8s6l1",
      title: "Interference",
      goal: "Cut a defender off with a well-placed piece",
      steps: [
        read("A piece in the way", "**Interference** means putting a piece on the line between two enemy pieces, so that one can no longer protect or help the other. The piece you place usually gets captured, or is simply left to be taken, but the damage is done.\n\nIt is the opposite of a pin: you do not attack the pieces, you cut their link."),
        read("The idea in one picture", "Imagine a black rook defending a black bishop along the d-file. If a white piece lands on the d-file between them, the bishop is no longer defended, and a second attacker can take it for free. Even if the interfering piece is captured, the connection is broken for a moment, and a moment is enough for a tactic.\n\nWhen a piece looks safe only because it is defended along a line, check whether you can step in between."),
        quiz("What does interference do?", ["It cuts the line between two enemy pieces", "It pins a piece to its king", "It attacks two pieces at once"], 0, "Right. Defenders lose contact with what they protect.", "It is about the link, not the attack."),
        read("Where to look", "Interference works best against:\n\n- **A defender on a long line**: a rook, bishop or queen protecting something from a distance.\n- **The back rank**: cutting a rook off from the king's side.\n- **Two rooks protecting each other**: a piece between them splits the pair.\n\nTry to find the square between them that you can reach with a piece, even for one move."),
        quiz("You see two enemy rooks protecting each other on the same rank. What can you try?", ["Place a piece between them", "Trade your own rooks", "Move your king"], 0, "Yes. That is exactly an interference.", "Think about the squares between the rooks."),
        read("Tip", "Interference is a difficult tactic to see because the key square is **empty** and nothing is attacked yet. Make a habit of looking at the lines between enemy pieces, not only at the pieces themselves."),
      ],
    },
    {
      id: "c8s6l2",
      title: "Clearance",
      goal: "Move a piece away, with a threat, to open a line",
      steps: [
        read("Get out of the way", "**Clearance** is moving a piece away, usually with a capture, a check or a threat, to free a square or a line for another piece. The piece that moves is often sacrificed. What matters is the line it opens.", { fen: "6k1/1bp4p/p5pB/3r4/2pP4/2P2Bq1/PP4P1/5RK1 w - - 0 28", marks: { arrows: [{ from: "f3", to: "d5", color: "gold" }, { from: "f1", to: "f8", color: "green" }] }, say: "The bishop on f3 blocks the rook's file." }),
        read("Bishop clears the file", "White plays **Bxd5+**. The bishop captures with check, so Black must answer it. After the forced ...Bxd5 the f-file is empty and **Rf8#** is checkmate.\n\nThe bishop was in the way of the rook. By leaving with check it cleared the file and did not give Black time to defend."),
        read("A knight clears the g-file", "Here the white knight on g5 sits in front of the rook on g1. **Nxh7+** takes a pawn with check, Black recaptures with ...Nxh7, and the g-file is open: **Rg8#**.", { fen: "4rk2/r3p2p/pp2Bn2/2pP2Np/2P2P2/5K2/PP6/6R1 w - - 5 33", marks: { arrows: [{ from: "g5", to: "h7", color: "gold" }, { from: "g1", to: "g8", color: "green" }] } }),
        quiz("What is the point of a clearance?", ["Free a square or line for another piece", "Win the piece you move", "Hide your king"], 0, "Yes. The moved piece is only a means.", "Look at what the move opens."),
        { type: "puzzles", theme: "clearance", count: 2, minRating: 800, maxRating: 1400 },
        read("The clearing move needs force", "A clearance only works if the opponent cannot ignore it. That is why the clearing move is usually a **check**, a **capture** or a **big threat**. A quiet clearance gives the opponent time to react."),
      ],
    },
    {
      id: "c8s6l3",
      title: "Desperado",
      goal: "Get the most out of a piece that is lost anyway",
      steps: [
        read("A doomed piece fights on", "A **desperado** is a piece that is going to be lost anyway, so it captures or gives check first and cashes in as much as possible before it is taken. The name comes from the idea of a desperate man with nothing left to lose.\n\nIt often happens when both sides have a piece under attack: instead of saving it, you use it."),
        read("Trade before you are taken", "Suppose your knight is attacked and cannot escape, but it can capture a pawn or a piece. Capture first. If your opponent recaptures, you lost the knight but gained something, which is better than losing it for nothing.\n\nEven better: capture with **check**, so your opponent has no time to take anything else."),
        quiz("Your piece is trapped and will be captured. What should you ask?", ["Can it take something first?", "Can I ignore it?", "Can I resign?"], 0, "Yes. A lost piece should not leave for free.", "What can your doomed piece still do?"),
        read("Both pieces attacked", "When two of your pieces are attacked, you might think you lose one. Check whether one of them can **capture something with tempo**, so you save the other or win material back. The same thing works for your opponent, so before you attack two pieces, check that the first one cannot sell itself dearly."),
        quiz("What is the best way to use a doomed piece?", ["Capture, ideally with check", "Leave it where it is", "Move it to a corner"], 0, "Right. Check first, then take.", "A check gives your opponent no time."),
        read("Do not forget the recapture", "Before you play a desperado, count the exchange: what do you win, what do you lose, and who ends the sequence? A good desperado ends with you up material or with a strong follow-up."),
      ],
    },
    {
      id: "c8s6l4",
      title: "Counter check",
      goal: "Answer a check with a check",
      steps: [
        read("Three ways, and a fourth", "When you are in check you can move the king, block, or capture the checking piece. The **counter check** is a fourth idea: answer the check with a move that **also gives check**, by blocking or capturing with check. It keeps the initiative and often wins material.", { fen: "8/kp6/p2K4/P3Q3/1q6/8/7P/8 w - - 9 53", marks: { arrows: [{ from: "e5", to: "c5", color: "gold" }] }, say: "White is in check from the queen on b4." }),
        read("Block with check", "White's king on d6 is checked by the queen on b4. **Qc5+** blocks the check and checks the king on a7 at the same time. Black's best is to trade queens with ...Qxc5+, and the white king takes back with **Kxc5**, reaching a pawn ending that White wins.\n\nA normal block would have let Black keep the initiative."),
        read("Capture with check", "Here a black pawn on g3 gives check. White does not run away but plays **Rxg3+**, capturing the pawn and checking the king on g7. After ...Qxg3+ Kxg3 White has won material.", { fen: "8/6k1/8/1B6/P7/4q1p1/6RK/8 w - - 0 61", marks: { arrows: [{ from: "g2", to: "g3", color: "gold" }] } }),
        quiz("What is a counter check?", ["Answering a check with a move that also checks", "Running away with the king", "Ignoring the check"], 0, "Yes. It takes the initiative back.", "Two checks in a row, one in answer to the other."),
        quiz("Before you play a counter check, what do you verify?", ["That it really takes you out of check", "That it is a pawn move", "That it is a queen move"], 0, "Right. The move must still resolve your own check.", "A check answered by a move that does not stop it is illegal."),
        read("Look for it when you are in check", "Many players only look at king moves when they are checked. Add a fourth question to your routine: **can I respond with a check of my own?** It can turn a defence into an attack."),
      ],
    },
    {
      id: "c8s6l5",
      title: "Underpromotion",
      goal: "Promote to a piece other than the queen",
      steps: [
        read("Why not always a queen?", "A queen is almost always the best promotion, but not always. Sometimes a **rook, bishop or knight** is better, for two main reasons: to **avoid stalemate**, and to give a **check** with a knight that a queen cannot give.\n\nPromoting to something other than a queen is called **underpromotion**."),
        read("Avoiding stalemate", "Here White has a pawn on f7. If White promotes with **f8=Q**, Black has no legal move and the game is a **stalemate**, a draw. But **f8=R** is check-free and leaves Black one move: ...Kh6. Then **Rh8** is checkmate.\n\nThe rook does the job and the position stays alive.", { fen: "8/5P1k/5K2/8/8/8/8/8 w - - 0 1", marks: { arrows: [{ from: "f7", to: "f8", color: "gold" }] }, say: "f8=Q would be stalemate. What else?" }),
        quiz("Why does White promote to a rook in the position shown?", ["A queen would stalemate Black", "A rook is worth more", "Rooks cannot be captured"], 0, "Yes. Always check stalemate before you promote.", "How many legal moves would Black have after f8=Q?"),
        read("The knight check", "A knight moves in a way a queen cannot, so a promotion to a knight can give a **check that forks** the king and another piece. This is rare, but when it comes up it wins a queen or a rook, so keep it in mind whenever a pawn reaches the last rank with tempo."),
        quiz("When is promoting to a knight useful?", ["When it gives check and attacks another piece", "Always", "Never"], 0, "Right. A knight check can fork what a queen cannot.", "Think about a knight fork."),
        read("A habit", "Whenever you promote, spend three seconds on this question: **does the queen stalemate, or is there a better piece?** Those three seconds can save half a point."),
      ],
    },
  ],
};
