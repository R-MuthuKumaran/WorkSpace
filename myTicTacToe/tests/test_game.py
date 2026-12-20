"""Tests for game rules."""

import pytest

from tic_tac_toe.game import apply_move, empty_board, other_symbol, winner


@pytest.mark.parametrize(
    ("line", "symbol"),
    [
        ((0, 1, 2), "X"),
        ((3, 4, 5), "X"),
        ((6, 7, 8), "X"),
        ((0, 3, 6), "X"),
        ((1, 4, 7), "X"),
        ((2, 5, 8), "X"),
        ((0, 4, 8), "X"),
        ((2, 4, 6), "X"),
        ((0, 1, 2), "O"),
        ((3, 4, 5), "O"),
        ((6, 7, 8), "O"),
        ((0, 3, 6), "O"),
        ((1, 4, 7), "O"),
        ((2, 5, 8), "O"),
        ((0, 4, 8), "O"),
        ((2, 4, 6), "O"),
    ],
)
def test_winner_detects_supported_lines(line: tuple[int, int, int], symbol: str) -> None:
    board = empty_board()
    for index in line:
        board[index] = symbol

    assert winner(board) == symbol


def test_empty_board_is_not_terminal() -> None:
    assert winner(empty_board()) is None


def test_mixed_and_incomplete_lines_are_not_wins() -> None:
    board = ["X", "O", "X", "", "X", "", "", "", ""]

    assert winner(board) is None


def test_full_board_without_line_is_draw() -> None:
    board = ["X", "O", "X", "X", "O", "O", "O", "X", "X"]

    assert winner(board) == "Draw"


def test_full_board_with_line_is_win_not_draw() -> None:
    board = ["X", "X", "X", "O", "O", "X", "O", "X", "O"]

    assert winner(board) == "X"


def test_win_with_empty_positions_is_still_win() -> None:
    board = ["X", "X", "X", "", "O", "", "", "O", ""]

    assert winner(board) == "X"


def test_apply_move_places_symbol_in_empty_square() -> None:
    board = empty_board()

    assert apply_move(board, 4, "X")
    assert board[4] == "X"


@pytest.mark.parametrize("index", [-1, 9, True])
def test_apply_move_rejects_invalid_index(index: int) -> None:
    board = empty_board()

    assert not apply_move(board, index, "X")
    assert board == empty_board()


def test_apply_move_rejects_occupied_square() -> None:
    board = ["X", "", "", "", "", "", "", "", ""]

    assert not apply_move(board, 0, "O")
    assert board[0] == "X"


def test_apply_move_rejects_invalid_symbol() -> None:
    board = empty_board()

    assert not apply_move(board, 0, "A")
    assert board == empty_board()


def test_apply_move_rejects_move_after_terminal_result() -> None:
    board = ["X", "X", "X", "", "O", "", "", "O", ""]

    assert not apply_move(board, 3, "O")
    assert board[3] == ""


def test_other_symbol() -> None:
    assert other_symbol("X") == "O"
    assert other_symbol("O") == "X"


def test_other_symbol_rejects_invalid_symbol() -> None:
    with pytest.raises(ValueError):
        other_symbol("A")

