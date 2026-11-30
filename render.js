// РИСУЕТ.
// Функции, которые переносят данные на страницу. Сами ничего не решают.

function renderQueue() {
  document.getElementById('now').textContent = playing || '—';
  const list = document.getElementById('q-list');
  list.innerHTML = '';
  queue.forEach((person, index) => {
    const li = document.createElement('li');
    const pos = document.createElement('span');
    pos.className = 'pos';
    pos.textContent = (index + 1) + '.';
    const nm = document.createElement('span');
    nm.className = 'nm';
    nm.textContent = person.name;
    const wait = document.createElement('span');
    wait.className = 'wait';
    wait.textContent = 'ждёт ' + waitedMinutes(person.since) + ' мин';
    const off = document.createElement('button');
    off.className = 'ghost';
    off.textContent = 'Ушёл';
    off.dataset.key = key(person.name);
    li.append(pos, nm, wait, off);
    list.appendChild(li);
  });
}

function renderMatch() {
  const s = score();
  const w = winner();
  const serve = server();
  const nameA = document.getElementById('name-a').value || 'Игрок 1';
  const nameB = document.getElementById('name-b').value || 'Игрок 2';
  document.getElementById('score-a').textContent = s.a;
  document.getElementById('score-b').textContent = s.b;
  document.getElementById('label-a').textContent = nameA + (!w && serve === 'a' ? ' • подача' : '');
  document.getElementById('label-b').textContent = nameB + (!w && serve === 'b' ? ' • подача' : '');
  document.getElementById('card-a').classList.toggle('serving', !w && serve === 'a');
  document.getElementById('card-b').classList.toggle('serving', !w && serve === 'b');
  document.querySelectorAll('[data-player]').forEach((b) => { b.disabled = w !== null; });
  document.getElementById('status').textContent = w ? 'Победил ' + (w === 'a' ? nameA : nameB) : '';
}

function renderWinners() {
  const list = document.getElementById('winners-list');
  list.innerHTML = '';
  const sorted = winners.slice().sort((x, y) => y.wins - x.wins);
  sorted.forEach((w) => {
    const li = document.createElement('li');
    const nm = document.createElement('span');
    nm.className = 'nm';
    nm.textContent = w.name;
    const wins = document.createElement('span');
    wins.className = 'wait';
    wins.textContent = '— ' + w.wins;
    li.append(nm, wins);
    list.appendChild(li);
  });
  const empty = document.getElementById('winners-empty');
  if (empty) empty.style.display = winners.length ? 'none' : '';
}

function say(text) {
  document.getElementById('q-msg').textContent = text;
}