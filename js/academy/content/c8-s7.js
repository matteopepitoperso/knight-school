// Chapter 8, section 7: Rook endings in depth.
import { after, read, quiz } from "./_theory.js";

const LUCENA = "Rd1+ Ke7 Rd4 Ra1 Kc7 Rc1+ Kb6 Rb1+ Kc6 Rc1+ Kb5 Rb1+ Rb4";

export default {
  id: "c8s7",
  title: "Rook endings in depth",
  blurb: "The bridge, the sixth rank and a checklist for the rest.",
  lessons: [
    {
      id: "c8s7l1",
      title: "The Lucena bridge, step by step",
      goal: "Understand why the bridge wins",
      steps: [
        read("The most famous winning position", "White has a rook and a pawn on the seventh rank, and his king sits in front of the pawn on the eighth. The pawn cannot move because the black king is in the way. This is the **Lucena position**, and White to move **wins**.", { fen: "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1", say: "White to move wins. How?" }),
        read("Step 1: free the king", "White plays **Rd1+** to push the black king away from the pawn. After ...Ke7 the white king can leave the corner, but every time it steps out, the black rook gives checks from the side.\n\nThe white king needs a **shelter** from those checks. That is the bridge.", { fen: after("Rd1+ Ke7", "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1") }),
        read("Step 2: the bridge", "**Rd4** prepares to put the rook on the fourth rank. White then walks the king out: Kc7, Kb6, Kc6, Kb5, and each check by the black rook is stopped when White's rook finally lands on b4. This is the **bridge**: the rook blocks the checks.\n\nAfter Rb4 Black cannot stop the pawn: if he trades rooks, the white king takes back and the pawn promotes.", { fen: after(LUCENA, "1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1"), marks: { arrows: [{ from: "d4", to: "b4", color: "gold" }] } }),
        quiz("What is the purpose of the rook on the fourth rank?", ["It shelters the king from the checks", "It attacks the pawn", "It checkmates the king"], 0, "Right. The rook builds a shield, the bridge.", "Whose checks must be stopped?"),
        read("When it does not work", "The method needs the pawn on the seventh and your king in front of it. If the pawn is on a rook file (a or h), or the defending king is cutting you off in front, it is usually a draw. Always check that your position really is a Lucena."),
        quiz("What do you do first in the Lucena position?", ["Push the defending king away with a check", "Push the pawn", "Trade rooks"], 0, "Yes. Rd1+ starts the plan.", "The black king must move out of the way."),
      ],
    },
    {
      id: "c8s7l2",
      title: "The Philidor sixth rank",
      goal: "Know the standard defence by heart",
      steps: [
        read("The standard defence", "When you defend a rook and pawn ending, put your rook on your **sixth rank** (the rank the enemy king wants to cross). Here Black plays **Rb6**, which stops White's king from advancing past it.", { fen: "1r2k3/8/8/3KP3/R7/8/8/8 b - - 0 1", marks: { arrows: [{ from: "b8", to: "b6", color: "gold" }] }, say: "Black to move: Rb6." }),
        read("Keep the king in front", "Your king stays on the back rank in front of the pawn. The rook keeps the enemy king out, and the king stops the pawn.\n\nWhen the pawn finally moves to the sixth rank, the rook changes plan: it goes behind and checks from a distance, **from behind the pawn**. The attacker has no shelter, and the game is drawn."),
        quiz("In the Philidor defence, where does the defending rook go first?", ["On the sixth rank", "Behind the pawn", "To the corner"], 0, "Right. The sixth rank stops the king.", "It needs to stop the king crossing."),
        read("Then the checks from behind", "After the pawn reaches the sixth rank, the defending rook rushes behind the pawn and checks from far away. The farther the rook, the fewer ways the enemy king has to hide.\n\nRemember both halves: **sixth rank first, checks from behind later**."),
        quiz("When do the checks from behind begin?", ["When the pawn reaches the sixth rank", "As soon as the game starts", "After the king moves"], 0, "Yes. Until then the rook guards the sixth rank.", "It depends on how far the pawn has gone."),
        read("A drawing method", "If you can hold this position you can save many games. If you are the attacker, avoid reaching it and look for a way to get your rook to the pawn's side first."),
      ],
    },
    {
      id: "c8s7l3",
      title: "Checks from far away",
      goal: "Use distance to defend rook endings",
      steps: [
        read("Distance is safety", "A rook that checks from **close by** can be hit by the enemy king or blocked by a piece. A rook that checks from **far away** cannot. When you defend, check from the longest distance you can.\n\nThe same idea applies when you attack: the closer the enemy rook, the more it can annoy you."),
        read("Long side, short side", "When your rook checks from the side, choose the **long side**: the side of the board with the most squares. That gives you many more checks before the enemy king finds shelter.\n\nOn the **short side** there are only a few squares, and the enemy king soon hides."),
        quiz("Which side do you usually check from?", ["The long side, with more room", "The short side, close up", "From the front"], 0, "Right. More room means more checks.", "Think about the number of squares."),
        read("Behind the pawn, far away", "If you can check from behind a passed pawn, you do two jobs: you attack the pawn and you keep the king busy. Behind means the pawn cannot shield its king, and far away means your rook is safe.\n\nIt is the same Tarrasch rule seen from the defender's side."),
        quiz("Why is a distant check better than a close one?", ["The enemy king cannot attack the rook", "It is faster", "It is allowed by the rules only then"], 0, "Yes. The king has no way of hitting the rook.", "Where can the enemy king go?"),
        read("Practise it", "In a rook ending, before checking, ask: can this check be made from further away? Often the answer is yes and the position becomes much easier."),
      ],
    },
    {
      id: "c8s7l4",
      title: "A checklist for rook endings",
      goal: "Use the same few questions every time",
      steps: [
        read("Before every move", "Rook endings are won and lost on small decisions. Ask these questions every move:\n\n- Is my rook **active**, or is it tied to a pawn?\n- Where is the enemy **king**? Can I cut it off?\n- Are there **passed pawns**, and is my rook behind them?\n- Can I reach the **seventh rank**?\n- Is there a **known position** (Lucena, Philidor) I can aim for or avoid?"),
        read("Do not rush", "In a rook ending, one hurried move can throw away a draw or a win. Take your time on the critical moves, especially when a position is close to a known theoretical one.\n\nIt is better to spend five minutes on the key move than five seconds on three weak ones."),
        quiz("What is the first question in a rook ending?", ["Is my rook active?", "How many pawns do I have?", "Is my queen safe?"], 0, "Right. An active rook is the base of every plan.", "Which piece is the star here?"),
        read("Cut the king off", "A king cut off from its pawn is a king that cannot help. If you can build a wall along a file or a rank, with your rook, you often win the pawn race or hold a draw."),
        quiz("Why cut the enemy king off?", ["So it cannot support its pawn", "To checkmate it", "To win the rook"], 0, "Yes. A cut-off king is nearly out of the game.", "What does the king want to do in an ending?"),
        read("Know when to trade", "Trading rooks leads to a king and pawn ending, which is easy to calculate but can be unforgiving. Trade only if you have **counted** the pawn ending. If in doubt, keep the rooks."),
      ],
    },
  ],
};
