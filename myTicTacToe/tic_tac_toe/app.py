"""Tkinter application and game controller."""

from collections.abc import Callable

from .ai import find_best_move
from .game import apply_move, empty_board, other_symbol, winner
from .models import BOARD_SIZE, GameMode, Symbol


class GameController:
    """Mode-independent game state and rules coordination."""

    def __init__(
        self,
        mode: GameMode = GameMode.VS_COMPUTER,
        on_change: Callable[[], None] | None = None,
    ) -> None:
        self.mode = mode
        self.board = empty_board()
        self.turn = Symbol.X.value
        self.finished = False
        self.status = "X goes first"
        self._on_change = on_change

    def reset(self) -> None:
        self.board = empty_board()
        self.turn = Symbol.X.value
        self.finished = False
        self.status = "X goes first"
        self._notify()

    def set_mode(self, mode: GameMode) -> None:
        self.mode = mode
        self.reset()

    def play(self, index: int) -> bool:
        if (
            self.finished
            or not isinstance(index, int)
            or isinstance(index, bool)
            or not 0 <= index < BOARD_SIZE
        ):
            return False

        if self.mode == GameMode.TWO_PLAYERS:
            if not apply_move(self.board, index, self.turn):
                return False
            if self._finish_if_terminal():
                return True
            self.turn = other_symbol(self.turn)
            self.status = f"{self.turn}'s turn"
            self._notify()
            return True

        if not apply_move(self.board, index, Symbol.X.value):
            return False
        if self._finish_if_terminal():
            return True

        computer_move = find_best_move(self.board, computer_turn=True)
        if computer_move is not None:
            apply_move(self.board, computer_move, Symbol.O.value)
        self._finish_if_terminal()
        if not self.finished:
            self.turn = Symbol.X.value
            self.status = "X's turn"
        self._notify()
        return True

    def _finish_if_terminal(self) -> bool:
        result = winner(self.board)
        if result is None:
            return False
        self.finished = True
        if result == "Draw":
            self.status = "It's a draw!"
        else:
            self.status = f"{result} wins!"
        self._notify()
        return True

    def _notify(self) -> None:
        if self._on_change is not None:
            self._on_change()


class TicTacToeApp:
    """Construct and coordinate the Tkinter interface."""

    def __init__(self, root: object) -> None:
        import tkinter as tk

        self.root = root
        self.root.title("Tic-Tac-Toe")
        self.root.configure(background="#101827")
        self.root.resizable(False, False)

        self.mode = tk.StringVar(value=GameMode.VS_COMPUTER.value)
        self.status = tk.StringVar(value="X goes first")
        self.buttons: list[object] = []
        self.controller = GameController(on_change=self.sync)

        self._build_ui()
        self.controller.reset()

    def _build_ui(self) -> None:
        import tkinter as tk

        title = tk.Label(
            self.root,
            text="TIC-TAC-TOE",
            font=("TkDefaultFont", 24, "bold"),
            fg="#48c9ff",
            bg="#101827",
        )
        title.pack(pady=(16, 8))

        mode_menu = tk.OptionMenu(
            self.root,
            self.mode,
            GameMode.VS_COMPUTER.value,
            GameMode.TWO_PLAYERS.value,
            command=self._change_mode,
        )
        mode_menu.configure(
            bg="#1e2c42",
            fg="#eff7ff",
            activebackground="#48c9ff",
            highlightthickness=0,
        )
        mode_menu.pack(pady=(0, 8))

        status_label = tk.Label(
            self.root,
            textvariable=self.status,
            font=("TkDefaultFont", 12),
            fg="#eff7ff",
            bg="#101827",
        )
        status_label.pack(pady=(0, 8))

        board_frame = tk.Frame(self.root, bg="#101827")
        board_frame.pack()
        for index in range(BOARD_SIZE):
            button = tk.Button(
                board_frame,
                text="",
                font=("TkDefaultFont", 24, "bold"),
                width=4,
                height=2,
                relief="flat",
                bg="#1e2c42",
                fg="#eff7ff",
                activebackground="#2b3e5d",
                command=lambda position=index: self._play(position),
            )
            button.grid(row=index // 3, column=index % 3, padx=4, pady=4)
            self.buttons.append(button)

        new_game = tk.Button(
            self.root,
            text="NEW GAME",
            font=("TkDefaultFont", 12, "bold"),
            bg="#48c9ff",
            fg="#101827",
            activebackground="#7bdcff",
            relief="flat",
            command=self.controller.reset,
        )
        new_game.pack(pady=16, ipadx=12, ipady=6)

    def _change_mode(self, selected: str) -> None:
        mode = GameMode(selected)
        self.controller.set_mode(mode)

    def _play(self, index: int) -> None:
        self.controller.play(index)

    def sync(self) -> None:
        self.status.set(self.controller.status)
        for index, button in enumerate(self.buttons):
            symbol = self.controller.board[index]
            foreground = "#eff7ff"
            if symbol == Symbol.X.value:
                foreground = "#48c9ff"
            elif symbol == Symbol.O.value:
                foreground = "#fba978"
            button.configure(
                text=symbol,
                fg=foreground,
            )


def main() -> None:
    """Create the Tk root and enter the Tk event loop."""

    import tkinter as tk

    root = tk.Tk()
    TicTacToeApp(root)
    root.mainloop()
