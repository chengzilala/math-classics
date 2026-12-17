// 数据与概率（data）章节的原页交互小部件（原生 DOM 重写，支持鼠标与触屏）
// 对应原页脚本：
//   numbers/images/mean-user.js → mean-practice
//   data/images/median.js → median-drag
//   numbers/images/mode.js（gcf-tool.js 框架）→ mode-input
//   data/images/rel-freq-user.js → relative-frequency
type Box = HTMLElement;

function dEl<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  style = '',
  text = '',
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (style) node.style.cssText = style;
  if (text) node.textContent = text;
  return node;
}

function dBtn(text: string, onClick: () => void): HTMLButtonElement {
  const b = dEl(
    'button',
    'font:14px Arial,sans-serif;padding:5px 12px;margin:2px;border:1px solid #9ab;border-radius:6px;background:#f4f8ff;cursor:pointer;',
    text,
  );
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

const D_SUCCESS = 'font:bold 34px Arial,sans-serif;text-align:center;color:#d4a017;min-height:40px;';
const D_TITLE = 'font:bold 22px Arial,sans-serif;text-align:left;color:darkblue;';

/* ---------------- 平均数练习（原页 mean-user.js） ---------------- */
function buildMeanPractice(box: Box): void {
  const games: [string, string, string, string, string, number, number, string][] = [
    ['Average age of a basketball team', 'Player', 'is', 'year', 's old', 18, 32, 'basket-photo1.gif'],
    ['Average weight of a group of chimpanzees', 'Chimp', 'weighs', 'kg', '', 40, 70, 'yinyan-chimp.gif'],
    ['Average time for rats to finish a maze', 'Rat', 'took', 'second', 's', 30, 60, 'fatty-rat.gif'],
    ['Average temperature', 'Day', 'is', 'degree', 's', -30, 30, 'thermometer1.gif'],
  ];
  let gameNo = 0;
  const wrap = dEl(
    'div',
    'position:relative;width:100%;max-width:480px;min-height:400px;margin:0 auto;border-radius:10px;background:#ddeeff;padding:10px;box-sizing:border-box;',
  );
  box.appendChild(wrap);

  const title = dEl('div', D_TITLE);
  wrap.appendChild(title);
  const pic = dEl('div', 'position:absolute;right:8px;top:6px;');
  wrap.appendChild(pic);
  const qArea = dEl('div', 'margin:20px 0 0 0;text-align:center;');
  wrap.appendChild(qArea);
  const ansArea = dEl('div', 'color:blue;text-align:center;min-height:40px;');
  wrap.appendChild(ansArea);
  const success = dEl('div', D_SUCCESS);
  wrap.appendChild(success);
  let vals: number[] = [];
  let inputs: HTMLInputElement[] = [];

  const renderAnswer = (): void => {
    let sum = 0;
    const parts: string[] = [];
    inputs.forEach((inp) => {
      const v = Number(inp.value) || 0;
      sum += v;
      parts.push(String(v));
    });
    const n = vals.length;
    const allOk = inputs.every((inp, i) => Number(inp.value) === vals[i]);
    const mean = Math.floor((sum / n) * 100) / 100;
    ansArea.innerHTML = `= ${parts.join(' + ')} / ${n}${allOk ? ` = <b>${mean}</b>` : ''}`;
    success.textContent = allOk ? 'Well Done !' : '';
  };

  const start = (): void => {
    gameNo = ++gameNo % games.length;
    const g = games[gameNo];
    title.textContent = g[0];
    pic.innerHTML = `<img src="/images/numbers/${g[7]}" alt="" style="height:150px;">`;
    const itemCount = 3 + Math.floor(Math.random() * 2);
    vals = [];
    qArea.innerHTML = '';
    const ul = dEl('ul', 'margin:20px 0 30px 0;text-align:left;font:16px Arial,sans-serif;line-height:28px;');
    for (let i = 0; i < itemCount; i++) {
      const val = g[5] + Math.floor(Math.random() * (g[6] - g[5]));
      vals.push(val);
      ul.appendChild(dEl('li', '', `${g[1]} ${i + 1} ${g[2]} ${val} ${g[3]}${g[4]}`));
    }
    qArea.appendChild(ul);
    const row = dEl('div', 'font:18px Arial,sans-serif;');
    const frac = dEl('div', 'display:inline-block;width:80px;font:22px Arial,sans-serif;vertical-align:top;');
    frac.appendChild(dEl('div', '', 'Sum'));
    frac.appendChild(dEl('div', 'border-top:2px solid black;', 'Count'));
    row.appendChild(frac);
    row.appendChild(dEl('div', 'display:inline-block;font:26px Arial,sans-serif;vertical-align:top;margin:12px 5px 0 5px;', ' = '));
    const sums = dEl('div', `display:inline-block;width:${itemCount * 60}px;vertical-align:top;font:20px Arial,sans-serif;`);
    const top = dEl('div', '');
    inputs = [];
    for (let i = 0; i < itemCount; i++) {
      if (i > 0) top.appendChild(dEl('span', '', ' + '));
      const inp = dEl(
        'input',
        'color:#0000ff;background:#eeffee;text-align:center;font:20px Arial,sans-serif;width:35px;border-radius:10px;border:1px solid #9ab;',
      );
      inp.type = 'text';
      inp.addEventListener('input', renderAnswer);
      inp.addEventListener('keyup', renderAnswer);
      inputs.push(inp);
      top.appendChild(inp);
    }
    sums.appendChild(top);
    sums.appendChild(dEl('div', 'border-top:2px solid black;text-align:center;', String(itemCount)));
    row.appendChild(sums);
    qArea.appendChild(row);
    renderAnswer();
  };

  const another = dBtn('Another', start);
  another.style.cssText += 'position:absolute;right:8px;bottom:8px;';
  wrap.appendChild(another);
  start();
}

/* ---------------- 中位数拖动（原页 median.js） ---------------- */
function buildMedianDrag(box: Box): void {
  const hints = [
    '把数字排好序（左右拖动它们），找出中位数，输入你的答案。',
    '记住：中位数是排好序的数列正中间的那个数。',
    '如果正中间有两个数怎么办？算出这两个数的平均数就是中位数。',
  ];
  let hintN = 0;
  let gameN = 0;
  let min = 1;
  let max = 99;
  let nums: number[] = [];
  let dragIdx = -1;
  let dragStartX = 0;

  const wrap = dEl(
    'div',
    'position:relative;width:100%;max-width:420px;margin:0 auto;border:2px solid #ddeeff;border-radius:10px;text-align:center;padding:8px 0;box-sizing:border-box;font-family:Arial,sans-serif;',
  );
  box.appendChild(wrap);
  const row = dEl('div', 'display:flex;justify-content:center;flex-wrap:wrap;gap:4px;min-height:44px;padding:6px 4px;touch-action:none;');
  wrap.appendChild(row);
  const hint = dEl('div', 'font:14px Arial,sans-serif;margin:6px 8px 10px;color:#555;', hints[0]);
  wrap.appendChild(hint);
  const ans = dEl('input', 'width:100px;text-align:center;padding-left:5px;font-size:24px;border-radius:10px;border:1px solid #9ab;');
  ans.type = 'text';
  ans.placeholder = '?';
  wrap.appendChild(ans);
  wrap.appendChild(dBtn('Check', check));
  wrap.appendChild(dBtn('Try Another!', newGame));
  wrap.appendChild(dBtn('Help', () => {
    hintN = (hintN + 1) % hints.length;
    hint.textContent = hints[hintN];
  }));
  const results = dEl('div', 'font:bold 16px Arial,sans-serif;height:30px;margin-top:5px;');
  wrap.appendChild(results);

  const draw = (): void => {
    row.innerHTML = '';
    nums.forEach((v, i) => {
      const tile = dEl(
        'div',
        'width:36px;height:36px;line-height:36px;text-align:center;border:1px solid #88a;border-radius:8px;background:#eef4ff;font:18px Arial,sans-serif;cursor:grab;user-select:none;touch-action:none;',
        String(v),
      );
      tile.addEventListener('pointerdown', (ev) => {
        dragIdx = i;
        dragStartX = ev.clientX;
        tile.setPointerCapture(ev.pointerId);
        tile.style.cursor = 'grabbing';
        tile.style.background = '#ffe9a8';
        tile.style.zIndex = '2';
      });
      tile.addEventListener('pointermove', (ev) => {
        if (dragIdx !== i) return;
        tile.style.transform = `translateX(${ev.clientX - dragStartX}px)`;
      });
      tile.addEventListener('pointerup', (ev) => {
        if (dragIdx !== i) return;
        const tiles = Array.from(row.children) as HTMLElement[];
        let target = i;
        let best = Infinity;
        tiles.forEach((t, k) => {
          if (k === i) return;
          const r = t.getBoundingClientRect();
          const d = Math.abs(ev.clientX - (r.left + r.width / 2));
          if (d < best) {
            best = d;
            target = k;
          }
        });
        if (target !== i) {
          const [item] = nums.splice(i, 1);
          nums.splice(target, 0, item);
        }
        dragIdx = -1;
        draw();
      });
      tile.addEventListener('pointercancel', () => {
        dragIdx = -1;
        draw();
      });
      row.appendChild(tile);
    });
  };

  const check = (): void => {
    const sorted = [...nums].sort((a, b) => a - b);
    const half = Math.floor(sorted.length / 2);
    const median = sorted.length % 2 ? sorted[half] : (sorted[half - 1] + sorted[half]) / 2;
    if (ans.value.trim() !== '' && Number(ans.value) === median) {
      results.textContent = `Yes! Median = ${median}`;
      results.style.color = '#1a7f37';
    } else {
      results.textContent = 'Oops... try again.';
      results.style.color = '#c62828';
    }
  };

  const newGame = (): void => {
    gameN++;
    const len = gameN < 3 ? 2 + gameN : 4 + Math.round(Math.random() * 4);
    nums = [];
    for (let n = 0; n < len; n++) nums.push(Math.round(Math.random() * (max - min) + min));
    max += 2;
    min -= 5;
    hintN = 0;
    hint.textContent = hints[0];
    results.textContent = '';
    ans.value = '';
    draw();
  };

  newGame();
}

/* ---------------- 众数输入框（原页 mode.js） ---------------- */
function buildModeInput(box: Box): void {
  const wrap = dEl('div', 'max-width:400px;margin:0 auto;font:16px Arial,sans-serif;');
  box.appendChild(wrap);
  const ta = dEl(
    'textarea',
    'width:300px;max-width:100%;height:60px;font:16px Arial,sans-serif;padding:6px;border:1px solid #9ab;border-radius:6px;',
  );
  ta.value = '1, 3, 3, 3, 4, 4, 6, 6, 6, 9';
  wrap.appendChild(ta);
  const out = dEl('div', 'padding:8px;margin:12px;font:18px Arial,sans-serif;color:#0b4f9c;min-height:28px;');
  wrap.appendChild(out);

  const go = (): void => {
    const vals: number[] = [];
    ta.value.split(/,/g).forEach((raw) => {
      const v = parseFloat(raw);
      if (!Number.isNaN(v)) vals.push(v);
    });
    if (vals.length < 1) {
      out.textContent = '';
      return;
    }
    const buckets = new Map<number, number>();
    let top = 1;
    vals.forEach((v) => {
      const n = (buckets.get(v) || 0) + 1;
      buckets.set(v, n);
      if (n > top) top = n;
    });
    const modes = [...buckets.entries()].filter(([, n]) => n === top).map(([v]) => v).sort((a, b) => a - b);
    if (modes.length === buckets.size) {
      out.textContent = '没有哪个值特别突出';
      return;
    }
    if (modes.length === 1) out.textContent = `众数 = ${modes[0]}（出现 ${top} 次）`;
    else out.textContent = `众数 = ${modes.join('、')}（各出现 ${top} 次）`;
  };
  ta.addEventListener('input', go);
  ta.addEventListener('change', go);
  go();
}

export function initDataWidget(box: Box, kind: string): boolean {
  if (kind === 'mean-practice') {
    buildMeanPractice(box);
    return true;
  }
  if (kind === 'median-drag') {
    buildMedianDrag(box);
    return true;
  }
  if (kind === 'mode-input') {
    buildModeInput(box);
    return true;
  }
  if (kind === 'relative-frequency') {
    buildRelativeFrequency(box);
    return true;
  }
  return false;
}

/* ---------------- 相对频率练习（原页 rel-freq-user.js） ---------------- */
function buildRelativeFrequency(box: Box): void {
  const games = [
    { title: 'What kind of music do you like?', opts: ['Pop', 'Dance', 'Hip-hop / rap', 'Acoustic'], pre: 'is liked by', post: 'people', min: 10, max: 32, img: 'music-notes.svg' },
    { title: 'Number of sunny days', opts: ['March', 'April', 'May', 'June'], pre: 'has', post: 'sunny days', min: 3, max: 28, img: 'thermometer1.gif' },
    { title: 'Rats in a maze', opts: ['Maze A', 'Maze B', 'Maze C', 'Maze D'], pre: 'was run', post: 'times', min: 3, max: 30, img: 'fatty-rat.gif' },
  ];
  let gameN = -1;

  const wrap = dEl(
    'div',
    'position:relative;width:100%;max-width:480px;min-height:500px;margin:0 auto;border-radius:10px;background:#f4f9ff;border:1px solid #ddeeff;padding:10px;box-sizing:border-box;font-family:Arial,sans-serif;',
  );
  box.appendChild(wrap);
  const title = dEl('div', 'font:bold 20px Arial,sans-serif;text-align:left;color:darkblue;padding-right:80px;max-width:330px;');
  wrap.appendChild(title);
  const pic = dEl('div', 'position:absolute;right:8px;top:6px;');
  wrap.appendChild(pic);
  const qArea = dEl('div', 'margin:20px 0 0 0;');
  wrap.appendChild(qArea);
  const success = dEl('div', D_SUCCESS);
  wrap.appendChild(success);
  const notes = dEl('div', 'font-size:11px;color:#666;margin:14px 0 26px;', '*注意：总和应该是 1，但四舍五入可能让它有点偏差');
  wrap.appendChild(notes);
  const another = dBtn('Another', () => start());
  another.style.cssText += 'position:absolute;right:8px;bottom:6px;';
  wrap.appendChild(another);

  let vals: number[] = [];
  let inputs: HTMLInputElement[] = [];
  let yesImgs: HTMLImageElement[] = [];
  let relOut: HTMLElement[] = [];
  let totOut: HTMLElement;
  let relTotOut: HTMLElement;

  const go = (): void => {
    let tot = 0;
    let fail = 0;
    const userVals: number[] = [];
    inputs.forEach((inp, i) => {
      const v = Math.trunc(Number(inp.value) || 0);
      userVals.push(v);
      tot += v;
      const ok = v === vals[i];
      if (!ok) fail++;
      yesImgs[i].style.opacity = ok ? '1' : '0';
    });
    totOut.textContent = String(tot);
    let rTot = 0;
    const rs: number[] = [];
    userVals.forEach((v, i) => {
      const rel = tot > 0 ? v / tot : 0;
      const r = Math.round(rel * 1000) / 1000;
      relOut[i].textContent = String(r);
      rs.push(r);
      rTot += r;
    });
    if (tot > 0) {
      rTot = Math.round(rTot * 1000) / 1000;
      relTotOut.textContent = Math.abs(1 - rTot) > 0.0005 ? `${rTot}*` : String(rTot);
    } else {
      relTotOut.textContent = '0';
    }
    success.textContent = fail === 0 && inputs.every((inp) => inp.value !== '') ? 'Well Done !' : '';
  };

  const start = (): void => {
    gameN = (gameN + 1) % games.length;
    const g = games[gameN];
    title.textContent = g.title;
    pic.innerHTML = `<img src="/images/data/${g.img}" alt="" style="height:150px;">`;
    qArea.innerHTML = '';
    vals = [];
    inputs = [];
    yesImgs = [];
    relOut = [];

    const ul = dEl('ul', 'margin:20px 0 24px 0;padding-left:22px;text-align:left;font:16px Arial,sans-serif;line-height:28px;');
    g.opts.forEach((opt, i) => {
      const val = g.min + Math.floor(Math.random() * (g.max - g.min));
      vals.push(val);
      ul.appendChild(dEl('li', '', `${opt} ${g.pre} ${val} ${g.post}`));
    });
    qArea.appendChild(ul);

    const table = dEl('div', 'font-size:15px;');
    const head = dEl('div', 'display:flex;align-items:center;color:mediumblue;font-weight:bold;padding:2px 0;');
    head.appendChild(dEl('div', 'width:29%;min-width:70px;text-align:left;padding-left:4px;', '项目'));
    head.appendChild(dEl('div', 'width:23%;text-align:center;', '频数'));
    head.appendChild(dEl('div', 'width:7%;', ''));
    head.appendChild(dEl('div', 'width:38%;text-align:center;line-height:1.1;', '相对频率'));
    table.appendChild(head);

    g.opts.forEach((opt) => {
      const row = dEl('div', 'display:flex;align-items:center;padding:2px 0;');
      const name = opt.charAt(0).toUpperCase() + opt.slice(1);
      row.appendChild(dEl('div', 'width:29%;min-width:70px;text-align:left;padding-left:4px;', name));
      const cell = dEl('div', 'width:23%;text-align:center;');
      const inp = dEl('input', 'width:52px;text-align:center;font:16px Arial,sans-serif;padding:3px;border:1px solid #9ab;border-radius:6px;background:#eeffee;color:#0000ff;');
      inp.type = 'text';
      inp.addEventListener('input', go);
      inp.addEventListener('keyup', go);
      inputs.push(inp);
      cell.appendChild(inp);
      row.appendChild(cell);
      const mark = dEl('div', 'width:7%;text-align:center;');
      const img = new Image();
      img.src = '/images/style/yes.svg';
      img.alt = '';
      img.style.cssText = 'height:22px;vertical-align:middle;opacity:0;transition:opacity .15s;';
      yesImgs.push(img);
      mark.appendChild(img);
      row.appendChild(mark);
      const rel = dEl('div', 'width:38%;text-align:center;font-weight:bold;', '?');
      relOut.push(rel);
      row.appendChild(rel);
      table.appendChild(row);
    });

    const totRow = dEl('div', 'display:flex;align-items:center;color:mediumblue;font-weight:bold;padding:4px 0;');
    totRow.appendChild(dEl('div', 'width:29%;min-width:70px;text-align:left;padding-left:4px;', 'TOTAL'));
    totOut = dEl('div', 'width:23%;text-align:center;color:#0000ff;font-size:18px;');
    totRow.appendChild(totOut);
    totRow.appendChild(dEl('div', 'width:7%;', ''));
    relTotOut = dEl('div', 'width:38%;text-align:center;font-size:18px;', '0');
    totRow.appendChild(relTotOut);
    table.appendChild(totRow);
    qArea.appendChild(table);
    go();
  };

  start();
}
