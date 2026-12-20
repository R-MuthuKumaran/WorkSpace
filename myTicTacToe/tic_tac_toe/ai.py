"""Computer opponent search."""

from collections.abc import MutableSequence
from math import inf

from .game import winner
from .models import BOARD_SIZE, EMPTY, Symbol


def minimax(
    board: MutableSequence[str],
    computer_turn: bool,
    depth: int = 0,
    alpha: float = -inf,
    beta: float = inf,
) -> tuple[float, int | None]:
    """Return the depth-aware score and preferred move for a board."""

    if len(board) != BOARD_SIZE:
        raise ValueError(f"Board must contain exactly {BOARD_SIZE} positions.")

    result = winner(board)
    if result == Symbol.O.value:
        return 10 - depth, None
    if result == Symbol.X.value:
        return depth - 10, None
    if result == "Draw":
        return 0, None

    if computer_turn:
        best_score = -inf
        best_move: int | None = None
        for index in range(BOARD_SIZE):
            if board[index] == EMPTY:
                board[index] = Symbol.O.value
                score, _ = minimax(board, False, depth + 1, alpha, beta)
                board[index] = EMPTY
                if score > best_score:
                    best_score = score
                    best_move = index
                alpha = max(alpha, best_score)
                if alpha >= beta:
                    break
        return best_score, best_move

    best_score = inf
    best_move = None
    for index in range(BOARD_SIZE):
        if board[index] == EMPTY:
            board[index] = Symbol.X.value
            score, _ = minimax(board, True, depth + 1, alpha, beta)
            board[index] = EMPTY
            if score < best_score:
                best_score = score
                best_move = index
            beta = min(beta, best_score)
            if alpha >= beta:
                break
    return best_score, best_move


def find_best_move(board: MutableSequence[str], computer_turn: bool = True) -> int | None:
    """Return the AI-selected legal move, or None for a terminal/full board."""

    if len(board) != BOARD_SIZE:
        raise ValueError(f"Board must contain exactly {BOARD_SIZE} positions.")
    if winner(board) is not None:
        return None

    _, move = minimax(board, computer_turn)
    if move is None or not 0 <= move < BOARD_SIZE or board[move] != EMPTY:
        return None
    return move

