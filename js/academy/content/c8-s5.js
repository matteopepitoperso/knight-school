// Chapter 8, section 5: At a real board.
import { after, read, quiz } from "./_theory.js";

const OPERA = "e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+ Nbd7 O-O-O Rd8 Rxd7 Rxd7 Rd1 Qe6 Bxd7+ Nxd7 Qb8+ Nxb8 Rd8#";

export default {
  id: "c8s5",
  title: "At a real board",
  blurb: "Rules, clocks and manners for games with real people.",
  lessons: [
    {
      id: "c8s5l1",
      title: "Rules you meet in real games",
      goal: "Know the rules people argue about",
      steps: [
        read("Touch-move", "In a real game, if you **touch** one of your pieces you must move it, if it has a legal move. If you touch an opponent's piece you must capture it, if you can. Once you let go of a piece on a square, the move is made.\n\nTo straighten a piece, first say **\"j'adoube\"** (I adjust) before touching it, and only on your own turn."),
        read("Castling, carefully", "You may castle only if the king and that rook have never moved, there are no pieces between them, the king is **not in check**, and the king does not pass through or land on a square that is attacked. Here White cannot castle short because the rook on f3 attacks f1, but castling long is fine.", { fen: "4k3/8/8/8/8/5r2/8/R3K2R w KQ - 0 1", marks: { squares: [{ sq: "f1", color: "red" }], arrows: [{ from: "f3", to: "f1", color: "red" }] } }),
        quiz("In the position shown, which castling is legal for White?", ["Only long (queenside)", "Only short (kingside)", "Both"], 0, "Right. The king would cross f1, which the rook attacks.", "Which square does the king pass over on the short side?"),
        read("En passant and promotion", "**En passant** must be played immediately: if you do not capture on the very next move, the chance is gone. **Promotion** is not limited to pieces you have lost: you can have two queens.\n\nIf a pawn reaches the last rank, you must choose a piece before the move is complete."),
        quiz("When can you capture en passant?", ["Only on the move right after the pawn jumps two squares", "Any time later", "Only with the king"], 0, "Yes. Miss the moment and it is gone.", "Think about the word immediately."),
        read("Illegal moves", "If a player makes an illegal move in a tournament, the opponent should stop the clock and call the **arbiter**. The usual penalty is extra time for the opponent, and a second illegal move can lose the game. Rules differ between events, so follow the arbiter."),
      ],
    },
    {
      id: "c8s5l2",
      title: "How games end in a draw",
      goal: "Know every way a game can be drawn",
      steps: [
        read("Ways to draw", "A game is drawn by:\n\n- **Agreement** between the players.\n- **Stalemate**: the side to move has no legal move and is not in check.\n- **Threefold repetition**: the same position three times.\n- **Fifty-move rule**: fifty moves by each side without a capture or a pawn move.\n- **Insufficient material**: neither side can checkmate.", { fen: "8/8/8/4k3/8/8/8/4KB2 w - - 0 1", say: "A king and a bishop cannot mate a lone king." }),
        read("Claiming a draw", "In an over-the-board game, threefold repetition and the fifty-move rule are **claimed**, usually by pointing out the repetition to the arbiter or writing down your move first. In modern rules, fivefold repetition and the seventy-five-move rule end the game **automatically**."),
        quiz("A king and a lone bishop against a king is...", ["A draw, nobody can mate", "A win for the bishop", "A win for the king"], 0, "Yes. Not enough material to checkmate.", "Can a single minor piece checkmate?"),
        read("Offering a draw", "The polite order: **make your move**, then offer a draw, then press your clock. Do not offer while your opponent is thinking, and do not repeat the offer every move. If the opponent declines, play on."),
        quiz("When should you offer a draw?", ["After making your move, before pressing the clock", "While your opponent is thinking", "Every move"], 0, "Right. It is the fair and correct moment.", "Think about not disturbing your opponent."),
        read("Do not give up too soon", "Many games that look lost are saved by stalemate tricks, fortresses or perpetual check. Play on until the position is truly clear."),
      ],
    },
    {
      id: "c8s5l3",
      title: "Clocks and etiquette",
      goal: "Play a clock game like a regular",
      steps: [
        read("Reading the time control", "A time control such as **15+10** means fifteen minutes each, plus ten seconds added after every move (the **increment**). **10+0** is ten minutes with no increment. The shortest games are **bullet**, then **blitz**, **rapid** and **classical**.\n\nChoose a control that lets you think but also finish: in this app, the Over the board mode has all of them."),
        read("Using the clock", "Press the clock with the **same hand** you moved with. Do not hover over it, and do not slam it. When your opponent's flag falls (the time runs out), you claim a win, unless you cannot possibly checkmate, then it is a draw.\n\nKeep an eye on both clocks, not only your own."),
        quiz("What does 5+3 mean?", ["Five minutes each plus three seconds per move", "Five moves and three minutes", "Three games of five minutes"], 0, "Yes. The second number is the increment per move.", "The second number is added to your clock."),
        read("Keeping score", "In serious games you write down every move. In Over the board mode this app can share the game as a PGN afterwards, which you can open in any chess program.\n\nIf you are very short of time, the rules let you stop writing for the last minutes."),
        quiz("What do you do before touching a piece you only want to straighten?", ["Say j'adoube", "Nothing, it is always fine", "Press the clock"], 0, "Right. Say it first, on your own turn.", "It is a French phrase."),
        read("Good manners", "Shake hands before and after. Stay quiet during the game. Do not comment on your opponent's moves. Offer a draw politely. If you win, be gracious; if you lose, say well played. These habits make you welcome at any club."),
      ],
    },
    {
      id: "c8s5l4",
      title: "A famous game: the Opera Game",
      goal: "Follow Morphy's classic attack",
      steps: [
        read("Paris, 1858", "In 1858 the American Paul Morphy, playing White, faced the Duke of Brunswick and Count Isouard in a box at the Paris opera house. The game became famous as the **Opera Game** because it shows perfect **development** and a lightning attack.\n\nBlack played 2...d6 and 3...Bg4. Watch how White pins and develops.", { fen: after("e4 e5 Nf3 d6 d4 Bg4"), say: "1.e4 e5 2.Nf3 d6 3.d4 Bg4: Black pins the knight." }),
        read("Develop with threats", "After 4.dxe5 Bxf3 5.Qxf3 dxe5 6.Bc4 Nf6 7.Qb3, White attacks both f7 and b7 at once. Every move brings a new piece into play and threatens something.\n\nBlack defends with 7...Qe7, but his development is late.", { fen: after("e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7"), marks: { arrows: [{ from: "b3", to: "f7", color: "gold" }, { from: "b3", to: "b7", color: "gold" }] } }),
        read("The sacrifice", "After 8.Nc3 c6 9.Bg5 b5, Morphy plays **10.Nxb5**, giving a knight to open lines against the king. 10...cxb5 11.Bxb5+ and the Black pieces are stuck. Black's king is still in the centre and White's rooks are ready.", { fen: after("e4 e5 Nf3 d6 d4 Bg4 dxe5 Bxf3 Qxf3 dxe5 Bc4 Nf6 Qb3 Qe7 Nc3 c6 Bg5 b5 Nxb5 cxb5 Bxb5+"), marks: { arrows: [{ from: "c3", to: "b5", color: "gold" }] } }),
        read("The finish", "Morphy brings the rooks to the d-file with 12.O-O-O, trades off the defenders with 13.Rxd7, and then plays 16.Qb8+!, a queen sacrifice. After 16...Nxb8 comes **17.Rd8#**, checkmate.", { fen: after(OPERA), marks: { squares: [{ sq: "d8", color: "green" }] } }),
        quiz("Which idea did Morphy use best in this game?", ["Rapid development and open lines", "Winning a pawn and defending it", "Avoiding all trades"], 0, "Yes. Every move developed a piece or made a threat.", "He had more pieces in play than Black."),
        quiz("What was the final move?", ["Rd8, checkmate", "Qxb8, winning the knight", "Bxd7, check"], 0, "Rd8#. The queen sacrifice cleared the path.", "It was a back rank mate."),
      ],
    },
  ],
};
