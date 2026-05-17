<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { calculateWinner, isDraw } from "./game";

const emptyBoard = () => Array(9).fill(null);
const defaultScore = () => ({ X: 0, O: 0, draws: 0 });

const board = ref(emptyBoard());
const currentPlayer = ref("X");
const score = ref(defaultScore());
const winningLine = ref([]);

const winner = computed(() => calculateWinner(board.value));
const draw = computed(() => isDraw(board.value));
const gameOver = computed(() => Boolean(winner.value) || draw.value);

const statusText = computed(() => {
  if (winner.value) return `Gana ${winner.value.player}`;
  if (draw.value) return "Empate";
  return `Turno de ${currentPlayer.value}`;
});

function playCell(index) {
  if (board.value[index] || gameOver.value) return;

  board.value[index] = currentPlayer.value;
  currentPlayer.value = currentPlayer.value === "X" ? "O" : "X";
}

function resetRound() {
  board.value = emptyBoard();
  currentPlayer.value = "X";
  winningLine.value = [];
}

function resetScore() {
  score.value = defaultScore();
  resetRound();
}

onMounted(() => {
  const savedScore = localStorage.getItem("ticTacToeScore");

  if (savedScore) {
    score.value = JSON.parse(savedScore);
  }
});

watch(
  score,
  (nextScore) => {
    localStorage.setItem("ticTacToeScore", JSON.stringify(nextScore));
  },
  { deep: true },
);

watch(winner, (nextWinner) => {
  if (!nextWinner) return;

  score.value[nextWinner.player] += 1;
  winningLine.value = nextWinner.line;
});

watch(draw, (nextDraw) => {
  if (nextDraw) {
    score.value.draws += 1;
  }
});
</script>

<template>
  <main class="app-shell">
    <section class="game-panel" aria-labelledby="game-title">
      <div class="title-block">
        <p class="eyebrow">Proyecto DWEC</p>
        <h1 id="game-title">Tres en raya</h1>
      </div>

      <div class="scoreboard" aria-label="Marcador">
        <div>
          <span>Jugador X</span>
          <strong>{{ score.X }}</strong>
        </div>
        <div>
          <span>Empates</span>
          <strong>{{ score.draws }}</strong>
        </div>
        <div>
          <span>Jugador O</span>
          <strong>{{ score.O }}</strong>
        </div>
      </div>

      <p class="status" role="status">{{ statusText }}</p>

      <div class="board" aria-label="Tablero de tres en raya">
        <button
          v-for="(cell, index) in board"
          :key="index"
          class="cell"
          :class="{ winner: winningLine.includes(index) }"
          type="button"
          :disabled="Boolean(cell) || gameOver"
          :aria-label="`Casilla ${index + 1}`"
          @click="playCell(index)"
        >
          {{ cell }}
        </button>
      </div>

      <div class="actions">
        <button type="button" @click="resetRound">Nueva ronda</button>
        <button type="button" class="secondary" @click="resetScore">
          Reiniciar marcador
        </button>
      </div>
    </section>
  </main>
</template>
