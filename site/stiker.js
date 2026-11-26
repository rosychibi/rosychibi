(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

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
