const playButton = document.getElementById("playButton");
const backButton = document.getElementById("backButton");
const startButton = document.getElementById("startButton");
const blueNameInput = document.getElementById("p1name");
const pinkNameInput = document.getElementById("p2name");
const startPage = document.getElementById("startPage");
const gamePage = document.getElementById("gamePage");
const namePage = document.getElementById("namePage");
const dotGrid = document.getElementById("dots");
const tileGrid = document.getElementById("tiles");
const vertiLineGrid = document.getElementById("verticalLines");
const horiLineGrid = document.getElementById("horizontalLines");
const vertiBarGrid = document.getElementById("verticalBars");
const horiBarGrid = document.getElementById("horizontalBars");
const blueScoreText = document.getElementById("scoreBlue");
const pinkScoreText = document.getElementById("scorePink");
const bluePlayerName = document.getElementById("namePlayer1");
const pinkPlayerName = document.getElementById("namePlayer2");
const blueBox = document.getElementById("left");
const pinkBox = document.getElementById("right");
const message = document.getElementById("gameMessage");

function switchPage(from, to) {
  from.classList.remove("currPage");
  to.classList.add("currPage");
}

playButton.addEventListener("click", () => switchPage(startPage, namePage));

startButton.addEventListener("click", () => {
  const blueName = blueNameInput.value.trim();
  const pinkName = pinkNameInput.value.trim();

  if (blueName != "")
    bluePlayerName.innerText = blueName;
  else
    bluePlayerName.innerText = "Player 1";
  if (pinkName != "")
    pinkPlayerName.innerText = pinkName;
  else
    pinkPlayerName.innerText = "Player 2";

  blueNameInput.value = "";
  pinkNameInput.value = "";

  switchPage(namePage, gamePage)
});

backButton.addEventListener("click", () => {
  switchPage(gamePage, startPage);
  reset_game();
});

const BLUE = 1;
const PINK = 2;

let curr_turn = BLUE;
let blue_score = 0;
let pink_score = 0;
let running = true;
let winner = -1;

let tileData = [...Array(4)].map(() => Array(4).fill(0));
let vertiLineData = [...Array(4)].map(() => Array(5).fill(0));
let horiLineData = [...Array(5)].map(() => Array(4).fill(0));

const reset_game = () => {
  curr_turn = BLUE;
  blue_score = 0;
  pink_score = 0;
  running = true;
  winner = -1;

  tileData = [...Array(4)].map(() => Array(4).fill(0));
  vertiLineData = [...Array(4)].map(() => Array(5).fill(0));
  horiLineData = [...Array(5)].map(() => Array(4).fill(0));

  //scores
  blueScoreText.innerHTML = "0";
  pinkScoreText.innerHTML = "0";

  //message
  message.innerHTML = "VS";
  message.classList.remove("message", "pinkMessage", "blueMessage");

  //Turn outline
  pinkBox.classList.remove("pinkTurn");
  blueBox.classList.add("blueTurn");

  //tiles
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const tile = document.getElementById(`tile-${row}-${col}`);
      tile.classList.remove("blueTile", "pinkTile");
    }
  }

  //vertical lines
  for (let col = 0; col < 5; col++) {
    for (let row = 0; row < 4; row++) {
      const line = document.getElementById(`vline-${row}-${col}`);
      line.classList.remove("blueLine", "pinkLine");
    }
  }

  //horizontal lines
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 4; col++) {
      const line = document.getElementById(`hline-${row}-${col}`);
      line.classList.remove("blueLine", "pinkLine");
    }
  }
}

const change_turn = () => {
  if (curr_turn == BLUE) {
    curr_turn = PINK;
    blueBox.classList.remove("blueTurn");
    pinkBox.classList.add("pinkTurn");
  }

  else {
    curr_turn = BLUE;
    pinkBox.classList.remove("pinkTurn");
    blueBox.classList.add("blueTurn");
  }
}

const update_scores = () => {
  let pinkCount = 0, blueCount = 0;

  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 4; j++) {
      if (tileData[i][j] == PINK)
        pinkCount++;
      else if (tileData[i][j] == BLUE)
        blueCount++;
    }
  }
  
  pink_score = pinkCount;
  blue_score = blueCount;

  blueScoreText.innerHTML = `${blue_score}`;
  pinkScoreText.innerHTML = `${pink_score}`;
}

const check_for_gameover = () => {
  if (blue_score + pink_score == 16) {
    blueBox.classList.remove("blueTurn");
    pinkBox.classList.remove("pinkTurn");

    if (blue_score > pink_score) {
      message.innerHTML = `${bluePlayerName.innerText} wins!`;
      message.classList.add("message", "blueMessage");
    }

    else if (pink_score > blue_score) {
      message.innerHTML = `${pinkPlayerName.innerText} wins!`;
      message.classList.add("message", "pinkMessage");
    }

    else {
      message.innerHTML = `DRAW!!`;
      message.classList.add("message", "drawMessage");
    }
  }
}

const check_for_box = (dir, r, c) => {
  let box = false;

  if (dir == 'H') {
    if ((r == 0) && (horiLineData[r + 1][c] != 0 && vertiLineData[r][c] != 0 && vertiLineData[r][c + 1] != 0)) {
      box = true;
      const tile = document.getElementById(`tile-${r}-${c}`);
      tile.classList.add(`${curr_turn == PINK ? "blueTile" : "pinkTile"}`);
      tileData[r][c] = curr_turn == PINK ? BLUE : PINK;
    }

    else if ((r == 4) && (horiLineData[r - 1][c] != 0 && vertiLineData[r - 1][c] != 0 && vertiLineData[r - 1][c + 1] != 0)) {
      box = true;
      const tile = document.getElementById(`tile-${r - 1}-${c}`);
      tile.classList.add(`${curr_turn == PINK ? "blueTile" : "pinkTile"}`);
      tileData[r - 1][c] = curr_turn == PINK ? BLUE : PINK;
    }

    else {
      if (horiLineData[r + 1][c] != 0 && vertiLineData[r][c] != 0 && vertiLineData[r][c + 1] != 0) {
        box = true;
        const tile = document.getElementById(`tile-${r}-${c}`);
        tile.classList.add(`${curr_turn == PINK ? "blueTile" : "pinkTile"}`);
        tileData[r][c] = curr_turn == PINK ? BLUE : PINK;
      }

      if (horiLineData[r - 1][c] != 0 && vertiLineData[r - 1][c] != 0 && vertiLineData[r - 1][c + 1] != 0) {
        box = true;
        const tile = document.getElementById(`tile-${r - 1}-${c}`);
        tile.classList.add(`${curr_turn == PINK ? "blueTile" : "pinkTile"}`);
        tileData[r - 1][c] = curr_turn == PINK ? BLUE : PINK;
      }
    }
  }

  else {
    if ((c == 0) && (vertiLineData[r][c + 1] != 0 && horiLineData[r][c] != 0 && horiLineData[r + 1][c] != 0)) {
      box = true;
      const tile = document.getElementById(`tile-${r}-${c}`);
      tile.classList.add(`${curr_turn == PINK ? "blueTile" : "pinkTile"}`);
      tileData[r][c] = curr_turn == PINK ? BLUE : PINK;
    }

    else if ((c == 4) && (vertiLineData[r][c - 1] != 0 && horiLineData[r][c - 1] != 0 && horiLineData[r + 1][c - 1] != 0)) {
      box = true;
      const tile = document.getElementById(`tile-${r}-${c - 1}`);
      tile.classList.add(`${curr_turn == PINK ? "blueTile" : "pinkTile"}`);
      tileData[r][c - 1] = curr_turn == PINK ? BLUE : PINK;
    }

    else {
      if (vertiLineData[r][c + 1] != 0 && horiLineData[r][c] != 0 && horiLineData[r + 1][c] != 0) {
        box = true;
        const tile = document.getElementById(`tile-${r}-${c}`);
        tile.classList.add(`${curr_turn == PINK ? "blueTile" : "pinkTile"}`);
        tileData[r][c] = curr_turn == PINK ? BLUE : PINK;
      }

      if (vertiLineData[r][c - 1] != 0 && horiLineData[r][c - 1] != 0 && horiLineData[r + 1][c - 1] != 0) {
        box = true;
        const tile = document.getElementById(`tile-${r}-${c - 1}`);
        tile.classList.add(`${curr_turn == PINK ? "blueTile" : "pinkTile"}`);
        tileData[r][c - 1] = curr_turn == PINK ? BLUE : PINK;
      }
    }
  }

  if (box == true) {
    change_turn();
    update_scores();
    check_for_gameover();
  }
};

resetButton.addEventListener("click", () => reset_game());

//tiles
for (let row = 0; row < 4; row++) {
  for (let col = 0; col < 4; col++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    tile.id = `tile-${row}-${col}`;
    tileGrid.appendChild(tile);
  }
}

//vertical lines
for (let col = 0; col < 5; col++) {
  const c = document.createElement("div");
  c.className = "verticalCol";

  for (let row = 0; row < 4; row++) {
    const line = document.createElement("div");
    line.className = "vertiLine";
    line.id = `vline-${row}-${col}`;
    c.appendChild(line);
  }

  vertiLineGrid.appendChild(c);
}

//horizontal lines
for (let row = 0; row < 5; row++) {
  const r = document.createElement("div");
  r.className = "horizontalRow";

  for (let col = 0; col < 4; col++) {
    const line = document.createElement("div");
    line.className = "horiLine";
    line.id = `hline-${row}-${col}`;
    r.appendChild(line);
  }
  
  horiLineGrid.appendChild(r);
}

//dots
for (let i = 0; i < 25; i++) {
  const dot = document.createElement("div");
  dot.className = "dot";
  dotGrid.appendChild(dot);
}

//vertical bars
for (let col = 0; col < 5; col++) {
  const c = document.createElement("div");
  c.className = "verticalCol";

  for (let row = 0; row < 4; row++) {
    const bar = document.createElement("button");
    bar.className = "vertiBar bar";
    c.appendChild(bar);

    const line = document.getElementById(`vline-${row}-${col}`);

    bar.addEventListener("click", () => {
      if (vertiLineData[row][col] != 0)
        return;
      
      line.classList.remove("pinkLineHover", "blueLineHover");
      line.classList.add(`${curr_turn == PINK ? "pinkLine" : "blueLine"}`);
      vertiLineData[row][col] = curr_turn;
      change_turn();
      check_for_box('V', row, col);
    });

    bar.addEventListener("mouseenter", () => {
      if (vertiLineData[row][col] != 0)
        return;
      line.classList.add(`${curr_turn == PINK ? "pinkLineHover" : "blueLineHover"}`);
    });

    bar.addEventListener("mouseleave", () => {
      if (vertiLineData[row][col] != 0)
        return;
      line.classList.remove("pinkLineHover", "blueLineHover");
    });
  }

  vertiBarGrid.appendChild(c);
}

//horizontal bars
for (let row = 0; row < 5; row++) {
  const r = document.createElement("div");
  r.className = "horizontalRow";

  for (let col = 0; col < 4; col++) {
    const bar = document.createElement("button");
    bar.className = "horiBar bar";
    r.appendChild(bar);

    const line = document.getElementById(`hline-${row}-${col}`);

    bar.addEventListener("click", () => {
      if (horiLineData[row][col] != 0)
        return;
      
      line.classList.remove("pinkLineHover", "blueLineHover");
      line.classList.add(`${curr_turn == PINK ? "pinkLine" : "blueLine"}`);
      horiLineData[row][col] = curr_turn;
      change_turn();
      check_for_box('H', row, col);
    });

    bar.addEventListener("mouseenter", () => {
      if (horiLineData[row][col] != 0)
        return;
      line.classList.add(`${curr_turn == PINK ? "pinkLineHover" : "blueLineHover"}`);
    });

    bar.addEventListener("mouseleave", () => {
      if (horiLineData[row][col] != 0)
        return;
      line.classList.remove("pinkLineHover", "blueLineHover");
    });
  }

  horiBarGrid.appendChild(r);
}