(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* mode terang dan gelap, diingat di browser pengunjung */
  const mb = $$('.mode button');
  const setMode = (m, save) => {
    document.documentElement.dataset.mode = m;
    mb.forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m));
    if (save) { try { localStorage.setItem('rc-mode', m); } catch (e) {} }
  };
  mb.forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode, true)));
  setMode(document.documentElement.dataset.mode === 'dark' ? 'dark' : 'light', false);

  /* pita pengumuman: salju dan tombol tutup (diingat selama sesi) */
  const xmas = $('#xmas');
  if (xmas) {
    try { if (sessionStorage.getItem('rc-xmas') === 'off') xmas.hidden = true; } catch (e) {}
    $('.xclose', xmas).addEventListener('click', () => {
      xmas.hidden = true;
      try { sessionStorage.setItem('rc-xmas', 'off'); } catch (e) {}
    });
    if (!calm) {
      const xs = $('.xsnow', xmas);
      for (let i = 0; i < 22; i++) {
        const f = document.createElement('i');
        const d = 3 + Math.random() * 4;
        f.textContent = '❄';
        f.style.left = (Math.random() * 100).toFixed(1) + '%';
        f.style.fontSize = (7 + Math.random() * 9).toFixed(0) + 'px';
        f.style.opacity = (.55 + Math.random() * .45).toFixed(2);
        f.style.setProperty('--dx', (Math.random() * 30 - 15).toFixed(0) + 'px');
        f.style.animationDuration = d.toFixed(1) + 's';
        f.style.animationDelay = '-' + (Math.random() * d).toFixed(1) + 's';
        xs.appendChild(f);
      }
    }
  }

  /* menu turunan Portfolio (ditandai aktif di halaman portfolio) */
  if (location.pathname.replace(/\.html$/, '') === '/chibi-emote-portfolio') $$('.ddbtn').forEach(b => b.classList.add('cur'));
  $$('.dd').forEach(dd => {
    const db = $('.ddbtn', dd);
    const set = o => { dd.classList.toggle('open', o); db.setAttribute('aria-expanded', o); };
    db.addEventListener('click', e => { e.stopPropagation(); set(!dd.classList.contains('open')); });
    document.addEventListener('click', e => { if (!dd.contains(e.target)) set(false); });
    dd.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); db.focus(); } });
  });

  /* tombol salin username Discord */
  $$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
    const out = b.closest('.cmp, .ptxt')?.querySelector('.copied');
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      if (out) out.textContent = 'Copied! Add ' + b.dataset.copy + ' as a friend on Discord.';
    } catch (e) {
      if (out) out.textContent = 'My Discord username is ' + b.dataset.copy + '.';
    }
  }));

  /* Chat Me */
  const cmb = $('.cmbtn'), cmp = $('#cmp');
  if (cmb && cmp) {
    const set = o => { cmp.hidden = !o; cmb.setAttribute('aria-expanded', o); };
    cmb.addEventListener('click', () => set(cmp.hidden));
    $('.cmx', cmp).addEventListener('click', () => { set(false); cmb.focus(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !cmp.hidden) { set(false); cmb.focus(); } });
  }

  /* slider portfolio */
  const pfs = $('.pfs');
  if (pfs) {
    const sl = [...pfs.children], dots = $$('.pfdots button');
    const go = (n, smooth = true) => {
      n = (n + sl.length) % sl.length;
      pfs.scrollTo({ left: n * pfs.clientWidth, behavior: smooth && !calm ? 'smooth' : 'auto' });
    };
    const cur = () => Math.round(pfs.scrollLeft / pfs.clientWidth);
    const first = t => sl.findIndex(x => x.dataset.t === t);
    $('.pfnav.prev').addEventListener('click', () => go(cur() - 1));
    $('.pfnav.next').addEventListener('click', () => go(cur() + 1));
    dots.forEach(d => d.addEventListener('click', () => { go(first(d.dataset.t)); history.replaceState(null, '', '#' + d.dataset.t); }));
    pfs.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(cur() + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur() - 1); }
    });
    pfs.addEventListener('scroll', () => {
      const t = sl[cur()]?.dataset.t;
      dots.forEach(d => d.setAttribute('aria-current', d.dataset.t === t));
    }, { passive: true });
    const fromHash = () => {
      const k = first(location.hash.slice(1));
      if (k > -1) { go(k, false); pfs.closest('.blk').scrollIntoView({ block: 'start' }); }
    };
    addEventListener('hashchange', fromHash);
    fromHash();
  }

  /* contoh emote di chat */
  const picks = $('.picks');
  if (picks) {
    picks.addEventListener('click', e => {
      const b = e.target.closest('button[data-emote]');
      if (!b) return;
      $$('button', picks).forEach(x => x.setAttribute('aria-pressed', x === b));
      const k = b.dataset.emote;
      $$('#chatbox [data-e]').forEach(img => {
        img.src = `/karya/emote/${k}-112.webp`;
        img.srcset = `/karya/emote/${k}-112.webp 1x, /karya/emote/${k}-224.webp 2x`;
      });
    });
    const box = $('#chatbox'), tg = $$('.tg button');
    tg.forEach(b => b.addEventListener('click', () => {
      tg.forEach(x => x.setAttribute('aria-pressed', x === b));
      box.className = 'chat ' + b.dataset.m;
    }));
  }

  /* paket di halaman harga terbuka sendiri kalau datang dari link #layanan */
  const openPk = () => {
    const card = location.hash && document.getElementById(location.hash.slice(1));
    const d = card && card.querySelector('.pk');
    if (d) d.open = true;
  };
  addEventListener('hashchange', openPk);
  openPk();

  /* lampiran referensi: maks 5 gambar, 10 MB per file, bisa dihapus satu per satu */
  const refInput = $('#ref-files');
  let refFiles = [];
  if (refInput) {
    const MAX = 5, MAXB = 5 * 1024 * 1024, OK = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    const list = $('#ref-list'), msg = $('#ref-msg'), drop = refInput.closest('.drop');
    const draw = () => {
      list.querySelectorAll('img').forEach(i => URL.revokeObjectURL(i.src));
      list.textContent = '';
      refFiles.forEach((f, i) => {
        const li = document.createElement('li');
        const img = document.createElement('img');
        img.src = URL.createObjectURL(f); img.alt = 'Reference ' + (i + 1); img.width = 96; img.height = 96;
        const nm = document.createElement('span'); nm.textContent = f.name;
        const x = document.createElement('button');
        x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove ' + f.name);
        x.addEventListener('click', () => { refFiles.splice(i, 1); msg.textContent = ''; draw(); });
        li.append(img, nm, x); list.appendChild(li);
      });
    };
    const add = files => {
      const skipped = [];
      [...files].forEach(f => {
        if (!OK.includes(f.type)) skipped.push(f.name + ' is not a JPG, PNG, WebP or GIF');
        else if (f.size > MAXB) skipped.push(f.name + ' is larger than 5 MB');
        else if (refFiles.length >= MAX) skipped.push(f.name + ' (max ' + MAX + ' images)');
        else if (!refFiles.some(g => g.name === f.name && g.size === f.size)) refFiles.push(f);
      });
      msg.textContent = skipped.length ? 'Not added: ' + skipped.join('; ') + '.' : '';
      refInput.value = '';
      draw();
    };
    refInput.addEventListener('change', () => add(refInput.files));
    ['dragenter', 'dragover'].forEach(t => drop.addEventListener(t, e => { e.preventDefault(); drop.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(t => drop.addEventListener(t, () => drop.classList.remove('over')));
    drop.addEventListener('drop', e => { e.preventDefault(); add(e.dataTransfer.files); });
  }

  /* form order */
  const form = $('#order-form');
  if (form) {
    const pkg = $('#paket'), total = $('#total');
    const sent = $('#sent'), oops = $('#oops'), oopsMsg = $('#oops-msg');
    const opt = () => pkg.options[pkg.selectedIndex];
    const upd = () => { total.textContent = '$' + opt().dataset.price; };
    const fromHash = () => {
      const want = decodeURIComponent(location.hash.slice(1));
      if ([...pkg.options].some(o => o.value === want)) {
        pkg.value = want; upd();
        form.scrollIntoView({ block: 'start' });
      }
    };
    pkg.addEventListener('change', upd);
    addEventListener('hashchange', fromHash);
    fromHash(); upd();
    form.addEventListener('submit', async e => {
      e.preventDefault();
      oops.hidden = true;
      if (!form.reportValidity()) return;
      if ($('.trap input', form).value) return;
      const endpoint = form.dataset.endpoint;
      if (!endpoint) { oops.hidden = false; oops.focus(); return; }
      const btn = $('button[type=submit]', form);
      btn.disabled = true; btn.textContent = 'Sending...';
      try {
        const data = new FormData(form);
        data.set('package', opt().textContent.trim());
        data.set('starting_total', '$' + opt().dataset.price);
        data.delete('reference_files');
        refFiles.forEach(f => data.append('reference_files', f, f.name));
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error(out.error || '');
        $('#pay-amount').textContent = '$' + opt().dataset.price;
        $('#pay-link').href = 'https://paypal.me/RiskaFaradilaSari/' + opt().dataset.price + 'USD';
        form.hidden = true; sent.hidden = false; sent.focus();
      } catch (err) {
        if (err.message && oopsMsg) oopsMsg.textContent = err.message + ' ';
        oops.hidden = false; oops.focus();
      } finally {
        btn.disabled = false; btn.textContent = 'Send order request';
      }
    });
  }

  if (calm) return;

  /* muncul saat scroll */
  if ('IntersectionObserver' in window) {
    const items = $$('.hero .wrap>div, .blk .head, .blk>h1, .hpc, .pf, .chatblk>div, .price, .rev, .step, .q, .tosfin, .prof, .oform, .pay, .homecta');
    items.forEach(el => {
      const sib = [...el.parentElement.children].filter(c => items.includes(c));
      el.style.setProperty('--d', (sib.indexOf(el) * 0.08) + 's');
      el.classList.add('rv');
    });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12, rootMargin: '0px 0px -30px 0px' });
    items.forEach(el => io.observe(el));
  }

  /* jejak sparkle kursor, hanya untuk mouse */
  if (matchMedia('(pointer: fine)').matches) {
    const cs = ['#FFD23F', '#F0559A', '#BFDDF7', '#D9C8F2', '#ffffff'];
    let n = 0, last = 0;
    const spark = (x, y) => {
      if (n > 40) return;
      const e = document.createElement('span');
      e.className = 'spk';
      e.setAttribute('aria-hidden', 'true');
      const sz = 8 + Math.random() * 10;
      e.style.left = x + 'px'; e.style.top = y + 'px';
      e.style.width = sz + 'px'; e.style.height = sz + 'px';
      e.style.setProperty('--x', (Math.random() * 36 - 18).toFixed(1) + 'px');
      e.style.setProperty('--y', (Math.random() * -30 - 4).toFixed(1) + 'px');
      const NS = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 24 24');
      const p = document.createElementNS(NS, 'path');
      p.setAttribute('d', 'M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z');
      p.setAttribute('fill', cs[Math.random() * cs.length | 0]); p.setAttribute('stroke', '#5A3E55'); p.setAttribute('stroke-width', '1');
      svg.appendChild(p); e.appendChild(svg);
      document.body.appendChild(e); n++;
      e.addEventListener('animationend', () => { e.remove(); n--; });
    };
    const sel = 'a,button,select,summary';
    document.addEventListener('pointermove', ev => {
      const t = performance.now();
      if (t - last < (ev.target.closest(sel) ? 45 : 70)) return;
      last = t; spark(ev.clientX + 6, ev.clientY + 4);
    }, { passive: true });
    document.addEventListener('pointerdown', ev => {
      const k = ev.target.closest(sel) ? 8 : 4;
      for (let i = 0; i < k; i++) spark(ev.clientX + 6, ev.clientY + 4);
    }, { passive: true });
  }
})();
