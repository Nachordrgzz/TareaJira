import { describe, expect, it } from "vitest";
import { calculateWinner, isDraw } from "./game";

describe("game rules", () => {
  it("detecta una linea ganadora", () => {
    const result = calculateWinner([
      "X",
      "X",
      "X",
      null,
      "O",
      null,
      "O",
      null,
      null,
    ]);

    expect(result).toEqual({
      player: "X",
      line: [0, 1, 2],
    });
  });

  it("detecta empate si el tablero esta lleno sin ganador", () => {
    const board = ["X", "O", "X", "X", "O", "O", "O", "X", "X"];

    expect(isDraw(board)).toBe(true);
  });

  it("no marca empate si aun quedan casillas", () => {
    const board = ["X", "O", "X", null, "O", null, null, "X", null];

    expect(isDraw(board)).toBe(false);
  });
});
