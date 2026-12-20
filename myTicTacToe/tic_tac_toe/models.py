"""Typed data structures, enums, and constants for the application."""

from enum import Enum


class Symbol(str, Enum):
    """A symbol that may occupy a board position."""

    X = "X"
    O = "O"


class GameMode(str, Enum):
    """The available game modes."""

    VS_COMPUTER = "VS COMPUTER"
    TWO_PLAYERS = "2 PLAYERS"


EMPTY = ""
BOARD_SIZE = 9

WINNING_LINES = (
    (0, 1, 2),
    (3, 4, 5),
    (6, 7, 8),
    (0, 3, 6),
    (1, 4, 7),
    (2, 5, 8),
    (0, 4, 8),
    (2, 4, 6),
)

