// Chapter 8, section 4: Calculation and thinking.
import { after, read, quiz } from "./_theory.js";

export default {
  id: "c8s4",
  title: "Calculation and thinking",
  blurb: "How strong players decide what to play.",
  lessons: [
    {
      id: "c8s4l1",
      title: "Forcing moves first",
      goal: "Calculate with checks, captures and threats",
      steps: [
        read("Look at the forcing moves", "When you calculate, start with the moves that **force** a reply: checks, captures and threats. They limit your opponent's options, so the tree of possibilities stays small and you can see further.\n\nQuiet moves are fine, but they open many replies at once and are much harder to calculate.", { fen: "6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1", marks: { arrows: [{ from: "d1", to: "d8", color: "gold" }] }, say: "Check first: does it work?" }),
        read("Make a short tree", "List your **candidate moves**, two or three at most. For each one, write the opponent's most likely replies, then your answers. Stop when the position becomes quiet: nothing is attacked and no checks remain.\n\nThen compare the final positions, not the middle of the lines."),
        quiz("In the position shown, what is your first candidate?", ["Rd8, a check", "h3, a quiet move", "Kg2, a quiet move"], 0, "Rd8 is check, and the king has no escape. It is mate.", "Start with the forcing moves."),
        read("Ask what your opponent wants", "After you find a good move, spend a few seconds on the reply that **hurts most**. Many blunders come from calculating only your own plan and forgetting that the other side also moves."),
        quiz("Which moves do you calculate first?", ["Checks, captures and threats", "Quiet pawn moves", "The opponent's last move"], 0, "Yes. They are the easiest to see through.", "Which moves limit the replies?"),
        read("Stop at quiet positions", "You do not have to calculate to the end of the game. Go until the position is **quiet** and you can judge it by material, king safety and activity. Longer lines only help if you stay accurate."),
      ],
    },
    {
      id: "c8s4l2",
      title: "Seeing the board in your head",
      goal: "Calculate without moving the pieces",
      steps: [
        read("Visualisation", "**Visualisation** is seeing the position after a line of moves without touching the pieces. It is the skill behind calculation, and it improves with practice, like a muscle.\n\nStart with short lines of two or three moves and build up slowly."),
        read("How to train", "- Look at a puzzle for a few seconds, then solve it from memory of the position.\n- Say the moves of a line out loud in your head: knight to f5, bishop takes f5.\n- After a line, ask: where is every piece now?\n\nTen minutes a day beats an hour once a month."),
        quiz("What is the best way to improve visualisation?", ["Calculate short lines in your head, then longer ones", "Never calculate without moving pieces", "Only play fast games"], 0, "Yes. Build the skill step by step.", "Muscles grow with progressive training."),
        read("Track the pieces that moved", "In a long line, most pieces do **not** move. Only keep track of the ones that do: the moving pieces and the squares they leave and arrive on.\n\nWhen you lose track, go back one move: a clear picture of two moves is better than a vague one of five."),
        quiz("In a long line, what should you track?", ["The pieces that move and the squares they change", "Every piece all the time", "Only the queens"], 0, "Right. The rest of the board stays the same.", "What stays the same?"),
        read("Blindfold fun", "Playing a game with your eyes closed, or looking at the board and imagining the moves a few turns ahead, is a classic exercise. It is not a trick: it trains exactly what you need over the board."),
      ],
    },
    {
      id: "c8s4l3",
      title: "How to evaluate a position",
      goal: "Judge who stands better and why",
      steps: [
        read("A simple checklist", "To judge a position, go through the same list every time:\n\n- **Material**: who is ahead?\n- **King safety**: whose king is more exposed?\n- **Activity**: whose pieces do more?\n- **Pawn structure**: weaknesses and passed pawns.\n- **Threats**: what is attacked now?\n\nYou do not need numbers. A clear sentence, such as White is better because his king is safer, is enough.", { fen: after("e4 e5 Nf3 Nc6 Bc4 Nf6 d4 exd4 O-O Nxe4 Re1 d5 Bxd5 Qxd5 Nc3 Qa5"), say: "Use the checklist on this position." }),
        read("Compare the lines", "When you calculate, you end up with several final positions. Use the checklist on each of them and **compare**. Choose the line where the sum of the factors is best for you.\n\nThis is easier than trying to guess one number for a position: you compare, you do not measure."),
        quiz("What do you compare after calculating several lines?", ["The final positions", "How many moves each line has", "How fast you found them"], 0, "Yes. Judge the end results with the checklist.", "Look at where the lines lead."),
        read("Do not forget safety", "Before you play, run the **blunder check**: after my move, can the opponent capture something for free, give check with a fork, or make a threat I cannot meet? One extra look prevents most disasters."),
        quiz("What does the blunder check ask?", ["Can the opponent punish my move at once?", "Is my move pretty?", "Did I play the same opening move?"], 0, "Right. Check his best reply before you move.", "Think about the reply, not your move."),
        read("Practice makes it fast", "At first, the checklist takes time. After a few weeks it becomes automatic and takes seconds. That is the point: good habits free your mind for the real calculation."),
      ],
    },
    {
      id: "c8s4l4",
      title: "Learning from your own games",
      goal: "Turn every game into a lesson",
      steps: [
        read("Your best teacher", "Your own games show **your** weaknesses, which no book can know. After a game, review it while it is still fresh: find the moment the game turned and ask why you missed the right idea.\n\nThe Game review in this app does the heavy lifting with the engine, but you learn most by thinking first."),
        read("Think before the engine", "Try this order:\n\n- Replay the game and note where you felt unsure.\n- Guess your biggest mistake before looking at the engine.\n- Then compare: did the engine agree?\n\nThe gap between your guess and the engine's is exactly what you need to study."),
        quiz("What is the best order to review a game?", ["Think first, then check with the engine", "Only read the engine's moves", "Skip the review if you won"], 0, "Yes. Your own thoughts show what you missed.", "What teaches you more, a guess or a reading?"),
        read("Keep a list of patterns", "Mistakes repeat. Keep a short list of your top three habits: leaving pieces undefended, missing a fork, rushing in the opening. Read it before you play.\n\nThe Practise mistakes feature of this app does this for you by saving positions from your games."),
        quiz("Why keep a list of your repeated mistakes?", ["Habits repeat, so fixing them has the biggest payoff", "To feel bad", "It is required in tournaments"], 0, "Right. A few habits cause most of your losses.", "What does a pattern mean?"),
        read("Review wins too", "A win can hide mistakes the opponent did not punish. Review your wins as well: if the engine shows a big swing you did not notice, that is a lesson for a stronger opponent."),
      ],
    },
  ],
};
