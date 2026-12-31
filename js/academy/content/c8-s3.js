// Chapter 8, section 3: Endgame theory.
import { after, read, quiz } from "./_theory.js";

export default {
  id: "c8s3",
  title: "Endgame theory",
  blurb: "The rules of thumb strong players rely on.",
  lessons: [
    {
      id: "c8s3l1",
      title: "Why endgames are different",
      goal: "Change your habits when pieces leave the board",
      steps: [
        read("The king becomes a fighter", "In the middlegame the king hides. In the endgame there are few pieces to checkmate him, so the king **joins the fight**: it can attack pawns, support passed pawns and take the opposition.\n\nA good rule: bring the king towards the centre as soon as the queens are gone.", { fen: "8/5pk1/6p1/8/4K3/8/5PP1/8 w - - 0 1", marks: { arrows: [{ from: "e4", to: "e5", color: "gold" }] }, say: "Kings and pawns only: the king is a strong piece now." }),
        read("Every tempo counts", "Pawn endings are decided by **tempi**: one move can decide who gets there first. The player who has to move may be the one in trouble (zugzwang), and the rule of the square tells you if a king can catch a pawn.\n\nCount carefully: in endgames a one-move mistake is usually final."),
        quiz("What should your king usually do in a pawn endgame?", ["Go to the centre and take part", "Hide in the corner", "Stay on the back rank"], 0, "Right. An active king is worth roughly a minor piece.", "Is there any danger of mate with so few pieces?"),
        read("Passed pawns are gold", "A **passed pawn** has no enemy pawn in front of it on its file or the two neighbouring files. In the endgame it is a huge asset because it ties the opponent's pieces to stopping it.\n\n**Push** passed pawns, and **blockade** the enemy's, ideally with the king or a knight."),
        quiz("What is the best way to deal with an enemy passed pawn?", ["Blockade it in front", "Ignore it", "Advance your own king far away"], 0, "Yes. A blockader stops it and often attacks it too.", "Where do you want your piece in relation to the pawn?"),
        read("Rooks belong behind passed pawns", "The **Tarrasch rule**: rooks belong behind passed pawns, yours or the opponent's. Behind your own pawn, the rook supports its advance with full power. Behind the enemy's, it attacks the pawn from afar and keeps its freedom."),
      ],
    },
    {
      id: "c8s3l2",
      title: "Triangulation",
      goal: "Learn to lose a tempo with the king",
      steps: [
        read("Passing the move", "Sometimes a position is a **mutual zugzwang**: whoever must move loses ground. The trick is to be the one who does **not** have to move. With the king you can lose a tempo by walking around a small **triangle** of squares."),
        read("Three moves against two", "Your king wants to reach a target square. It can get there in **two** moves, or in **three** by walking round a triangle. The defending king cannot afford the same detour, because he must stay on his key squares to keep the opposition.\n\nBy taking the long route you reach the same position, but now it is the **opponent** who must move."),
        quiz("What does triangulation achieve?", ["It loses a tempo, so the opponent must move", "It wins a pawn at once", "It forces a stalemate"], 0, "Yes. The same position, but with the opponent to move.", "It is about who has to move."),
        read("When you need it", "Triangulation is useful when the opposition is **against** you: with the same position but the opponent to move you would win. You cannot just pass, so you use a triangle of squares to waste a move.\n\nPractise it on a board with only kings and a pawn: the shape is easier to see in your hands than in text."),
        quiz("Why can the defender usually not triangulate too?", ["His king must stay on its key squares", "Kings cannot move diagonally", "It is against the rules"], 0, "Right. His king has to keep the opposition, so his route is short.", "Think about what his king must keep guarding."),
        read("A sign of strong technique", "Triangulation is one of the techniques that separate strong endgame players: it needs counting, patience and a clear picture of the squares both kings need."),
      ],
    },
    {
      id: "c8s3l3",
      title: "Rook endings: rules of thumb",
      goal: "Use the few rules that decide rook endings",
      steps: [
        read("The most common ending", "Rook endings appear in more games than any other ending. They are often **drawish**: with the rook active, a pawn down is often holdable. That is why the following rules of thumb matter so much.", { fen: "7r/5k2/8/3P4/8/3K4/8/3R4 w - - 0 1", marks: { arrows: [{ from: "d1", to: "d5", color: "gold" }] }, say: "A rook behind its own passed pawn." }),
        read("Rule 1: active rook", "**An active rook is worth more than a pawn.** If you must choose between winning a pawn with a passive rook and keeping an active rook, keep it active. A rook on the open file, behind the pawn or attacking from the side makes threats."),
        read("Rule 2: cut off the king", "Try to **cut off** the enemy king along a file or rank with your rook, so that it cannot help its pawns. A king cut off from the pawn is often a decisive advantage."),
        quiz("In a rook ending, which is usually more important?", ["An active rook", "A single extra pawn at any cost", "Keeping the king on the back rank"], 0, "Yes. Activity often matters more than a pawn.", "What does a rook need to be strong?"),
        read("Rule 3: the seventh rank", "A rook on the **seventh rank** attacks pawns and traps the enemy king on the back rank. It is one of the strongest placements for a rook. If you can get there with tempo, take it.\n\nIf you are defending, try to keep the opponent's rook away from the seventh."),
        quiz("The Tarrasch rule says that rooks belong...", ["Behind passed pawns", "In front of passed pawns", "In the corner"], 0, "Right. Behind the pawn the rook keeps its power.", "A rook needs room to move along the file."),
      ],
    },
    {
      id: "c8s3l4",
      title: "Bishops and knights in endings",
      goal: "Know which minor piece is better, and when",
      steps: [
        read("Bishop or knight?", "In **open** positions with pawns on both wings, the **bishop** is usually stronger: it works from far away. In **closed** positions or with pawns on one wing only, the **knight** often does better because it jumps over obstacles.\n\nThe bishop's weakness is its colour: it can only control one colour of squares.", { fen: "6k1/pp3p2/6p1/7p/3B4/8/PP3PPP/6K1 w - - 0 1", marks: { arrows: [{ from: "d4", to: "g7", color: "gold" }] }, say: "Pawns on both wings: a bishop works from afar." }),
        read("Good and bad bishops", "A **bad bishop** is one blocked by its own pawns, which stand on the same colour of squares as the bishop. A **good bishop** has its pawns on the other colour, so it has freedom.\n\nBad bishops can sometimes be fixed by trading them or by changing the pawn structure."),
        quiz("When is a bishop usually stronger than a knight?", ["In an open position with play on both wings", "In a locked position", "When there are no pawns"], 0, "Right. The bishop is a long-range piece.", "Which piece needs open lines?"),
        read("Opposite-coloured bishops", "When each side has a bishop of a different colour, the ending is often a **draw**, even if one side is a pawn or two ahead, because the defender can build a fortress on squares the other bishop cannot attack.\n\nBut in the middlegame, with other pieces on, opposite-coloured bishops favour the attacker, because the defender has fewer pieces to cover the weak squares."),
        quiz("Opposite-coloured bishop endgames are often...", ["Drawn, even a pawn down", "Always lost for the weaker side", "Won for White"], 0, "Yes. The fortress is easy to build.", "Can the defender be attacked on his own colour?"),
        read("Same-coloured bishops", "With **same-coloured** bishops the extra pawn counts for more. The side with the extra material can trade bishops or use the bishop to attack pawns on the colour it controls. Always check the colour of the squares your pawns stand on."),
      ],
    },
  ],
};
