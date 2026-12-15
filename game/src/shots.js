// Deterministic screenshot states, reached with ?shot=cover|alpine|observatory|clear.
// The cover is a mid-game frame: markers on found differences, several still
// hiding, the remaining counter and clock on show.
export function applyShot(state, name) {
  const now = performance.now() / 1000;
  state.frozen = true;
  if (name === 'title') {
    state.mode = 'title';
    state.timeLeft = state.level.time;
  } else if (name === 'cover') {
    state.levelIndex = 1; state.level = state.levels[1];
    state.mode = 'play';
    state.found = new Set([0, 3, 5]);
    state.foundAt = { 0: now - 2, 3: now - 2, 5: now - 2 };
    state.timeLeft = 74; state.score = 1450; state.combo = 3; state.hints = 2;
    state.toast = 'Found — the cat left its crate';
    state.toastUntil = now + 60;
  } else if (name === 'alpine') {
    state.levelIndex = 2; state.level = state.levels[2];
    state.mode = 'play';
    state.found = new Set([1, 3]);
    state.foundAt = { 1: now - 2, 3: now - 2 };
    state.timeLeft = 58; state.score = 2380; state.combo = 2; state.hints = 2;
    state.hintIndex = 6; state.hintUntil = now + 60;
    state.toast = 'Hint — look inside the dashed ring';
    state.toastUntil = now + 60;
  } else if (name === 'observatory') {
    state.levelIndex = 3; state.level = state.levels[3];
    state.mode = 'play';
    state.found = new Set([1, 4, 7]);
    state.foundAt = { 1: now - 2, 4: now - 2, 7: now - 2 };
    state.timeLeft = 47; state.score = 3640; state.combo = 3; state.hints = 1;
    state.toast = 'Found — the fountain jet sank';
    state.toastUntil = now + 60;
  } else if (name === 'clear') {
    state.levelIndex = 3; state.level = state.levels[3];
    state.mode = 'win';
    state.found = new Set(state.level.diffs.keys());
    state.timeLeft = 23; state.score = 9840;
    state.lastBonus = 230; state.lastStars = 3;
    state.levelMisses = 2; state.levelHints = 1;
  }
}
