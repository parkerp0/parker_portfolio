// Board snapshots captured from printBoard during an ncurses run of 9cf2c59.
// Each string contains six rows of seven cells, starting at the top left.
const frames = [
  '000000000000000000000000000000000000000000',
  '000000000000000000000000000000000000002000',
  '000000000000000000000000000000010000002000',
  '000000000000000000000000000000010000002200',
  '000000000000000000000000000000010001002200',
  '000000000000000000000000000000010001202200',
  '000000000000000000000000000000011001202200',
  '000000000000000000000000000000011001202220',
  '000000000000000000000000010000011001202220',
  '000000000000000000000000010000011001222220',
];

const board = document.querySelector('#replay-board');
const slider = document.querySelector('#replay-move');
const status = document.querySelector('#replay-status');
const previous = document.querySelector('#replay-previous');
const next = document.querySelector('#replay-next');
const cells = [...frames[0]].map(() => board.appendChild(document.createElement('span')));
const names = ['empty', 'red', 'blue'];

function showFrame(move) {
  const frame = frames[move];
  const prior = frames[move - 1] ?? frame;
  const changed = [...frame].findIndex((piece, index) => piece !== prior[index]);

  cells.forEach((cell, index) => {
    cell.dataset.piece = frame[index];
    cell.classList.toggle('latest', index === changed);
  });

  board.setAttribute('aria-label', 'Board, top row first. ' +
    frame.match(/.{7}/g).map(row => [...row].map(piece => names[piece]).join(', ')).join('. '));
  slider.value = move;
  slider.setAttribute('aria-valuetext', `Move ${move} of ${frames.length - 1}`);
  previous.disabled = move === 0;
  next.disabled = move === frames.length - 1;
  status.textContent = changed === -1 ? 'Starting board' :
    `Move ${move} of ${frames.length - 1} · ${names[frame[changed]]} disc in column ${changed % 7 + 1}`;
}

slider.max = frames.length - 1;
slider.addEventListener('input', () => showFrame(Number(slider.value)));
previous.addEventListener('click', () => showFrame(Number(slider.value) - 1));
next.addEventListener('click', () => showFrame(Number(slider.value) + 1));
showFrame(0);
