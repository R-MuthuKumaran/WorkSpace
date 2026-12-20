"""Application/controller tests."""

from tic_tac_toe.app import GameController
from tic_tac_toe.models import GameMode


def test_initial_controller_state() -> None:
    controller = GameController()

    assert controller.mode == GameMode.VS_COMPUTER
    assert controller.board == [""] * 9
    assert controller.turn == "X"
    assert controller.status == "X goes first"
    assert not controller.finished


def test_two_players_alternates_turns() -> None:
    controller = GameController(GameMode.TWO_PLAYERS)

    assert controller.play(4)
    assert controller.board[4] == "X"
    assert controller.turn == "O"
    assert controller.status == "O's turn"

    assert controller.play(0)
    assert controller.board[0] == "O"
    assert controller.turn == "X"
    assert controller.status == "X's turn"


def test_occupied_square_does_not_change_state() -> None:
    controller = GameController(GameMode.TWO_PLAYERS)
    controller.play(4)
    board = controller.board.copy()
    turn = controller.turn

    assert not controller.play(4)
    assert controller.board == board
    assert controller.turn == turn


def test_two_players_win_finishes_game() -> None:
    controller = GameController(GameMode.TWO_PLAYERS)
    for index in (0, 3, 1, 4, 2):
        assert controller.play(index)

    assert controller.finished
    assert controller.status == "X wins!"


def test_moves_after_terminal_state_are_ignored() -> None:
    controller = GameController(GameMode.TWO_PLAYERS)
    for index in (0, 3, 1, 4, 2):
        controller.play(index)
    board = controller.board.copy()

    assert not controller.play(8)
    assert controller.board == board


def test_two_players_draw_finishes_game() -> None:
    controller = GameController(GameMode.TWO_PLAYERS)
    for index in (0, 1, 2, 4, 3, 5, 7, 6, 8):
        assert controller.play(index)

    assert controller.finished
    assert controller.status == "It's a draw!"


def test_computer_mode_makes_one_response() -> None:
    controller = GameController(GameMode.VS_COMPUTER)

    assert controller.play(4)

    assert controller.board[4] == "X"
    assert sum(position == "O" for position in controller.board) == 1
    assert controller.status == "X's turn"


def test_computer_response_does_not_overwrite_human_move() -> None:
    controller = GameController(GameMode.VS_COMPUTER)
    controller.play(4)

    assert controller.board[4] == "X"
    assert all(controller.board[index] != "X" for index in range(9) if index != 4)


def test_terminal_human_move_prevents_computer_response() -> None:
    controller = GameController(GameMode.VS_COMPUTER)
    controller.board = ["X", "X", "", "O", "O", "", "", "", ""]

    assert controller.play(2)

    assert controller.finished
    assert controller.status == "X wins!"
    assert sum(position == "O" for position in controller.board) == 2


def test_reset_preserves_mode() -> None:
    controller = GameController(GameMode.TWO_PLAYERS)
    controller.play(0)

    controller.reset()

    assert controller.mode == GameMode.TWO_PLAYERS
    assert controller.board == [""] * 9
    assert controller.turn == "X"
    assert controller.status == "X goes first"
    assert not controller.finished


def test_mode_change_resets_game() -> None:
    controller = GameController(GameMode.TWO_PLAYERS)
    controller.play(0)

    controller.set_mode(GameMode.VS_COMPUTER)

    assert controller.mode == GameMode.VS_COMPUTER
    assert controller.board == [""] * 9
    assert controller.status == "X goes first"


def test_invalid_controller_index_is_ignored() -> None:
    controller = GameController(GameMode.TWO_PLAYERS)

    assert not controller.play(-1)
    assert not controller.play(9)
    assert not controller.play(True)
    assert controller.board == [""] * 9
