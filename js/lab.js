/*
 * Laboratory interactions.
 * All charts are generated from a seeded pseudo-random walk and are clearly
 * labelled as simulated; nothing here connects to a live data source.
 */
(() => {
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const mulberry32 = seed => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const dayMs = 86400000;
  const endDate = Date.UTC(2026, 11, 19);

  function buildSeries(seed, days) {
    const rand = mulberry32(seed);
    const points = [];
    let value = 100;
    let momentum = 0;
    for (let i = 0; i < days; i += 1) {
      momentum = momentum * 0.86 + (rand() - 0.5) * 1.9;
      value = Math.max(12, value + momentum + 0.16);
      points.push({ date: new Date(endDate - (days - 1 - i) * dayMs), value });
    }
    return points;
  }

  const fmtDate = d => d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });

  const svgNS = 'http://www.w3.org/2000/svg';
  const el = (name, attrs = {}) => {
    const node = document.createElementNS(svgNS, name);
    Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, v));
    return node;
  };

  function drawChart(box, points) {
    const width = 900;
    const height = 250;
    const pad = { top: 16, right: 10, bottom: 26, left: 54 };
    const values = points.map(p => p.value);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const x = i => pad.left + (i / (points.length - 1)) * (width - pad.left - pad.right);
    const y = v => pad.top + (1 - (v - min) / span) * (height - pad.top - pad.bottom);

    const svg = el('svg', {
      viewBox: `0 0 ${width} ${height}`,
      role: 'img',
      tabindex: '0',
      'aria-label': `Simulated series across ${points.length} sessions. Use left and right arrow keys to inspect values.`
    });

    const uid = `g${Math.random().toString(36).slice(2, 8)}`;
    const defs = el('defs');
    const gradient = el('linearGradient', { id: uid, x1: '0', x2: '0', y1: '0', y2: '1' });
    gradient.append(el('stop', { offset: '0', 'stop-color': '#c5f467', 'stop-opacity': '.18' }));
    gradient.append(el('stop', { offset: '1', 'stop-color': '#c5f467', 'stop-opacity': '0' }));
    defs.append(gradient);
    svg.append(defs);

    [0.25, 0.5, 0.75].forEach(f => {
      svg.append(el('line', {
        x1: pad.left, x2: width - pad.right,
        y1: pad.top + f * (height - pad.top - pad.bottom),
        y2: pad.top + f * (height - pad.top - pad.bottom),
        stroke: 'rgba(235,242,232,.08)', 'stroke-width': '1'
      }));
    });

    const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ');
    svg.append(el('path', {
      d: `${line} L${x(points.length - 1)} ${height - pad.bottom} L${x(0)} ${height - pad.bottom} Z`,
      fill: `url(#${uid})`
    }));
    svg.append(el('path', { d: line, fill: 'none', stroke: '#c5f467', 'stroke-width': '2', 'stroke-linejoin': 'round' }));

    const crosshair = el('line', {
      y1: pad.top, y2: height - pad.bottom, stroke: 'rgba(197,244,103,.55)',
      'stroke-width': '1', 'stroke-dasharray': '3 3', opacity: '0'
    });
    const marker = el('circle', { r: '4', fill: '#c5f467', opacity: '0' });
    svg.append(crosshair, marker);

    const axis = el('text', {
      x: pad.left, y: height - 6, fill: 'rgba(235,242,232,.42)',
      'font-size': '9', 'font-family': 'DM Mono, monospace', 'letter-spacing': '1'
    });
    axis.textContent = `${fmtDate(points[0].date)} — ${fmtDate(points[points.length - 1].date)}`;
    svg.append(axis);

    const axisFont = { fill: 'rgba(235,242,232,.45)', 'font-size': '9', 'font-family': 'DM Mono, monospace', 'letter-spacing': '.5' };
    const topLabel = el('text', { x: 0, y: y(max) + 4, ...axisFont });
    topLabel.textContent = max.toFixed(1);
    const bottomLabel = el('text', { x: 0, y: y(min) - 2, ...axisFont });
    bottomLabel.textContent = min.toFixed(1);
    svg.append(topLabel, bottomLabel);

    const readout = box.closest('.chart-wrap')?.querySelector('[data-readout]');
    let index = -1;

    function show(i) {
      index = Math.max(0, Math.min(points.length - 1, i));
      const point = points[index];
      const first = points[0].value;
      const change = ((point.value - first) / first) * 100;
      crosshair.setAttribute('x1', x(index).toFixed(1));
      crosshair.setAttribute('x2', x(index).toFixed(1));
      crosshair.setAttribute('opacity', '1');
      marker.setAttribute('cx', x(index).toFixed(1));
      marker.setAttribute('cy', y(point.value).toFixed(1));
      marker.setAttribute('opacity', '1');
      if (readout) {
        readout.innerHTML = `<span>${fmtDate(point.date).toUpperCase()}</span>` +
          `<span>INDEX <b>${point.value.toFixed(1)}</b></span>` +
          `<span>FROM START <b>${change >= 0 ? '+' : ''}${change.toFixed(1)}%</b></span>`;
      }
    }

    function clear() {
      crosshair.setAttribute('opacity', '0');
      marker.setAttribute('opacity', '0');
      if (readout) readout.innerHTML = '<span>HOVER OR USE ARROW KEYS TO INSPECT</span>';
    }

    svg.addEventListener('pointermove', event => {
      const rect = svg.getBoundingClientRect();
      const ratio = (event.clientX - rect.left) / rect.width;
      show(Math.round(ratio * (points.length - 1)));
    });
    svg.addEventListener('pointerleave', clear);
    svg.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') { show(index + 1); event.preventDefault(); }
      if (event.key === 'ArrowLeft') { show(index < 0 ? points.length - 1 : index - 1); event.preventDefault(); }
      if (event.key === 'Home') { show(0); event.preventDefault(); }
      if (event.key === 'End') { show(points.length - 1); event.preventDefault(); }
    });
    svg.addEventListener('blur', clear);

    box.replaceChildren(svg);
    clear();
  }

  document.querySelectorAll('[data-chart]').forEach(box => {
    const seed = Number(box.dataset.seed || 7);
    const ranges = { '1M': 22, '3M': 66, '6M': 132, '1Y': 252 };
    const controls = (box.closest('.demo') || box.parentElement).querySelectorAll('[data-range]');
    const render = label => {
      const days = ranges[label] || 132;
      drawChart(box, buildSeries(seed, days));
      controls.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.range === label)));
    };
    controls.forEach(control => control.addEventListener('click', () => render(control.dataset.range)));
    render(box.dataset.range || '6M');
  });

  const stepper = document.querySelector('[data-stepper]');
  if (stepper) {
    const steps = [...stepper.querySelectorAll('[data-step]')];
    const detail = document.getElementById(stepper.dataset.stepper);
    const select = step => {
      const index = steps.indexOf(step);
      steps.forEach(s => s.setAttribute('aria-current', String(s === step)));
      if (detail) {
        detail.innerHTML = `<h3>${step.dataset.title}</h3><p>${step.dataset.body}</p>`;
      }
      if (index >= 0) steps[index].focus({ preventScroll: true });
    };
    steps.forEach(step => step.addEventListener('click', () => select(step)));
    steps.forEach(step => step.addEventListener('keydown', event => {
      const index = steps.indexOf(step);
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        select(steps[(index + 1) % steps.length]); event.preventDefault();
      }
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        select(steps[(index - 1 + steps.length) % steps.length]); event.preventDefault();
      }
    }));
  }

  const map = document.querySelector('[data-map]');
  if (map) {
    const nodes = [...map.querySelectorAll('[data-node]')];
    const detail = document.getElementById(map.dataset.map);
    nodes.forEach(node => node.addEventListener('click', () => {
      nodes.forEach(n => n.setAttribute('aria-pressed', String(n === node)));
      if (detail) detail.innerHTML = `<h3>${node.dataset.title}</h3><p>${node.dataset.body}</p>`;
    }));
  }

  // Hero orbit nodes drift very slightly so the composition feels alive.
  if (!reduceMotion) {
    document.querySelectorAll('[data-drift]').forEach((node, i) => {
      node.animate(
        [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(6px,-8px,0)' }, { transform: 'translate3d(0,0,0)' }],
        { duration: 9000 + i * 2600, iterations: Infinity, easing: 'ease-in-out' }
      );
    });
  }
})();
