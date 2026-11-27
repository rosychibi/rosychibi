(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* slider banner: hanya bergeser saat pengunjung menekan panah, titik, atau menggeser jari */
  const banner = $('#banner');
  if (banner) {
    const slides = $$('.slide', banner), dots = $$('.dots button', banner);
    let at = 0;
    const go = i => {
      at = (i + slides.length) % slides.length;
      slides.forEach((s, n) => { s.hidden = n !== at; });
      dots.forEach((d, n) => d.setAttribute('aria-current', n === at));
      $$('img[loading=lazy]', slides[at]).forEach(img => { img.loading = 'eager'; });
    };
    dots.forEach((d, n) => d.addEventListener('click', () => go(n)));
    $$('.stage-arrow').forEach(b => b.addEventListener('click', () => go(at + (b.classList.contains('next') ? 1 : -1))));
    banner.closest('.stage').addEventListener('keydown', e => {
      if (e.target.closest('input,textarea,select')) return;
      if (e.key === 'ArrowRight') go(at + 1);
      if (e.key === 'ArrowLeft') go(at - 1);
    });
    let x0 = null;
    banner.addEventListener('pointerdown', e => { x0 = e.clientX; });
    banner.addEventListener('pointerup', e => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) go(at + (dx < 0 ? 1 : -1));
    });
    go(0);
  }

  /* tombol order di bawah layar HP baru muncul setelah banner terlewati */
  const dock = $('.dock'), stage = $('.stage');
  if (dock && stage && 'IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { dock.hidden = e.isIntersecting; }).observe(stage);
  }

  /* kilau: jejak bintang mengikuti kursor, ledakan kecil saat klik, bintang berkelip di banner.
     Mati otomatis di HP (tanpa mouse) dan untuk pengunjung yang memilih kurangi gerak. */
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const warna = ['#f08cbd', '#e5a3d0', '#b394b5', '#ffc6df', '#c99be0'];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  let aktif = 0;
  const kilau = (x, y, size, dx, dy) => {
    if (aktif > 40) return;
    const k = document.createElement('span');
    k.className = 'kilau';
    k.setAttribute('aria-hidden', 'true');
    k.style.left = x + 'px';
    k.style.top = y + 'px';
    k.style.setProperty('--s', size + 'px');
    k.style.setProperty('--c', pick(warna));
    k.style.setProperty('--dx', dx + 'px');
    k.style.setProperty('--dy', dy + 'px');
    document.body.appendChild(k);
    aktif++;
    k.addEventListener('animationend', () => { k.remove(); aktif--; });
  };
  if (!calm && mouse) {
    let last = 0;
    document.addEventListener('pointermove', e => {
      const now = performance.now();
      if (now - last < 45) return;
      last = now;
      kilau(e.clientX + (Math.random() * 16 - 4), e.clientY + (Math.random() * 16 + 4), 9 + Math.random() * 9, Math.random() * 16 - 8, 10 + Math.random() * 14);
    }, { passive: true });
    document.addEventListener('pointerdown', e => {
      for (let i = 0; i < 8; i++) {
        const a = (Math.PI * 2 * i) / 8;
        kilau(e.clientX, e.clientY, 8 + Math.random() * 8, Math.cos(a) * 34, Math.sin(a) * 34);
      }
    }, { passive: true });
  }
  if (!calm) {
    $$('.banner-bg').forEach(bg => {
      for (let i = 0; i < 9; i++) {
        const t = document.createElement('span');
        t.className = 'kelip';
        t.setAttribute('aria-hidden', 'true');
        t.style.left = (4 + Math.random() * 44) + '%';
        t.style.top = (6 + Math.random() * 84) + '%';
        t.style.setProperty('--s', (12 + Math.random() * 14) + 'px');
        t.style.setProperty('--d', (Math.random() * 3).toFixed(2) + 's');
        t.style.setProperty('--t', (2 + Math.random() * 2).toFixed(2) + 's');
        bg.appendChild(t);
      }
    });
  }

  /* filter galeri */
  $$('[data-filter-for]').forEach(group => {
    const list = document.getElementById(group.dataset.filterFor);
    if (!list) return;
    group.addEventListener('click', e => {
      const b = e.target.closest('button[data-k]');
      if (!b) return;
      $$('button', group).forEach(x => x.setAttribute('aria-pressed', x === b));
      $$('.work', list).forEach(w => {
        w.hidden = b.dataset.k !== 'all' && !w.dataset.k.split(' ').includes(b.dataset.k);
      });
    });
  });

  /* perbesar karya */
  const zoom = $('#zoom');
  if (zoom) {
    const big = $('img', zoom), cap = $('p', zoom);
    let pool = [], at = 0;
    const show = i => {
      at = (i + pool.length) % pool.length;
      const img = $('img', pool[at]);
      big.src = img.dataset.full || img.src;
      big.alt = img.alt;
      cap.textContent = $('figcaption b', pool[at])?.textContent || '';
    };
    document.addEventListener('click', e => {
      const b = e.target.closest('.work button');
      if (!b) return;
      const list = b.closest('.works');
      pool = $$('.work:not([hidden])', list);
      show(pool.indexOf(b.closest('.work')));
      zoom.showModal();
    });
    $('.x', zoom).addEventListener('click', () => zoom.close());
    $('.prev', zoom).addEventListener('click', () => show(at - 1));
    $('.next', zoom).addEventListener('click', () => show(at + 1));
    zoom.addEventListener('click', e => { if (e.target === zoom) zoom.close(); });
    zoom.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
  }

  /* see your emote in chat */
  const picker = $('#picker'), log = $('#chatlog');
  if (picker && log) {
    const setEmote = key => {
      $$('[data-e]').forEach(img => {
        img.src = `karya/emote/${key}-112.webp`;
        img.srcset = `karya/emote/${key}-112.webp 1x, karya/emote/${key}-224.webp 2x`;
      });
    };
    picker.addEventListener('click', e => {
      const b = e.target.closest('button[data-emote]');
      if (!b) return;
      $$('button', picker).forEach(x => x.setAttribute('aria-pressed', x === b));
      setEmote(b.dataset.emote);
    });
    $$('.mode button').forEach(b => b.addEventListener('click', () => {
      $$('.mode button').forEach(x => x.setAttribute('aria-pressed', x === b));
      log.className = 'chatlog ' + b.dataset.mode;
    }));
  }

  /* form order */
  const form = $('#order-form');
  if (form) {
    const pkg = $('#paket'), total = $('#total'), fv = $('#fiverr-this');
    const sent = $('#sent'), oops = $('#oops'), pay = $('#pay-link'), payAmount = $('#pay-amount');
    const current = () => pkg.options[pkg.selectedIndex];
    const update = () => {
      const o = current();
      total.textContent = '$' + o.dataset.price;
      fv.href = o.parentElement.dataset.fiverr;
    };
    const fromHash = () => {
      const want = decodeURIComponent(location.hash.slice(1));
      if (want && $$('option', pkg).some(o => o.value === want)) { pkg.value = want; update(); }
    };
    pkg.addEventListener('change', update);
    window.addEventListener('hashchange', fromHash);
    fromHash(); update();

    form.addEventListener('submit', async e => {
      e.preventDefault();
      oops.hidden = true;
      if (!form.reportValidity()) return;
      if ($('.trap input', form).value) return;
      const endpoint = form.dataset.endpoint;
      const btn = $('button[type=submit]', form);
      const price = current().dataset.price;
      if (!endpoint) {
        oops.hidden = false;
        oops.focus();
        return;
      }
      btn.disabled = true; btn.textContent = 'Sending...';
      try {
        const data = new FormData(form);
        data.set('package', current().textContent.trim());
        data.set('starting_total', '$' + price);
        const res = await fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error(res.status);
        pay.href = `https://paypal.me/RiskaFaradilaSari/${price}USD`;
        payAmount.textContent = '$' + price;
        form.hidden = true;
        sent.hidden = false;
        sent.focus();
      } catch (err) {
        oops.hidden = false;
        oops.focus();
      } finally {
        btn.disabled = false; btn.textContent = 'Send order request';
      }
    });
  }
})();
