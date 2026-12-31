// Chapter 8, section 1: Opening theory.
import { after, read, quiz } from "./_theory.js";

const RUY = "e4 e5 Nf3 Nc6 Bb5 a6 Ba4 Nf6 O-O Be7 Re1 b5 Bb3 d6 c3 O-O h3";

export default {
  id: "c8s1",
  title: "Opening theory",
  blurb: "Why main lines are main, and what to do off the book.",
  lessons: [
    {
      id: "c8s1l1",
      title: "What theory means",
      goal: "Tell a main line from a sideline",
      steps: [
        read("Theory is shared homework", "In chess, **theory** means the moves that strong players have tested again and again in the same position. After millions of games and years of computer analysis, we know which replies hold and which ones lose.\n\nA **main line** is the most popular, best-tested path. A **sideline** is a less common move that is playable but less proven. A **novelty** is a move nobody has played in that position before.", { fen: after("e4 e5 Nf3 Nc6 Bb5 a6"), say: "This is the Ruy Lopez, one of the most studied openings." }),
        read("Every move has a job", "Memorising twenty moves of a line you do not understand is fragile: one surprise and you are lost. Learn the **ideas** behind each move and the moves stick on their own.\n\nIn this Closed Ruy Lopez, 9.h3 stops Black's bishop from pinning the knight on f3, and c3 prepares the central break d4. Each move has a purpose.", { fen: after(RUY), marks: { squares: [{ sq: "g4", color: "red" }], arrows: [{ from: "h2", to: "h3", color: "gold" }] } }),
        quiz("A move nobody has played in this exact position before is called...", ["A novelty", "A main line", "A transposition"], 0, "A novelty. It takes your opponent out of their preparation.", "Think of the word 'new'."),
        read("Where theory comes from", "Opening knowledge has three sources:\n\n- **Master games**: what strong players really play.\n- **Engine analysis**: what is objectively best.\n- **Results**: what scores well for humans.\n\nThey do not always agree. A line the engine likes can be too hard for people, and a line humans love can be slightly worse."),
        quiz("What is the best way to learn an opening line?", ["Memorise as many moves as you can", "Understand what each move is for", "Only play it against engines"], 1, "Understanding lasts. Pure memory breaks as soon as the opponent deviates.", "What happens when your opponent plays a move you did not memorise?"),
        read("Your first repertoire", "As a beginner, pick **one** reply to 1.e4, **one** reply to 1.d4, and **one** system as White, then stay with them for months.\n\nDepth beats variety. Seeing the same pawn structures again and again teaches you the plans that belong to them, and that is worth more than knowing ten different first moves."),
      ],
    },
    {
      id: "c8s1l2",
      title: "Move orders and transpositions",
      goal: "See how different moves reach the same position",
      steps: [
        read("Same position, different road", "A **transposition** is reaching the same position with a different move order. For example 1.d4 d5 2.Nf3 and 1.Nf3 d5 2.d4 give exactly the same position.", { fen: after("d4 d5 Nf3"), say: "Two roads, one position." }),
        read("The Queen's Gambit Declined", "Here is a bigger one. After 1.d4 d5 2.c4 e6 3.Nc3 Nf6 you reach the Queen's Gambit Declined. Playing 1.d4 Nf6 2.c4 e6 3.Nc3 d5 gets to the very same position.\n\nThe order only matters for what each side allows in between.", { fen: after("d4 d5 c4 e6 Nc3 Nf6") }),
        quiz("Which two move orders reach the same position?", ["1.d4 d5 2.Nf3 and 1.Nf3 d5 2.d4", "1.e4 e5 and 1.e4 c5", "1.d4 Nf6 and 1.e4 e6"], 0, "Yes. Both give the same pawns and the same knight on f3.", "Look for the same moves in a different order."),
        read("Why move order matters", "The move order decides what your opponent is **allowed** to play. If you play a pawn move too early, you may give the opponent a strong option you did not prepare for.\n\nWhen you study a line, ask two questions: which other moves could my opponent play here, and do I have an answer to each?"),
        quiz("Why do strong players care about move order?", ["It decides what the opponent is allowed to play", "It makes the game longer", "It does not matter"], 0, "Right. A different order can avoid lines you dislike.", "Think about the options your opponent keeps or loses."),
        read("Transposing in your own games", "When your opponent plays a rare move, check whether it simply **transposes** into something you know. Very often a strange move order leads straight back to a main line.\n\nBefore you worry, compare the position on the board with the one you studied."),
      ],
    },
    {
      id: "c8s1l3",
      title: "Gambits: paying for time",
      goal: "Understand what a gambit offers",
      steps: [
        read("Material for time", "A **gambit** is an opening in which you offer a pawn (rarely more) to get something else: faster development, open lines, central control or an attack.\n\nThe idea is that in the opening **time and space** can be worth more than one pawn.", { fen: after("e4 e5 f4"), marks: { arrows: [{ from: "f2", to: "f4", color: "gold" }] }, say: "The King's Gambit: White offers the f-pawn." }),
        read("Famous gambits", "- **King's Gambit**: 1.e4 e5 2.f4\n- **Evans Gambit**: 1.e4 e5 2.Nf3 Nc6 3.Bc4 Bc5 4.b4\n- **Smith-Morra Gambit**: 1.e4 c5 2.d4 cxd4 3.c3\n- **Queen's Gambit**: 1.d4 d5 2.c4\n\nThe Queen's Gambit is not a real sacrifice: if Black takes on c4, White can usually win the pawn back.", { fen: after("e4 e5 Nf3 Nc6 Bc4 Bc5 b4") }),
        quiz("Why is 1.d4 d5 2.c4 not a true sacrifice?", ["White can usually win the pawn back", "Black cannot capture it", "It is checkmate"], 0, "Yes. That is why it is a great opening for beginners.", "What happens after ...dxc4?"),
        read("Accepting a gambit", "When a pawn is offered you have three choices: **accept and keep it**, **accept and give it back** at the right moment, or **decline** and take the centre.\n\nBeing greedy is risky. While you grab a second pawn, the attacker finishes development. The rule: if you take a pawn, count your development and be ready to return the material."),
        quiz("You accepted a gambit pawn. What should you watch most?", ["Your development and your king", "Only the extra pawn", "Nothing, you are safe"], 0, "Right. The extra pawn only helps if you survive the attack.", "Who has more pieces in play?"),
        read("Playing gambits yourself", "Gambits give fast, attacking games and teach you a lot about initiative. The price: if the attack fails, you are a pawn down in the endgame.\n\nPlay them if you enjoy open positions, and learn the safest way for your opponent to decline, because good players will find it."),
      ],
    },
    {
      id: "c8s1l4",
      title: "When the opponent leaves the book",
      goal: "Meet an unexpected move with principles",
      steps: [
        read("Do not panic", "Sooner or later someone plays a move you have never seen. That is not a disaster: it is the point where **understanding** takes over from memory.\n\nAsk three questions: What does this move threaten? What did it weaken? Which of my pieces still need to develop?", { fen: after("e4 e5 Qh5"), say: "1.e4 e5 2.Qh5: a queen out early." }),
        read("Develop with tempo", "After 2.Qh5 the queen attacks e5. The standard reply is 2...Nc6, defending e5 while developing. If White continues 3.Bc4, then 3...g6 hits the queen and gains a tempo.\n\nChasing an early queen with developing moves is the usual answer: each time she moves, you have developed for free.", { fen: after("e4 e5 Qh5 Nc6 Bc4 g6"), marks: { arrows: [{ from: "g7", to: "g6", color: "gold" }] } }),
        read("Careful with the defence", "Black must still watch f7. After 3...g6 4.Qf3 the queen and bishop both aim at f7, but 4...Nf6 develops a piece and blocks the queen's path along the f-file.\n\nNotice how a developing move solved the problem. Look for moves that defend and develop at the same time.", { fen: after("e4 e5 Qh5 Nc6 Bc4 g6 Qf3 Nf6"), marks: { squares: [{ sq: "f7", color: "red" }] } }),
        quiz("The opponent plays a rare move. What is your best first step?", ["Ask what it threatens and what it weakened", "Resign, you are out of book", "Copy the opponent's idea"], 0, "Yes. Principles and calm questions beat memory.", "Start with the opponent's threat."),
        quiz("How do you answer an early queen sortie?", ["Develop pieces that attack the queen", "Bring your own queen out too", "Move the same pawn twice"], 0, "Right: gain tempi while your opponent wastes time.", "You want to use the queen's moves to develop."),
        read("Out of book, not out of ideas", "After the book ends, use the opening principles from chapter 5: fight for the centre, develop knights and bishops, castle, connect the rooks. A player who follows them against a rare move usually stands well."),
      ],
    },
  ],
};
