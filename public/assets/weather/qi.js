window.QuietInstrument = (() => {
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (html) => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };

  // A 270 degree dial. value, target and max share one unit.
  function dial(host, { value, target, max, unit, note }) {
    const at = (v, r) => { const a = (-225 + 270 * v / max) * Math.PI / 180; return [200 + r * Math.cos(a), 200 + r * Math.sin(a)]; };
    let ticks = '';
    for (let i = 0; i <= 90; i++) {
      const v = max * i / 90, [x, y] = at(v, 190), [u, w] = at(v, v <= value ? 166 : 176);
      ticks += `<line class="tick ${v <= value ? 'past' : ''}" x1="${x}" y1="${y}" x2="${u}" y2="${w}"/>`;
    }
    const [hx, hy] = at(value, 194), [ix, iy] = at(value, 146), [tx, ty] = at(target, 158);
    host.className = 'qi-dial';
    host.innerHTML = `<svg viewBox="0 0 400 400" aria-hidden="true">${ticks}<line class="hand" x1="${hx}" y1="${hy}" x2="${ix}" y2="${iy}"/><circle class="target" cx="${tx}" cy="${ty}" r="5"/></svg>
      <div class="centre"><div class="value"><span></span><small></small></div><p class="qi-caption"></p></div>`;
    host.querySelector('span').textContent = value.toLocaleString('en-US');
    host.querySelector('small').textContent = unit;
    host.querySelector('p').textContent = note;
  }

  // The button reports what it started. Press again to stop.
  function live(button, { rest, running, onChange }) {
    const set = (on) => { button.setAttribute('aria-pressed', on); button.innerHTML = on ? '<span class="dot"></span><span></span>' : '<span></span>'; button.lastChild.textContent = on ? running : rest; };
    set(button.getAttribute('aria-pressed') === 'true');
    button.onclick = () => { const on = button.getAttribute('aria-pressed') !== 'true'; set(on); onChange?.(on); };
  }

  function toggle(button, onChange) {
    button.onclick = () => { const on = button.getAttribute('aria-checked') !== 'true'; button.setAttribute('aria-checked', on); onChange?.(on); };
  }

  function segments(host, onPick) {
    const all = [...host.querySelectorAll('button')];
    all.forEach((b, i) => b.onclick = () => { all.forEach((o) => o.setAttribute('aria-pressed', o === b)); onPick?.(i); });
  }

  function level(host, { value, label, onChange }) {
    host.className = 'qi-level';
    host.innerHTML = `<div class="fill"></div><input type="range" min="0" max="100">`;
    const input = host.querySelector('input'), set = () => { host.style.setProperty('--v', input.value); onChange?.(+input.value); };
    input.setAttribute('aria-label', label); input.value = value; input.oninput = set; set();
  }

  // values: numbers; now: index of the current one. Everything after it is a forecast.
  function bars(host, { values, now, max = Math.max(...values), label }) {
    host.className = 'qi-bars'; host.setAttribute('role', 'img'); host.setAttribute('aria-label', label);
    if (host.children.length !== values.length) host.replaceChildren(...values.map(() => document.createElement('i')));
    [...host.children].forEach((b, i) => { b.className = i < now ? '' : i === now ? 'now' : 'next'; b.style.height = Math.max(2, 86 * values[i] / max) + '%'; });
  }

  // Approve: ring, count drops, row leaves, list closes up, undo stays.
  function queue(host, { items, onCount }) {
    let left = items.length;
    const list = el('<ul class="qi-queue"></ul>'), foot = el('<div class="qi-undo qi-caption" role="status"></div>');
    const idle = () => { foot.textContent = left ? 'Oldest first.' : 'Nothing is waiting on you.'; };
    items.forEach((it) => {
      const li = el('<li><div><p></p><p class="qi-caption"></p><div class="acts"><button class="qi-button primary small"></button><button class="qi-button small">Not yet</button></div></div></li>');
      const [title, note] = li.querySelectorAll('p'), [yes, no] = li.querySelectorAll('button');
      title.textContent = it.title; note.textContent = it.note; yes.textContent = it.action;
      const leave = (word) => {
        if (li.classList.contains('done') || li.classList.contains('gone')) return;
        if (word !== 'Put off') li.classList.add('done');
        onCount?.(--left);
        const timer = setTimeout(() => li.classList.add('gone'), still() || word === 'Put off' ? 0 : 420);
        foot.innerHTML = '<span></span><button>Undo</button>';
        foot.firstChild.textContent = `${word}: ${it.title}.`;
        foot.lastChild.onclick = () => { clearTimeout(timer); li.classList.remove('done', 'gone'); onCount?.(++left); idle(); yes.focus(); };
      };
      yes.onclick = () => leave(it.done); no.onclick = () => leave('Put off');
      list.append(li);
    });
    host.replaceChildren(list, foot); idle(); onCount?.(left);
  }
  return { dial, live, toggle, segments, level, bars, queue };
})();
