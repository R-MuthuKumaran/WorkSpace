"""Tests for computer AI."""

from math import inf

from tic_tac_toe.ai import find_best_move, minimax
from tic_tac_toe.game import winner


def test_immediate_o_win_is_selected() -> None:
    board = ["O", "O", "", "X", "X", "", "", "", ""]

    assert find_best_move(board) == 2


def test_o_blocks_immediate_x_win() -> None:
    board = ["X", "X", "", "", "", "O", "", "", ""]

    assert find_best_move(board) == 2


def test_empty_board_returns_legal_move() -> None:
    board = [""] * 9

    move = find_best_move(board)

    assert move is not None
    assert board[move] == ""


def test_terminal_board_returns_no_move() -> None:
    board = ["X", "X", "X", "", "O", "", "", "O", ""]

    assert find_best_move(board) is None


def test_search_restores_board() -> None:
    board = ["X", "", "O", "", "X", "", "", "", ""]
    original = board.copy()

    minimax(board, True)

    assert board == original


def test_find_best_move_does_not_mutate_board() -> None:
    board = ["X", "", "O", "", "X", "", "", "", ""]
    original = board.copy()

    find_best_move(board)

    assert board == original


def test_terminal_score_and_no_move() -> None:
    board = ["O", "O", "O", "X", "X", "", "", "", ""]

    assert minimax(board, True) == (10, None)


def reference_minimax(board: list[str], computer_turn: bool, depth: int = 0) -> tuple[int, int | None]:
    result = winner(board)
    if result == "O":
        return 10 - depth, None
    if result == "X":
        return depth - 10, None
    if result == "Draw":
        return 0, None

    if computer_turn:
        best_score = -inf
        best_move = None
        for index, position in enumerate(board):
            if position == "":
                board[index] = "O"
                score, _ = reference_minimax(board, False, depth + 1)
                board[index] = ""
                if score > best_score:
                    best_score = score
                    best_move = index
        return int(best_score), best_move

    best_score = inf
    best_move = None
    for index, position in enumerate(board):
        if position == "":
            board[index] = "X"
            score, _ = reference_minimax(board, True, depth + 1)
            board[index] = ""
            if score < best_score:
                best_score = score
                best_move = index
    return int(best_score), best_move


def test_alpha_beta_agrees_with_non_pruned_reference() -> None:
    board = ["X", "", "O", "", "", "", "", "", ""]

    pruned_score, pruned_move = minimax(board.copy(), True)
    reference_score, reference_move = reference_minimax(board.copy(), True)

    assert pruned_score == reference_score
    assert pruned_move == reference_move

