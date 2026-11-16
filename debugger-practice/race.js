let racerXs = [10, 0, 0];
let moves = [3, 2, 1];

for (let round = 1; round <= 3; round++) {
  for (let i = 0; i < racerXs.length; i++) {

    // Move the racer
    racerXs[i] += moves[i];

    // Slow down the racer that went past 12
    if (racerXs[i] > 12) {
      moves[i] -= 1;
    }

  }
}

console.log("Positions:", racerXs);
console.log("Moves:", moves);