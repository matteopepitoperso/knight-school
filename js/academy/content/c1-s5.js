// Chapter 1, section 5: What pieces are worth and basic ideas.
const L = (title, text, fen, o = {}) => ({ type: "learn", title, text, ...(fen ? { fen } : {}), ...o });
const C = (prompt, options, answer, explain, fen, o = {}) => ({ type: "choose", prompt, options, answer, explain, ...(fen ? { fen } : {}), ...o });
const S = (prompt, fen, targets, explain, rule, o = {}) => ({ type: "squares", prompt, fen, targets, explain, ...(rule ? { rule } : {}), ...o });
const M = (prompt, fen, line, hint, explain, o = {}) => ({ type: "move", prompt, fen, line, hint, explain, ...o });
const sq = (color, ...list) => list.map((s) => ({ sq: s, color }));
const ar = (color, ...pairs) => pairs.map(([from, to]) => ({ from, to, color }));

export default {
  id: "c1s5",
  title: "Values and basic ideas",
  blurb: "What pieces are worth and how a game flows.",
  lessons: [
    {
      id: "c1s5l1",
      title: "What pieces are worth",
      goal: "Count material: 1, 3, 3, 5, 9",
      steps: [
        S("Tap the white queen.", "k7/8/8/8/8/8/5P2/1QRBN2K w - - 0 1", ["b1"], "The queen is worth 9 points, more than any other piece except the king.", null, { text: "Pieces are worth points: pawn 1, knight 3, bishop 3, rook 5, queen 9. The king has no value because losing him ends the game. Start with the queen." }),
        S("Tap the most valuable white piece, apart from the king.", "7k/8/8/8/8/8/1P2N3/K1R2B2 w - - 0 1", ["c1"], "The rook is worth 5. The bishop and knight are worth 3 each, the pawn only 1.", null, { text: "Which white piece is worth the most points? (Do not count the king.)" }),
        M("Take the black queen with your pawn.", "k7/8/8/3q4/2P5/8/8/K7 w - - 0 1", ["c4d5"], "Pawns capture diagonally, one square forward.", "Your pawn is worth 1 and the queen is worth 9. You win 9 points of material with one move.", { text: "A pawn (1) attacks a queen (9). Take her!" }),
        M("Capture the more valuable piece.", "k7/8/8/1r3p2/3N4/8/8/K7 w - - 0 1", ["d4b5"], "The knight can take the rook (5) or the pawn (1).", "The knight attacks both. The rook is worth 5 and the pawn only 1, so take the rook.", { text: "Your knight can capture two pieces. Take the one worth more." }),
        C("Who has more material?", ["Black is ahead by 1", "White is ahead", "It is equal"], 0, "White has a rook (5) and a bishop (3) = 8. Black has a queen = 9. Black is ahead by 1 point.", "3q3k/8/8/8/8/8/8/R1B4K w - - 0 1", { text: "Add up each side: rook 5 plus bishop 3, against the queen." }),
        S("Tap every black piece worth exactly 3 points.", "k7/pn1b4/8/8/8/8/8/K3R3 w - - 0 1", ["b7", "d7"], "The knight and the bishop are worth 3 each. The pawn is 1 and the king is not counted.", null, { text: "Knights and bishops are worth the same: about 3 points." }),
      ],
    },
    {
      id: "c1s5l2",
      title: "Trades",
      goal: "Know when exchanging pieces is good",
      steps: [
        L("Trading pieces", "A **trade** is when you capture a piece and your opponent captures one back. Equal trades change nothing, but winning more than you lose is the whole point of the game.", "k7/8/4p3/3b4/8/2N5/8/K7 w - - 0 1", { marks: { arrows: ar("gold", ["c3", "d5"]) } }),
        M("Trade the knight for the bishop.", "k7/8/4p3/3b4/8/2N5/8/K7 w - - 0 1", ["c3d5"], "Capture the bishop with the knight.", "You take a bishop (3) and Black retakes your knight (3) with the pawn. Equal trade: 3 for 3.", { text: "Capture the bishop. Black will take back with the pawn: a trade, 3 for 3." }),
        M("Win a rook with your bishop.", "k7/8/8/8/3r4/8/1B6/K7 w - - 0 1", ["b2d4"], "The bishop attacks the rook along the diagonal.", "Rook (5) for nothing: your bishop takes it and Black cannot take back. That is better than a trade.", { text: "Not every capture is a trade. Here nobody can take back!" }),
        M("Trade rooks as Black.", "k3r3/8/8/8/8/8/8/3KR3 b - - 0 1", ["e8e1"], "Capture the rook on e1, which is next to the white king.", "Black takes a rook (5) and the white king takes the rook back (5): an equal trade.", { text: "You play Black. Capture the rook. White will take back with the king." }),
        M("Trade queens.", "k7/8/8/4p3/3q4/8/8/3Q3K w - - 0 1", ["d1d4"], "Capture the black queen on d4.", "Queen takes queen, and the pawn on e5 takes back. 9 for 9: an equal trade.", { text: "The queens face each other. Trade them." }),
        C("Is it a good deal to give a rook (5) for a bishop (3)?", ["Yes, bishops are great", "No, you lose 2 points"], 1, "A rook is worth more than a bishop, so you would be 2 points down. Trade a lower-value piece for a higher one, not the reverse.", "k7/8/8/8/8/8/8/K7 w - - 0 1", { text: "Compare what you give with what you get." }),
      ],
    },
    {
      id: "c1s5l3",
      title: "Free pieces",
      goal: "Spot and take hanging pieces",
      themes: ["hangingPiece"],
      steps: [
        L("Hanging pieces", "A piece is **hanging** when it is attacked and nobody protects it. You can take it for free, and your opponent can do the same to yours, so always check before you move.", "k7/8/8/4n3/8/8/1B6/K7 w - - 0 1", { marks: { arrows: ar("gold", ["b2", "e5"]), squares: sq("red", "e5") } }),
        M("Take the free knight.", "k7/8/8/4n3/8/8/1B6/K7 w - - 0 1", ["b2e5"], "The bishop attacks the knight along the long diagonal.", "Nothing protects the knight, so the bishop takes it for free and wins 3 points.", { text: "The black knight is attacked and not protected. Take it." }),
        M("Take the free bishop.", "k7/8/8/8/5b2/8/8/K4R2 w - - 0 1", ["f1f4"], "The rook attacks the bishop along the f-file.", "Nobody protects the bishop, so the rook takes on f4 and wins it for free.", { text: "Look for what is attacked and unprotected. Take the bishop." }),
        M("Take the free knight with the queen.", "3q2k1/8/8/8/3N4/8/8/6K1 b - - 0 1", ["d8d4"], "The queen attacks along the d-file.", "The knight is not protected by anything, so the black queen takes it with no risk.", { text: "You play Black. A white piece is hanging on your queen's file." }),
        C("Which black piece is hanging?", ["The knight on f6", "The pawn on g7", "The bishop on c6"], 2, "The knight is protected by the pawn on g7. The bishop on c6 is attacked by the rook and protected by nothing.", "7k/6p1/2b2n2/8/8/8/1B6/2R3K1 w - - 0 1", { text: "A hanging piece is attacked and not protected. Check who protects each piece." }),
        S("Tap every hanging black piece.", "7k/8/2b2n2/8/8/8/1B6/2R3K1 w - - 0 1", ["c6", "f6"], "The bishop on c6 and the knight on f6 are both attacked and unprotected. This time the knight has lost its protector.", null, { text: "The pawn that protected the knight is gone. Find every piece you can win for free." }),
      ],
    },
    {
      id: "c1s5l4",
      title: "Protecting and counting",
      goal: "Count attackers and defenders before capturing",
      steps: [
        L("Protected pieces", "A piece is **protected** when a friend could capture back if an enemy takes it. Before you capture, count the attackers and the protectors, and start with your cheapest piece.", "k7/8/8/8/3N4/4P3/8/K7 w - - 0 1", { marks: { arrows: ar("green", ["e3", "d4"]) } }),
        M("Protect the knight with the rook.", "6k1/1b6/8/8/4N3/8/8/R6K w - - 0 1", ["a1e1"], "Put the rook on the same file as the knight.", "The black bishop attacks your knight. With the rook on e1 behind it, you could take back if it captured.", { text: "The bishop on b7 attacks your knight. Protect it: the rook can look at e4 from e1." }),
        S("Tap every white piece that attacks the black knight on d5.", "k7/8/4p3/3n4/2B5/4N3/8/K7 w - - 0 1", ["c4", "e3"], "The bishop and the knight both attack d5. Black has one protector, the pawn on e6.", null, { text: "Count the attackers first. Who attacks the knight on d5?" }),
        M("Win a pawn: capture, recapture, capture.", "k7/8/4p3/3n4/2B5/4N3/8/K7 w - - 0 1", ["e3d5", "e6d5", "c4d5"], "Both attackers are worth 3. Start with either one.", "Take with either piece first: the other one recaptures. You take a knight and a pawn (4) and lose one piece (3). Two attackers beat one protector.", { text: "Two attackers, one protector. It does not matter which one takes first: the other one recaptures.", alt: ["c4d5"] }),
        M("Count and win as Black: knight takes first.", "1r4k1/8/8/8/3n4/1B6/P7/6K1 b - - 0 1", ["d4b3", "a2b3", "b8b3"], "Start with the cheaper piece: the knight.", "The knight takes on b3, the pawn takes back, and the rook takes on b3: you win a bishop and a pawn (4) and lose a knight (3). Use your cheapest piece first.", { text: "You play Black: two attackers (knight, rook) against one protector (pawn). Who captures first?" }),
        C("With several attackers, which piece should capture first?", ["The cheapest piece", "The most valuable piece", "The king"], 0, "Capture first with the piece you mind losing least. The more valuable piece then still stands for the final capture.", "k7/8/8/8/8/8/8/K7 w - - 0 1", { text: "Ask yourself which piece you would mind losing least." }),
      ],
    },
    {
      id: "c1s5l5",
      title: "Phases of a game",
      goal: "Know the opening, middlegame and endgame",
      steps: [
        L("Three phases", "A game has three phases. In the **opening** you bring out your pieces, fight for the centre and castle; in the **middlegame** you attack and defend; in the **endgame** few pieces remain and the king joins the fight.", "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5"),
        M("Open by taking the centre: play e2 to e4.", "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1", ["e2e4"], "Push the pawn in front of the king two squares.", "The e4 pawn takes space in the centre and opens lines for the queen and bishop.", { text: "Opening rule 1: control the centre. Push the king's pawn two squares." }),
        M("Answer in the centre: play e7 to e5.", "rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1", ["e7e5"], "Push Black's king pawn two squares.", "Black fights for the centre in the same way.", { text: "You play Black. Match White's move and take your share of the centre." }),
        M("Develop a knight: play it to f3.", "rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2", ["g1f3"], "The knight jumps from g1.", "Opening rule 2: bring out your knights and bishops. From f3 the knight watches the centre.", { text: "Opening rule 2: develop knights and bishops toward the centre. Knight to f3." }),
        M("Castle to keep your king safe.", "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/3P1N2/PPP2PPP/RNBQK2R w KQkq - 0 5", ["e1g1"], "Move the king two squares toward the h-rook.", "Opening rule 3: castle early. Your king is tucked away and your rook joins the game.", { text: "Opening rule 3: castle. Everything is ready." }),
        C("Which phase is this?", ["Opening", "Endgame", "Middlegame"], 1, "Only kings and a few pawns remain. In the endgame the king becomes an active fighter.", "8/5pk1/6p1/8/8/6P1/5PK1/8 w - - 0 1", { text: "Count the pieces left on the board. Is the king safe to walk out?" }),
        M("Bring the king into the fight.", "8/5pk1/6p1/8/8/6P1/5PK1/8 w - - 0 1", ["g2f3"], "Step the king toward the centre.", "In the endgame there is little danger of checkmate, so the king is a strong piece and should go forward.", { text: "In the endgame the king is strong. Walk him toward the action." }),
      ],
    },
  ],
};
