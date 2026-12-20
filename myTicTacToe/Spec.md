# Tic-Tac-Toe Desktop Application - Detailed Project Specification

## 1. Document Purpose

This document specifies the intended behavior, architecture, user experience, data model, algorithms, quality attributes, and acceptance criteria for the Tic-Tac-Toe desktop application contained in this workspace.

The specification is based on the checked-in implementation in `tictactoe.py`. Where the implementation and this specification differ, the difference is identified explicitly as a gap, defect, or future enhancement rather than silently presented as existing behavior.

## 2. Product Summary

The project is a local, single-window Tic-Tac-Toe game implemented in Python using Tkinter. It provides:

- A human versus computer mode.
- A local two-player mode.
- A 3 × 3 board.
- Win and draw detection.
- Game reset.
- Runtime mode selection.
- An AI opponent using minimax search with alpha-beta pruning.

The application is intended for desktop use and does not require accounts, networking, persistence, or third-party Python packages.

## 3. Scope

### 3.1 In Scope

- Starting the application.
- Selecting the game mode.
- Starting a new game.
- Selecting board positions.
- Alternating turns in two-player mode.
- Executing a computer move in computer mode.
- Detecting wins and draws.
- Displaying status and final results.
- Preventing moves after a terminal state.
- Applying a consistent fixed window and visual theme.

### 3.2 Out of Scope for the Current Implementation

- Online or network multiplayer.
- Saved games.
- Match history or statistics.
- Player profiles.
- Difficulty settings.
- Timed turns.
- Sound effects or music.
- Alternate board sizes.
- Alternate rules.
- Undo and redo.
- Move hints.
- Computer-vs-computer play.
- Internationalization/localization.
- Persistence of settings or high scores.
- Mobile or web deployment.
- Animated transitions.
- Automated in-product help.

These items may be candidates for future releases but are not requirements of the current application.

## 4. Repository and Runtime Context

### 4.1 Repository Files

The repository currently contains:

- `tictactoe.py`: The application implementation.
- `README.md`: Repository documentation that does not match the actual application; it currently describes a Pygame Maze Rush project.
- `requirements.txt`: A note stating that no third-party Python packages are required.
- `.git/`: Git repository metadata.

### 4.2 Supported Runtime

- Python 3.
- Tkinter.
- A graphical desktop environment capable of opening Tk windows.
- A Python installation whose Tkinter package is available.

There are no declared third-party package dependencies.

### 4.3 Launch

The application is launched as:

```bash
python tictactoe.py
```

The source-level entry point must be guarded by:

```python
if __name__ == "__main__":
    ...
```

Importing `tictactoe.py` must not create an application window or enter the Tk event loop.

## 5. Functional Requirements

### FR-1: Application Initialization

On launch, the application shall:

1. Create a root Tkinter window.
2. Set the window title to `Tic-Tac-Toe`.
3. Configure the application background.
4. Disable window resizing.
5. Construct all required controls.
6. Initialize a new game.
7. Enter the Tkinter main event loop.

### FR-2: Initial State

On a new game, the application shall:

- Set every board position to empty.
- Set the active turn to X.
- Set the finished state to false.
- Clear all board button text.
- Display `X goes first`.
- Preserve the selected mode unless reset is initiated because a mode change occurred.

### FR-3: Mode Selection

The application shall expose two modes:

- `VS COMPUTER`
- `2 PLAYERS`

The default mode shall be `VS COMPUTER`.

Changing the selected mode shall start a new game. The change shall:

- Clear the board.
- Reset the active turn to X.
- Clear terminal status.
- Update or initialize the status text.

### FR-4: Board Construction

The board shall contain nine interactive square controls arranged as:

| 0 | 1 | 2 |
|---|---|---|
| 3 | 4 | 5 |
| 6 | 7 | 8 |

Each square shall correspond to exactly one board index.

### FR-5: Human Move

Selecting an empty square shall:

1. Be rejected if the game is finished.
2. Be rejected if the selected square is occupied.
3. Place the active human symbol in that position.
4. Update the corresponding board button.
5. Evaluate the resulting board.

In 2 PLAYERS mode, each human move is an explicit player move.

In VS COMPUTER mode, human moves use X.

### FR-6: Occupied and Terminal Moves

The application shall ignore presses on occupied squares.

The application shall ignore moves after either:

- A win has been detected.
- A draw has been detected.

No status or board mutation shall occur solely as the result of an invalid move.

### FR-7: 2 PLAYERS Turn Handling

After a non-terminal move in 2 PLAYERS mode:

- X shall become O if X just moved.
- O shall become X if O just moved.
- The status shall display `<symbol>'s turn`.

The application shall not invoke the computer AI in this mode.

### FR-8: VS COMPUTER Turn Handling

After an X move in VS COMPUTER mode:

1. Evaluate the board for a win or draw.
2. If terminal, do not calculate or make a computer move.
3. If non-terminal, run minimax for O.
4. If minimax provides a legal move, place O at that position.
5. Evaluate the board again.
6. If terminal, display the terminal status.
7. If non-terminal, leave X as the active human turn and allow the next human move.

The implementation should not mutate an occupied square as a result of the computer move.

### FR-9: New Game

Activating NEW GAME shall start a fresh game while preserving the selected mode.

The reset shall:

- Replace the board with nine empty positions.
- Reset turn to X.
- Set finished to false.
- Clear all board button text.
- Restore button foreground styling.
- Set status to `X goes first`.

### FR-10: Win Detection

A win shall be detected when the same non-empty symbol occurs in all three positions of a supported line.

Supported lines shall be:

- `(0, 1, 2)`
- `(3, 4, 5)`
- `(6, 7, 8)`
- `(0, 3, 6)`
- `(1, 4, 7)`
- `(2, 5, 8)`
- `(0, 4, 8)`
- `(2, 4, 6)`

The winner shall be returned as `X` or `O`.

### FR-11: Draw Detection

If no winner exists and every board position is occupied, the board shall be classified as `Draw`.

In the current implementation, return precedence is:

1. Win.
2. Draw.
3. `None`.

No board containing a win should be reported as a draw.

### FR-12: Status and Terminal State

When a terminal result is found:

- The application shall set its finished state to true.
- A win shall display `X wins!` or `O wins!`.
- A draw shall display `It's a draw!`.
- Further board moves shall be ignored.

For a non-terminal board:

- 2 PLAYERS mode shall display the active player's turn.
- VS COMPUTER mode may use the existing status `X goes first` or a turn/status appropriate to the current state.

## 6. Computer AI Specification

### 6.1 Role and Perspective

The computer shall play O. The human shall play X in VS COMPUTER mode.

The AI shall evaluate legal moves on a mutable board and return:

- A numeric score.
- A preferred move index, or `None` when no move is applicable.

### 6.2 Search Algorithm

The current implementation uses a depth-aware minimax algorithm with alpha-beta pruning.

At a terminal node:

- O win: `10 - depth`.
- X win: `depth - 10`.
- Draw: `0`.

Interpretation:

- O prefers faster wins because the score decreases as depth increases.
- X prefers slower O wins and faster X wins because the human side is the minimizing side.
- Draw is neutral.

### 6.3 AI Turn

When the computer is maximizing:

- Initial best score shall be low enough to be replaced by a valid move.
- A move with a higher score shall replace the preferred move.

When the opponent is minimizing:

- Initial best score shall be high enough to be replaced by a valid move.
- A move with a lower score shall replace the preferred move.

The search shall consider only empty positions.

### 6.4 Alpha-Beta Pruning

At each node:

- The maximizing player shall update alpha.
- The minimizing player shall update beta.
- Remaining branches shall be pruned when alpha is greater than or equal to beta.

The alpha-beta implementation shall restore board positions after recursive evaluation.

### 6.5 AI Move Contract

The public or internal AI call shall accept a board state and whether it is O's turn.

For the expected computer invocation, it shall be called with `computer_turn=True`.

The move result shall be:

- A legal empty board index, or.
- `None` if no move is available.

The caller shall not place O if no move is returned.

## 7. Data Model

### 7.1 Board

The board shall be represented as a list of nine strings:

```python
["", "", "", "", "", "", "", "", ""]
```

Allowed values:

- `""`
- `"X"`
- `"O"`

The board shall not contain other symbols in normal operation.

### 7.2 Application State

The `TicApp` state shall include:

- `root`: The Tkinter root window.
- `mode`: Selected mode as a Tkinter `StringVar`.
- `status`: Status label.
- `buttons`: Nine board buttons.
- `board`: Nine-position board list.
- `turn`: Active symbol in 2 PLAYERS mode.
- `finished`: Whether the board is terminal.

### 7.3 State Invariants

Under normal operation:

- `board` has exactly nine elements.
- `buttons` has exactly nine elements.
- A board position and its corresponding button text should agree.
- An occupied board index should not have an empty button.
- An empty board index should not have X or O displayed.
- `finished=True` should correspond to a win or draw.
- A non-terminal board should not set `finished=True`.

## 8. User Interface Specification

### 8.1 Overall Appearance

The current visual theme is dark and neon:

- Main background: `#101827`.
- Panel/button background: `#1e2c42`.
- Primary blue accent: `#48c9ff`.
- Text: `#eff7ff`.
- O accent: `#fba978`.

The exact values are implementation constants and may be changed only when the project has an approved visual update.

### 8.2 Window

- Title: `Tic-Tac-Toe`.
- Resizing: disabled.
- Background: application background.
- Layout: vertical.

The application shall remain usable with the currently selected fixed-size controls.

### 8.3 Title

The title text shall be:

`TIC-TAC-TOE`

It shall use a prominent bold sans-serif font and the primary accent color.

### 8.4 Mode Selector

- Control: Tkinter `OptionMenu`.
- Options:
  - `VS COMPUTER`
  - `2 PLAYERS`
- Default:
  - `VS COMPUTER`
- Selection change: reset the game.

### 8.5 Status Label

The status label shall communicate:

- Initial state.
- Active player state.
- Terminal win or draw state.

Long status strings should not overlap adjacent controls.

### 8.6 Board Buttons

Board buttons shall:

- Be arranged in a 3 × 3 grid.
- Display no text when empty.
- Display X or O when occupied.
- Use flat relief.
- Use a sufficiently large symbol font.
- Provide a distinct visual accent for X and O.

Button X/O foreground behavior in the current implementation:

- X: blue.
- O: warm orange.

### 8.7 NEW GAME Button

The NEW GAME control shall:

- Reset the current game.
- Preserve the selected mode.
- Be visibly identifiable.
- Use the primary accent as its background.

## 9. Event and Control Flow

### 9.1 Start-Up Flow

```text
Create root
  -> Configure title/background/resizing
  -> Construct widgets
  -> Initialize state
  -> Enter mainloop
```

### 9.2 Human Move Flow in 2 PLAYERS

```text
Button pressed
  -> Ignore if finished or occupied
  -> Put active symbol
  -> Check terminal state
  -> If terminal: finish
  -> Else switch turn
  -> Update status
```

### 9.3 Human Move Flow in VS COMPUTER

```text
Button pressed
  -> Ignore if finished or occupied
  -> Put X
  -> Check terminal state
  -> If terminal: finish
  -> Else invoke minimax for O
  -> Place returned O move if legal
  -> Check terminal state
```

### 9.4 Reset Flow

```text
Reset requested
  -> Clear board
  -> Set turn X
  -> Set finished false
  -> Clear board buttons
  -> Set status X goes first
```

### 9.5 Mode Change Flow

```text
Mode selection changes
  -> Reset requested
  -> Clear board
  -> Set turn X
  -> Set status X goes first
```

## 10. Visual and Interaction Requirements

- Buttons should respond to both mouse and keyboard activation where provided by Tkinter.
- Invalid moves should not raise application errors.
- A valid move should update the board and UI synchronously.
- Computer moves should occur within the same event call after the human move.
- The result status should remain visible after the game ends.
- Resetting after a result should restore a clean board.
- Changing modes after a result should restore a clean board.
- The application should not crash after repeated resets.
- The application should not crash after repeated mode changes.

## 11. Error Handling and Defensive Behavior

### 11.1 Invalid Board Indices

Internal callers should not pass an index outside `0` through `8`.

If defensive checks are added:

- Out-of-range indices should be rejected safely.
- Invalid internal indices should not mutate the board.
- Invalid symbols should not be written to the board.

### 11.2 Tkinter Environment Failure

If Tkinter cannot initialize because a graphical environment or Tk is unavailable, the application may terminate with an environment/runtime error.

The software should not silently claim that a game started when no window can be created.

### 11.3 AI Failure

If AI search fails or returns an illegal move:

- It shall not place a symbol at an occupied position.
- It shall not place a symbol at an out-of-range position.
- The application should fail visibly or fall back according to the project's implementation policy.

The current implementation assumes the AI returns a legal move and does not add explicit fallback behavior.

## 12. Performance Requirements

- Empty board AI search is bounded by the finite nine-square Tic-Tac-Toe state space.
- Alpha-beta pruning should reduce work compared with equivalent plain minimax.
- UI updates should occur quickly enough for normal desktop interaction.
- No background thread is required for the current board search.
- The application should remain responsive during normal human and AI moves.

If search latency becomes noticeable on slower systems or a more complex future AI is introduced, search should be moved to an appropriate asynchronous mechanism rather than blocking Tkinter indefinitely.

## 13. Accessibility Recommendations

The current implementation does not specify comprehensive accessibility support. Future work should consider:

- Keyboard focus for board buttons.
- Keyboard-operable mode selection.
- Clear focus indication.
- Sufficient foreground/background contrast.
- Screen-reader accessible control labels.
- Status updates exposed as accessible notifications where supported.
- Non-color-only representation of X and O.
- Configurable fonts or OS accessibility settings.

These recommendations are not fully implemented unless separately accepted.

## 14. Security and Privacy

- The application processes no external user data.
- The application requires no network connection.
- The application stores no credentials.
- The application does not persist games or player data.
- The application should not execute or evaluate player-entered text.
- Third-party package risk is minimal by default because no third-party runtime packages are required.

## 15. Reliability and State Safety

The implementation should protect or preserve these invariants:

- Reset leaves exactly nine empty squares.
- Reset leaves exactly nine cleared buttons.
- A legal move increases the number of occupied board positions by exactly one.
- A computer move does not alter or overwrite a human move.
- A reset cannot leave `finished=True` while the new board is playable.
- A terminal board prevents additional moves.
- AI board recursion restores all temporary placements.
- Board and button state remain synchronized.

## 16. Test Specification

### 16.1 Unit Tests: `winner`

Test all eight winning combinations for X.

Test all eight winning combinations for O.

Test mixed or incomplete lines.

Test:

- Empty board returns `None`.
- Full board without a line returns `Draw`.
- Full board with a line returns the symbol, not `Draw`.
- Board with a win and empty positions returns the symbol.

### 16.2 Unit Tests: `minimax`

Test:

- Immediate O win is selected.
- Immediate X block is selected by O when required.
- Empty board returns a legal move.
- Terminal board returns no meaningful move requirement.
- Board is restored after every recursive call.
- Returned move is empty in the input board.
- Alpha-beta and non-pruned reference searches agree on scores and selected moves where move tie-breaking is deterministic.

### 16.3 2 PLAYERS UI Tests

Test:

- Initial mode and status.
- X starts.
- X move prevents a second X move by occupied-square guarding.
- O move follows X.
- X move follows O.
- Occupied square press has no effect.
- Win ends game.
- Draw ends game.
- NEW GAME resets board.
- Mode changes reset board.
- Moves after terminal state are ignored.

### 16.4 VS COMPUTER UI Tests

Test:

- Human X starts.
- Human move creates an O response.
- O never overwrites X.
- O never overwrites an existing O.
- Human can win.
- Computer can win.
- Draw can occur.
- Terminal human move prevents a computer response.
- NEW GAME cancels or resets all computer state.
- Mode switching to and from computer play is safe.

### 16.5 Example Acceptance Cases

#### AC-1: Initial State

Given application launch,

- Exactly nine board controls exist.
- VS COMPUTER is selected.
- The board is empty.
- Status is `X goes first`.

#### AC-2: Human Move

Given an empty board in 2 PLAYERS mode,

- Selecting index 4 with X.
- Index 4 displays X.
- Status is `O's turn`.

#### AC-3: Occupied Square

Given index 4 contains X,

- Selecting index 4 shall not change board state or turn.

#### AC-4: Win

Given X at 0 and 1,

- X selecting 2 shall display `X wins!`.
- All further moves shall be ignored.

#### AC-5: Draw

Given a full board without a winning line,

- Status shall be `It's a draw!`.
- Further moves shall be ignored.

#### AC-6: Computer Response

Given VS COMPUTER and an empty or non-terminal board,

- Human X shall move.
- The AI shall place exactly one O in an empty position if the board is non-terminal.

#### AC-7: Reset

Given a completed game,

- Activating NEW GAME shall clear all nine positions.
- Active turn shall be X.
- Status shall be `X goes first`.

## 17. Known Gaps and Defects

### 17.1 README Mismatch

The checked-in README describes Maze Rush, Pygame, keyboard maze controls, enemies, lives, and high scores. The checked-in application is Tic-Tac-Toe with Tkinter.

The README is not a valid source of setup or usage instructions for this workspace.

### 17.2 Requirements File

`requirements.txt` contains only:

```text
# No third-party Python packages required.
```

This is compatible with the implementation, but any packaging or environment instructions should explicitly state that Tkinter itself must be available.

### 17.3 Turn Status in Computer Mode

After the human and computer moves, the status remains whatever `check()` set or retains unless reset initially sets `X goes first`. The current code does not continuously label the human turn after every computer move. This is a UI consistency gap.

### 17.4 Status After 2 PLAYER Reset

Reset always sets `X goes first`, including in 2 PLAYERS mode, which is appropriate.

### 17.5 Mode Change Callback

The OptionMenu callback calls reset for mode changes. Resetting is correct, but a mode change may result in a status that does not mention the selected mode.

### 17.6 Computer Move Reentrancy

The computer move is calculated synchronously in the human button callback. Normal Tkinter event handling should prevent overlapping human events during the short search, but a future slower AI should not block or allow UI reentrancy.

### 17.7 AI Testability

Board mutation and search are tightly coupled. Extracting pure or clearly scoped helpers may improve testability.

### 17.8 Accessibility

No explicit accessible names, focus policies, or screen-reader status mechanisms are specified or implemented.

## 18. Recommended Improvements

The following are recommendations, not claims of current behavior:

- Replace or supplement README.md with instructions for the Tic-Tac-Toe application.
- Add a test suite for winner detection, AI, reset, and UI state.
- Extract constants for symbols and status strings.
- Make AI search board-mutating behavior explicit and robust.
- Improve computer-mode status to indicate `X's turn` after O responds.
- Add a consistent status policy across both modes.
- Disable or ignore board buttons terminally, rather than relying only on `play` guards.
- Add type hints and dataclass or enum-based state where appropriate.
- Add keyboard and accessibility labels.
- Make the window layout responsive to OS font scaling.
- Add an optional difficulty setting only if requested.
- Add undo only if rules and AI behavior are defined.

## 19. Non-Functional Requirements

### 19.1 Usability

- Controls shall be recognizable.
- The board shall be readable.
- Status shall be visible.
- Reset shall be reachable in one control activation.
- Mode change shall be reachable in one control activation.

### 19.2 Reliability

- Repeated resets shall not corrupt state.
- Invalid actions shall not raise uncaught application exceptions.
- Normal completion and restart cycles shall remain usable.

### 19.3 Maintainability

- Winning lines should be centralized.
- Board and AI logic should be separable from Tkinter UI code where practical.
- Constants should avoid duplicate unrelated values.
- Public behavior should be covered by tests.

### 19.4 Portability

- The project should run on Python installations that provide Tkinter.
- Platform-specific launch behavior should be documented.
- The UI should avoid unsupported platform-only features.

### 19.5 Startup

- The application should launch without third-party package installation.
- Tkinter availability should be documented as an environment requirement.

## 20. Packaging and Documentation Specification

The README intended for this repository shall:

- Identify the project as Tic-Tac-Toe.
- Identify Tkinter as the UI toolkit.
- State Python and Tkinter requirements.
- Explain third-party dependency status.
- Provide launch instructions.
- Explain both modes.
- Explain mouse interaction.
- Explain NEW GAME behavior.
- Describe the project file layout.
- Not describe Maze Rush or Pygame features unless those projects are separately added.

## 21. Acceptance and Release Criteria

A release is acceptable only if:

- The application launches.
- No required third-party package is missing.
- Both modes are available.
- A human can make legal moves.
- 2 PLAYERS alternates turns.
- VS COMPUTER makes legal moves.
- Wins and draws are detected.
- Terminal moves are ignored.
- Reset works.
- Mode changes reset safely.
- The README does not advertise unrelated functionality.
- Automated tests cover terminal logic and AI behavior to the extent accepted by the project.

## 22. Traceability Matrix

| Requirement | Implementation Area |
|---|---|
| Board and moves | `TicApp.play`, `TicApp.put` |
| Reset | `TicApp.reset` |
| Mode selection | `TicApp.build_ui`, `TicApp.mode` |
| Win/draw | `winner`, `TicApp.check` |
| Computer AI | `minimax` |
| Winning lines | `LINES` |
| UI construction | `TicApp.build_ui` |
| Entry point | `if __name__ == "__main__"` |

## 23. Implementation Notes

The current source uses mutable board state and a synchronous event flow.

The `winner` function should remain authoritative for game termination unless the architecture is intentionally refactored.

The AI should receive and mutate a board temporarily, restore it after each recursive branch, and not modify the UI.

UI code should call pure or clearly scoped game logic rather than duplicating win/draw rules.

## 24. Final Position

This specification describes the current Tic-Tac-Toe application and identifies where the repository documentation and implementation require correction or clarification. Future additions should update this document, tests, and README together so the specification remains an accurate source of truth.
