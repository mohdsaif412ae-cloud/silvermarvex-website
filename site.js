(() => {
  const q = id => document.getElementById(id);
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const menu = q('menu');
  const nav = q('nav');
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
  }
  menu.addEventListener('click', () => {
    menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) closeMenu();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('focusin', e => {
    if (!nav.contains(e.target) && !menu.contains(e.target)) closeMenu();
  });

  const links = [...nav.querySelectorAll('a')];
  const quick = document.querySelector('.quick');
  function reflectScroll() {
    const mark = Math.max(innerHeight * .35, document.querySelector('header').offsetHeight + 1);
    const current = links.findLast(link => document.querySelector(link.hash).getBoundingClientRect().top <= mark);
    const nearContact = q('contact').getBoundingClientRect().top < innerHeight - 60;
    for (const link of links) {
      if (link === current) {
        if (!link.hasAttribute('aria-current')) link.setAttribute('aria-current', 'location');
      } else link.removeAttribute('aria-current');
    }
    quick.hidden = nearContact || q('hero').getBoundingClientRect().bottom > 110;
  }
  window.addEventListener('scroll', reflectScroll, { passive: true });
  window.addEventListener('resize', reflectScroll);
  reflectScroll();

  const list = q('catalog');
  const expand = q('expand');
  function updateControls() {
    const end = list.scrollWidth - list.clientWidth;
    q('prev').disabled = list.scrollLeft < 2;
    q('next').disabled = list.scrollLeft >= end - 2;
  }
  function move(direction) {
    const step = list.children[1].offsetLeft - list.children[0].offsetLeft;
    list.scrollBy({left: direction * step * Math.max(1, Math.round(list.clientWidth / step)), behavior: motion.matches ? 'instant' : 'smooth'});
  }
  q('prev').onclick = () => move(-1);
  q('next').onclick = () => move(1);
  expand.onclick = () => {
    const all = list.classList.toggle('all');
    expand.setAttribute('aria-expanded', all);
    expand.textContent = all ? 'Show fewer services' : 'View all services';
    if (!all) q('services').scrollIntoView();
    else if (matchMedia('(max-width:560px)').matches) list.scrollIntoView();
    updateControls();
  };
  list.addEventListener('scroll', updateControls);
  new ResizeObserver(updateControls).observe(list);
  updateControls();

  // Keep the markers, location details and the quote link in sync.
  const markers = [...document.querySelectorAll('.model button')];
  let selected = 0;
  function showLocation(index) {
    selected = (index + markers.length) % markers.length;
    markers.forEach((marker, i) => {
      marker.setAttribute('aria-pressed', i === selected);
      q(marker.getAttribute('aria-controls')).hidden = i !== selected;
    });
    q('tour-count').textContent = [selected + 1, markers.length]
      .map(number => String(number).padStart(2, '0')).join(' / ');
  }
  markers.forEach((marker, i) => marker.onclick = () => showLocation(i));
  document.querySelectorAll('.tour-controls button').forEach((button, i) => {
    button.onclick = () => showLocation(selected + (i ? 1 : -1));
  });

  const comparison = document.querySelector('.comparison');
  const reveal = comparison.querySelector('input');
  function updateSplit() {
    comparison.querySelector('.before').hidden = reveal.value < 24;
    comparison.querySelector('.after').hidden = reveal.value > 76;
    comparison.style.setProperty('--split', reveal.value + '%');
    reveal.setAttribute('aria-valuetext', reveal.value + '% before, ' + (100 - reveal.value) + '% after');
  }
  reveal.oninput = updateSplit;
  updateSplit();
  const examples = document.querySelectorAll('#examples button');
  const captions = document.querySelectorAll('figcaption p');
  const pairs = comparison.querySelectorAll('.pair');
  examples.forEach((button, index) => {
    button.onclick = () => {
      examples.forEach((item, i) => {
        item.setAttribute('aria-pressed', i === index);
        captions[i].hidden = pairs[i].hidden = i !== index;
      });
      document.querySelector('figcaption a').dataset.request = index ? 'Electromechanical equipment' : 'Interior fit-out';
      reveal.value = 42;
      updateSplit();
    };
  });
  for (const link of document.querySelectorAll('[data-request]')) {
    link.onclick = () => {
      q('qService').value = link.dataset.request;
      updateQuote();
    };
  }

  const WA = 'https://wa.me/971501199301';
  const enc = encodeURIComponent;
  const dialog = document.querySelector('dialog');
  for (const card of list.children) {
    const button = card.querySelector('button');
    button.onclick = () => {
      dialog.querySelector('img').src = card.querySelector('img').src;
      q('detail-title').textContent = button.textContent.trim();
      dialog.querySelector('p').textContent = card.querySelector('p').textContent;
      dialog.querySelector('a').onclick = () => {
        q('qService').value = button.dataset.service;
        updateQuote();
        dialog.close();
      };
      dialog.showModal();
    };
  }
  q('maintenance').onclick = () => {
    q('qService').value = document.querySelector('#equipment .seg button[aria-pressed="true"]').dataset.service;
    updateQuote();
  };
  q('close').onclick = () => dialog.close();
  dialog.addEventListener('click', e => {
    if (e.target === dialog) dialog.close();
  });

  q('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText('+971501199301');
      q('copy').textContent = 'Copied';
    } catch {
      getSelection().selectAllChildren(q('phone'));
      q('copy').textContent = 'Selected';
    }
    setTimeout(() => q('copy').textContent = 'Copy', 1800);
  };
  function updateQuote() {
    const lines = ['Hello Silver Marvex, I would like a quote.', 'Service: ' + q('qService').value];
    if (q('qArea').value.trim()) lines.push('Location: ' + q('qArea').value.trim());
    if (q('qMsg').value.trim()) lines.push(q('qMsg').value.trim());
    if (q('qName').value.trim()) lines.push('Name: ' + q('qName').value.trim());
    q('qSend').href = WA + '?text=' + enc(lines.join('\n'));
  }
  q('quote').addEventListener('input', updateQuote);
  q('quote').addEventListener('submit', e => {
    e.preventDefault();
    q('qSend').click();
  });
  q('qSend').addEventListener('click', updateQuote);
  updateQuote();

  // AC sizing estimator
  let metric = false, roomF = 1, sunF = 1;
  const area = q('area'), areaNum = q('areaNum');
  const sizes = [1, 1.5, 2, 2.5, 3, 4, 5];
  const fmt = n => Math.round(n / 100) * 100;
  function seg(groupId, cb){
    q(groupId).querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
      q(groupId).querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      cb(parseFloat(b.dataset.f)); calc();
    }));
  }
  seg('room', f => roomF = f); seg('sun', f => sunF = f);
  function setUnit(m){
    if (m === metric) return;
    const v = Number(area.value);
    metric = m;
    q('uFt').setAttribute('aria-pressed', !m); q('uM').setAttribute('aria-pressed', m);
    area.min = m ? 4 : 40; area.max = m ? 140 : 1500; area.step = 1;
    areaNum.min = area.min; areaNum.max = area.max;
    area.value = Math.round(m ? v / 10.764 : v * 10.764);
    areaNum.value = area.value; calc();
  }
  q('uFt').addEventListener('click', () => setUnit(false));
  q('uM').addEventListener('click', () => setUnit(true));
  area.addEventListener('input', () => { areaNum.value = area.value; calc(); });
  areaNum.addEventListener('input', () => { area.value = areaNum.value; calc(); });
  function calc(){
    const a = areaNum.valueAsNumber;
    const valid = Number.isFinite(a) && areaNum.validity.valid;
    areaNum.setAttribute('aria-invalid', !valid);
    q('calcWa').setAttribute('aria-disabled', !valid);
    if (!valid) {
      q('tr').textContent = '—';
      q('btu').textContent = '—';
      q('units').textContent = 'Enter a whole number from ' + area.min + ' to ' + area.max;
      q('calcWa').removeAttribute('href');
      return;
    }
    const sqft = metric ? a * 10.764 : a;
    const f = roomF * sunF;
    const lo = sqft * 90 * f, hi = sqft * 120 * f;
    const tr = ((lo + hi) / 2) / 12000;
    q('tr').innerHTML = `${tr.toFixed(1)}<small>TR</small>`;
    q('btu').textContent = `${fmt(lo).toLocaleString('en')} – ${fmt(hi).toLocaleString('en')} BTU/h`;
    let txt;
    if (tr <= 5) { const s = sizes.find(x => x >= tr - 0.15) || 5; txt = `One ${s} TR split unit`; }
    else { const n = Math.ceil(tr / 5); const each = sizes.find(x => x >= tr / n - 0.15) || 5; txt = `${n} units of about ${each} TR, or a ducted system`; }
    q('units').textContent = txt;
    const msg = `Hello Silver Marvex, I'd like a quote. Room: ${q('room').querySelector('[aria-pressed=true]').textContent}, ${q('sun').querySelector('[aria-pressed=true]').textContent}, ${a} ${metric ? 'm²' : 'sq ft'}, estimate ${tr.toFixed(1)} TR (${txt}).`;
    q('calcWa').href = `${WA}?text=${enc(msg)}`;
  }
  calc();
})();
