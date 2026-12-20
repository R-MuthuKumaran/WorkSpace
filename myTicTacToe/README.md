# Tic-Tac-Toe

A local, single-window Tic-Tac-Toe desktop application implemented with Python and Tkinter.

## Status

The project includes the modular Tkinter application, pure game-rule logic, and computer AI search. Automated controller, rules, and AI tests pass; Tkinter smoke checks are available on systems with a graphical environment.

## Requirements

- Python 3.10 or newer
- Tkinter, provided by the operating system or Python distribution
- No third-party Python runtime packages

Tkinter is not consistently installable from `requirements.txt`. On Linux, install your distribution's Tk package if necessary (for example, `python3-tk` on Debian/Ubuntu). On macOS and standard Windows Python distributions, Tk is commonly included.

## Project layout

```text
tic_tac_toe/    Modular application package
tests/          Automated tests
spec/           Product and architecture specification
tictactoe.py    Thin compatibility launcher
pyproject.toml  Project metadata and tooling configuration
requirements.txt Environment/runtime note
```

The specification is maintained at [spec/Spec.md](spec/Spec.md).

## Launch

From this project directory:

```bash
python -m tic_tac_toe
```

The compatibility launcher is also available:

```bash
python tictactoe.py
```

Importing the package or launchers does not create a Tk window.

## Playing

- `VS COMPUTER` is the default mode. X is controlled by the human and O is controlled by the computer.
- `2 PLAYERS` alternates X and O for two local human players.
- Select one of the nine board squares to make a move.
- Select `NEW GAME` to clear the board and start again while preserving the selected mode.
- Changing modes starts a fresh game.

## Project and test layout

- `tic_tac_toe/game.py` contains board rules and terminal-result evaluation.
- `tic_tac_toe/ai.py` contains computer minimax/alpha-beta search.
- `tic_tac_toe/app.py` contains the Tkinter interface and game-state controller.
- `tic_tac_toe/models.py` contains symbols, modes, and shared constants.
- `tests/` contains automated game, AI, and controller tests.
- `spec/Spec.md` contains the product, architecture, and acceptance specification.

Tkinter availability and platform setup:

- Windows/macOS: use a Python distribution that includes Tk support.
- Debian/Ubuntu Linux: install the distribution Tk package (commonly `python3-tk`) if `import tkinter` fails.
- No third-party Python runtime package is required.

## Development test setup

Create and activate a virtual environment, then install test tooling:

```bash
python -m pip install -e ".[test]"
python -m pytest
```

