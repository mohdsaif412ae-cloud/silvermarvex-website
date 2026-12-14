// Layer coordinates and paths are relative to the original 1536 x 1024 images.
(() => {
  const L = {"hvac": {"w": 1536, "h": 1024, "layers": {"chassis": [89, 57, 1367, 895], "base": [91, 611, 1359, 337], "coil": [90, 175, 410, 680], "frame": [493, 153, 956, 701], "doorL": [577, 254, 406, 558], "doorR": [1053, 210, 212, 484], "panR": [1261, 187, 160, 457], "top": [92, 61, 1357, 244], "fanL": [306, 95, 481, 143], "fanR": [766, 57, 453, 137]}}, "pump": {"w": 1536, "h": 1024, "layers": {"motor": [89, 136, 606, 519], "guard": [584, 286, 357, 389], "casing": [828, 97, 575, 711], "base": [67, 566, 1404, 404]}}, "elec": {"w": 1536, "h": 1024, "layers": {"main": [674, 40, 167, 259], "busbar": [570, 292, 391, 43], "row1": [592, 332, 337, 103], "row2": [592, 448, 337, 111], "row3": [592, 568, 337, 109], "ctrl": [592, 686, 337, 165], "earth": [624, 856, 251, 85], "box": [476, 14, 575, 988]}}};
  const SM = {
"part0": [
32,
37,
216,
461
],
"part1": [
172,
93,
184,
384
],
"part2": [
311,
170,
149,
285
],
"part3": [
435,
198,
126,
232
],
"part4": [
781,
147,
131,
130
],
"part5": [
908,
171,
128,
133
],
"part6": [
1133,
65,
377,
380
],
"part7": [
539,
246,
114,
209
],
"part8": [
640,
294,
97,
174
],
"part9": [
771,
309,
132,
130
],
"part10": [
928,
308,
130,
135
],
"part11": [
51,
545,
156,
131
],
"part12": [
223,
539,
155,
132
],
"part13": [
442,
558,
133,
114
],
"part14": [
603,
558,
132,
114
],
"part15": [
743,
452,
407,
441
],
"part16": [
1232,
459,
187,
271
],
"part17": [
44,
693,
159,
137
],
"part18": [
218,
686,
158,
137
],
"part19": [
402,
750,
137,
141
],
"part20": [
556,
750,
139,
142
],
"part21": [
1103,
745,
361,
234
]
};


  // helpers to build part lists from the cut layers
  const lay = (scene, key, from, rot, win, label, extra = {}) => {
    const [x, y, w, h] = L[scene].layers[key];
    return { src: `assets/${scene}-${key}.webp`, x, y, w, h, from, rot, win, label, ...extra };
  };
  // a loose fastener that flies to (tx,ty) in image px, sized s px wide, spinning in
  const fast = (n, tx, ty, s, from, win, spin = 4) => {
    const [, , w, h] = SM['part' + n];
    const k = s / w;
    return { src: `assets/part${n}.webp`, x: tx - w * k / 2, y: ty - h * k / 2, w: w * k, h: h * k, from, rot: 0, spin, win, fadeAt: true };
  };

  const scenes = {
    hvac: {
      view: [40, 10, 1460, 990], final: 'assets/hvac-final.webp', finalAt: .95,
      parts: [
        lay('hvac', 'chassis', [0, 300], -3, [0, .24], 'Chassis, compressors & copper'),
        lay('hvac', 'base', [-60, 380], -4, [.06, .26], 'Galvanised base rails'),
        lay('hvac', 'coil', [-640, 40], -12, [.24, .44], 'Condenser coil'),
        lay('hvac', 'frame', [160, 420], 5, [.36, .54], 'Front frame'),
        lay('hvac', 'doorL', [-200, 560], -14, [.46, .64], 'Compressor access door'),
        lay('hvac', 'doorR', [420, 520], 12, [.5, .67], 'Service door'),
        lay('hvac', 'panR', [640, 300], 16, [.53, .7], 'Side panel'),
        lay('hvac', 'top', [0, -480], -5, [.6, .78], 'Top cover'),
        lay('hvac', 'fanL', [-300, -600], -18, [.68, .86], 'Condenser fan & guard'),
        lay('hvac', 'fanR', [340, -640], 16, [.72, .88], 'Condenser fan & guard'),
        ...[[468, 300], [510, 330], [510, 535], [990, 410], [990, 665], [1415, 375], [1412, 595], [103, 198], [1240, 640], [578, 812]].map((p, i) =>
          fast([4, 5, 9, 10][i % 4], p[0], p[1], 34, [Math.cos(i * 2.1) * 520, -300 - (i % 3) * 120], [.84 + (i % 5) * .012, .95 + (i % 5) * .008], 6)),
      ],
    },
    pumps: {
      view: [40, 70, 1460, 930], final: 'assets/pump-final.webp', finalAt: .95,
      parts: [
        lay('pump', 'base', [0, 320], 3, [0, .22], 'Fabricated baseplate'),
        fast(6, 1290, 500, 190, [-760, -380], [.18, .4], 1.5),
        fast(15, 960, 450, 300, [-520, 420], [.22, .42], .3),
        lay('pump', 'motor', [-700, -160], -8, [.34, .56], 'TEFC electric motor'),
        lay('pump', 'guard', [0, -560], 10, [.5, .66], 'Coupling guard'),
        lay('pump', 'casing', [660, -220], 12, [.56, .76], 'Volute casing'),
        ...[[230, 545], [450, 580], [610, 625], [770, 645], [965, 705], [1095, 742], [1140, 748], [1345, 680]].map((p, i) =>
          fast([0, 1, 2, 3, 7, 8][i % 6], p[0], p[1], 26, [Math.sin(i * 1.7) * 480, -360 - (i % 3) * 90], [.8 + (i % 4) * .02, .93 + (i % 4) * .01], 3)),
        ...[[236, 556], [612, 634], [968, 714], [1348, 690]].map((p, i) => fast([11, 12, 13, 14][i], p[0], p[1], 30, [Math.cos(i * 2.5) * 420, 380], [.78 + i * .02, .92 + i * .01], 2)),
      ],
      labels: { 1: 'Bronze impeller', 2: 'Stainless shaft' },
    },
    electrical: {
      view: [430, 0, 680, 1024], final: 'assets/elec-final.webp', finalAt: .95,
      parts: [
        lay('elec', 'box', [0, 260], 0, [0, .2], 'Steel enclosure & mounting plate'),
        lay('elec', 'main', [-560, -240], -10, [.18, .38], 'Main MCCB'),
        lay('elec', 'busbar', [600, -40], 6, [.28, .44], 'Copper busbar'),
        lay('elec', 'row1', [-640, 30], -7, [.38, .54], 'MCB row'),
        lay('elec', 'row2', [660, 60], 7, [.44, .6], 'MCB row'),
        lay('elec', 'row3', [-640, 90], -6, [.5, .66], 'MCB row'),
        lay('elec', 'ctrl', [600, 180], 8, [.58, .76], 'Contactors & energy meter'),
        lay('elec', 'earth', [0, 380], 0, [.68, .84], 'Earth bar'),
        ...[[600, 935], [655, 935], [710, 940], [770, 940], [828, 938], [884, 935], [940, 932]].map((p, i) =>
          fast(16, p[0], p[1], 36, [(i - 3) * 160, 420], [.82 + i * .015, .94 + i * .006], .5)),
        ...[[548, 46], [1022, 46], [548, 916], [1022, 916]].map((p, i) => fast([4, 5, 9, 10][i], p[0], p[1], 26, [i % 2 ? 420 : -420, i < 2 ? -260 : 260], [.86 + i * .02, .96 + i * .008], 6)),
      ],
    },
  };

  const canvas = document.querySelector('#equipment canvas');
  const ctx = canvas.getContext('2d');
  const range = document.querySelector('#assembly');
  const buttons = [...document.querySelectorAll('#equipment .seg button')];
  const images = new Map();
  let current = 'hvac';
  let visible = false;
  let frame;
  function refresh() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  function photo(src) {
    if (!images.has(src)) {
      const image = new Image();
      image.onload = refresh;
      image.src = src;
      images.set(src, image);
    }
    return images.get(src);
  }
  function draw() {
    frame = null;
    const cfg = scenes[current];
    const a = range.valueAsNumber / 100;
    const [x, y, w, h] = cfg.view;
    const { width, height } = canvas;
    const scale = Math.min(width / w, height / h) * (.60 + .36 * a);
    ctx.resetTransform();
    ctx.clearRect(0, 0, width, height);
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-x - w/2, -y - h/2);
    const final = photo(cfg.final);
    if (a === 1) {
      if (final.naturalWidth) ctx.drawImage(final, 0, 0, 1536, 1024);
      return;
    }
    for (const part of cfg.parts) {
      const image = photo(part.src);
      if (!image.naturalWidth) continue;
      const [start, end] = part.win;
      const progress = Math.min(1, Math.max(0, (a - start) / (end - start)));
      const free = 1 - progress * progress * (3 - 2 * progress);
      ctx.save();
      if (part.fadeAt) ctx.globalAlpha = Math.min(1, free / .15);
      ctx.translate(part.x + part.w / 2 + part.from[0] * free * .57,
                    part.y + part.h / 2 + part.from[1] * free * .50);
      ctx.rotate((part.rot / 180 + 2 * (part.spin || 0)) * Math.PI * free);
      ctx.drawImage(image, -part.w / 2, -part.h / 2, part.w, part.h);
      ctx.restore();
    }
    if (a > cfg.finalAt && final.naturalWidth) {
      ctx.globalAlpha = (a - cfg.finalAt) / (1 - cfg.finalAt);
      ctx.drawImage(final, 0, 0, 1536, 1024);
      ctx.globalAlpha = 1;
    }
  }
  // Animate only on request. Wait for the current set of layers before playing.
  const demo = document.getElementById('demo');
  let playing = false;
  let run = 0;
  function stop() {
    run++;
    playing = false;
    demo.textContent = 'Play assembly';
  }
  demo.onclick = async () => {
    if (playing) return stop();
    playing = true;
    const token = ++run;
    const scene = scenes[current];
    demo.textContent = 'Loading parts…';
    await Promise.allSettled(scene.parts.map(part => photo(part.src).decode()));
    if (token !== run) return;
    demo.textContent = 'Stop assembly';
    const start = performance.now();
    function animate(time) {
      if (token !== run) return;
      range.value = Math.min(100, (time - start) / 45);
      refresh();
      if (range.valueAsNumber < 100) requestAnimationFrame(animate);
      else stop();
    }
    requestAnimationFrame(animate);
  };
  function select(id) {
    stop();
    current = id;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', button.id === id);
      document.querySelector('[data-for="' + button.id + '"]').hidden = button.id !== id;
    }
    refresh();
  }
  function fromHash() {
    const id = location.hash.slice(1);
    if (buttons.some(button => button.id === id)) select(id);
  }
  for (const button of buttons) button.onclick = () => select(button.id);
  range.oninput = () => { stop(); refresh(); };
  window.addEventListener('hashchange', fromHash);
  fromHash();
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (!visible && playing) stop();
    refresh();
  }, {rootMargin: '350px'}).observe(canvas);
})();
