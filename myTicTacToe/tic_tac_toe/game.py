"""Game rules and board operations."""

from collections.abc import Sequence
from typing import Literal

from .models import BOARD_SIZE, EMPTY, WINNING_LINES, Symbol


TerminalResult = Literal["X", "O", "Draw"]
GameResult = TerminalResult | None


def empty_board() -> list[str]:
    """Create an empty nine-position board."""

    return [EMPTY] * BOARD_SIZE


def winner(board: Sequence[str]) -> GameResult:
    """Return the winner, Draw, or None for a board."""

    if len(board) != BOARD_SIZE:
        raise ValueError(f"Board must contain exactly {BOARD_SIZE} positions.")

    for first, second, third in WINNING_LINES:
        line = (board[first], board[second], board[third])
        if line[0] in (Symbol.X.value, Symbol.O.value) and line.count(line[0]) == 3:
            return line[0]

    if all(position in (Symbol.X.value, Symbol.O.value) for position in board):
        return "Draw"

    return None


def apply_move(board: list[str], index: int, symbol: str) -> bool:
    """Apply a legal move to a board and report whether it was applied."""

    if len(board) != BOARD_SIZE:
        raise ValueError(f"Board must contain exactly {BOARD_SIZE} positions.")
    if symbol not in (Symbol.X.value, Symbol.O.value):
        return False
    if not isinstance(index, int) or isinstance(index, bool) or not 0 <= index < BOARD_SIZE:
        return False
    if winner(board) is not None or board[index] != EMPTY:
        return False

    board[index] = symbol
    return True


def other_symbol(symbol: str) -> str:
    """Return the opposing player symbol."""

    if symbol == Symbol.X.value:
        return Symbol.O.value
    if symbol == Symbol.O.value:
        return Symbol.X.value
    raise ValueError("Symbol must be X or O.")

