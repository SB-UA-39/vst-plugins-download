// Site behaviour: music rail, social tiles, download links, desktop scaling.
(function () {
  'use strict';

  var REPO = 'SB-UA-39/vst-plugins-download';
  var ARTIST = 'https://open.spotify.com/artist/6QiB7oWU9wBLqWVkuJgyFa';
  var IG = 'https://www.instagram.com/kr_witchhouse_official';
  var THREADS = 'https://www.threads.com/@kr_witchhouse_official';
  // Leave empty to hide the Support block.
  var SUPPORT_URL = 'https://donatello.to/kryvo_rizh';

  // spotify: track link like https://open.spotify.com/track/<id>.
  // With a link the card plays inline (Spotify embed); without one it opens the artist page.
  var TRACKS = [
    { title: 'Dying Siren', time: '2:47', spotify: 'https://open.spotify.com/track/4AwYdOVXR3Uo8jH6DMiKO0', cover: 'url(https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02d14d747e4c657563f9dce210) center/cover, radial-gradient(circle at 30% 30%,#ff7a1a,#3a0d00 70%)' },
    { title: 'Your Fall - My Fall', time: '1:40', spotify: 'https://open.spotify.com/track/7FhRl5Now03p6dwVS8LQr5', cover: 'url(https://image-cdn-fa.spotifycdn.com/image/ab67616d00001e023f097758088ca575dfbcbe1d) center/cover, radial-gradient(circle at 30% 30%,#2fb0a6,#04201d 70%)' },
    { title: 'д̴е̷ ̛з̵а̕к̸і́нч͞и͞т͘ьс̵я тв̵о͞я̴ іс̸т͢о͏р̛і͞я к҉о͏л̕и д̵ощ зм҉иє̕ кр̸ов͢', time: '3:42', spotify: 'https://open.spotify.com/track/4zcdzFTcYAeyq1gZ3hg7fw', cover: 'url(https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02c6305ebe2f28881f6015f3f8) center/cover, radial-gradient(circle at 30% 30%,#a04ae0,#1a0630 70%)' }
  ];
  var WAVE = [20,14,6,10,18,16,8,8,16,18,10,6,14,20,12,4,12,20,14,6,10,18,16,8,8,16,18,10];

  var PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg>';
  var IG_ICON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></svg>';

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function text(tag, cls, t) { var e = el(tag, cls); e.textContent = t; return e; }

  function trackId(url) {
    var m = /track\/([A-Za-z0-9]+)/.exec(url || '');
    return m ? m[1] : null;
  }

  function songCard(t, first) {
    var id = trackId(t.spotify);
    var card = el(id ? 'button' : 'a', 'song' + (first ? ' on' : ''));
    if (id) { card.type = 'button'; card.setAttribute('aria-expanded', 'false'); }
    else { card.href = t.spotify || ARTIST; card.target = '_blank'; card.rel = 'noopener'; }
    card.setAttribute('aria-label', 'Play ' + t.title + ' on Spotify');
    card.style.textAlign = 'left';

    var cover = el('div', 'cover'); cover.style.background = t.cover;
    var meta = el('div', 'sm');
    meta.appendChild(text('div', 'st', t.title));
    meta.appendChild(text('div', 'sa', t.time));
    card.appendChild(cover); card.appendChild(meta); card.appendChild(el('div', 'pl', PLAY));
    if (first) {
      var w = el('div', 'wave'); w.setAttribute('aria-hidden', 'true');
      WAVE.forEach(function (h) { var i = el('i'); i.style.height = h + 'px'; w.appendChild(i); });
      card.appendChild(w);
    }
    if (id) {
      card.addEventListener('click', function () {
        var open = card.querySelector('iframe');
        if (open) { open.remove(); card.setAttribute('aria-expanded', 'false'); return; }
        var f = document.createElement('iframe');
        f.className = 'embed';
        f.src = 'https://open.spotify.com/embed/track/' + id + '?theme=0';
        f.allow = 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture';
        f.loading = 'lazy';
        f.title = t.title + ' on Spotify';
        card.appendChild(f);
        card.setAttribute('aria-expanded', 'true');
      });
    }
    return card;
  }

  function socials() {
    var frag = document.createDocumentFragment();
    var ig = el('a', 'soc ig2',
      '<div class="si">' + IG_ICON + '</div><div><div class="sn">Follow along</div>' +
      '<div class="sd">What I&#39;m making, as it happens</div><div class="hd">@kr_witchhouse_official</div></div>');
    ig.href = IG; ig.target = '_blank'; ig.rel = 'noopener';
    var th = el('a', 'soc th',
      '<div class="si" aria-hidden="true">@</div><div><div class="sn">Drop me a line</div>' +
      '<div class="sd">Music talk, collabs, anything</div><div class="hd">@kr_witchhouse_official</div></div>');
    th.href = THREADS; th.target = '_blank'; th.rel = 'noopener';
    frag.appendChild(ig); frag.appendChild(th);
    if (SUPPORT_URL) {
      var sup = el('div', 'sup',
        '<div class="sh">Support the artist</div><p>Like the plugins or the music? Help keep the experiments going.</p>');
      var b = text('a', 'sb', '♥ Support');
      b.href = SUPPORT_URL; b.target = '_blank'; b.rel = 'noopener';
      sup.appendChild(b); frag.appendChild(sup);
    }
    return frag;
  }

  document.querySelectorAll('.tracks').forEach(function (box) {
    TRACKS.forEach(function (t, i) { box.appendChild(songCard(t, i === 0)); });
  });
  document.querySelectorAll('.socials').forEach(function (box) { box.appendChild(socials()); });

  var OS_SHORT = { windows: 'Win', macos: 'Mac', linux: 'Linux' };
  var OS_ICON = {
    windows: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5 10.5 4.5v7H3zM11.5 4.4 21 3v8.5h-9.5zM3 12.5h7.5v7L3 18.5zM11.5 12.5H21V21l-9.5-1.4z" fill="currentColor"/></svg>',
    macos: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.8C7 7.3 5.6 8.2 4.8 9.6c-1.7 2.9-.4 7.2 1.2 9.6.8 1.2 1.7 2.4 3 2.4 1.2 0 1.6-.8 3.1-.8s1.8.8 3.1.8c1.3 0 2.1-1.2 2.9-2.3.9-1.3 1.3-2.6 1.3-2.7 0 0-2.5-1-2.6-4zM14.1 5.5c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3z" fill="currentColor"/></svg>',
    linux: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5c-2.2 0-3.4 1.9-3.4 4.3 0 1.4.4 2.3-.6 3.8-1.3 1.9-2.8 4-2.8 6.6 0 .8.2 1.4.5 1.9-.9.6-1.2 1.4-.4 2 1.1.8 3.3.4 4.4-.4.9.3 2.8.4 4.6 0 1.1.8 3.3 1.2 4.4.4.8-.6.5-1.4-.4-2 .3-.5.5-1.1.5-1.9 0-2.6-1.5-4.7-2.8-6.6-1-1.5-.6-2.4-.6-3.8 0-2.4-1.2-4.3-3.4-4.3zm-1.3 3.4a.7.9 0 1 1 0 1.8.7.9 0 0 1 0-1.8zm2.6 0a.7.9 0 1 1 0 1.8.7.9 0 0 1 0-1.8zM12 8.2c.8 0 1.6.4 1.6.8S12.8 10 12 10s-1.6-.6-1.6-1 .8-.8 1.6-.8z" fill="currentColor"/></svg>'
  };

  // Visitor's system, to pick the main Download button.
  var plat = ((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || '') + ' ' + navigator.userAgent;
  var MY_OS = /Mac|iPhone|iPad/i.test(plat) ? 'macos' : (/Linux/i.test(plat) && !/Android/i.test(plat)) ? 'linux' : 'windows';

  // Download buttons: newest release whose tag is "<slug>-v<version>".
  var cards = document.querySelectorAll('article[data-slug]');
  cards.forEach(function (a) {
    var slug = a.getAttribute('data-slug');
    var link = a.querySelector('.dl');
    // Fallback until the API answers (or if it is rate-limited): the releases list filtered by plugin.
    link.href = 'https://github.com/' + REPO + '/releases?q=' + encodeURIComponent(slug + '-v') + '&expanded=true';
    link.setAttribute('aria-label', 'Download ' + a.querySelector('h3').textContent);
  });

  // GoatCounter events (dashboard: kr-witchhouse.goatcounter.com). No-op if the script is blocked.
  function track(path, title) {
    var gc = window.goatcounter;
    if (gc && gc.count) gc.count({ path: path, title: title || path, event: true });
  }

  // Count Download clicks per plugin.
  cards.forEach(function (a) {
    var slug = a.getAttribute('data-slug');
    a.querySelector('.dl').addEventListener('click', function () {
      var os = this.getAttribute('data-os') || 'windows';
      track('download/' + slug + '/' + os, 'Download ' + slug + ' (' + os + ')');
      // Gentle reminder: the label turns into "Thanks ♥" and a small Support link shows up for a few seconds.
      var btn = this, label = btn.querySelector('span'), act = btn.parentNode;
      if (!SUPPORT_URL || act.querySelector('.thx')) return;
      var old = label.textContent;
      label.textContent = 'Thanks \u2665';
      var s = text('a', 'thx', '\u2665 Support the artist');
      s.href = SUPPORT_URL; s.target = '_blank'; s.rel = 'noopener';
      s.addEventListener('click', function () { track('support/' + slug, 'Support after ' + slug); });
      btn.insertAdjacentElement('afterend', s);
      setTimeout(function () { label.textContent = old; s.remove(); }, 12000);
    });
  });

  // "Want it somewhere else?" line under the tags: links to Threads, clicks counted as want/<slug>.
  cards.forEach(function (a) {
    var slug = a.getAttribute('data-slug');
    var box = el('div', 'want');
    box.appendChild(document.createTextNode('Something missing? '));
    var l = text('a', '', "Write me, I'm around ↗");
    l.href = THREADS; l.target = '_blank'; l.rel = 'noopener';
    l.addEventListener('click', function () { track('want/' + slug, 'Want ' + slug + ' elsewhere (Threads)'); });
    box.appendChild(l);
    a.querySelector('.txt').appendChild(box);
  });

  fetch('https://api.github.com/repos/' + REPO + '/releases?per_page=100', { headers: { Accept: 'application/vnd.github+json' } })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (releases) {
      cards.forEach(function (a) {
        var slug = a.getAttribute('data-slug');
        var re = new RegExp('^' + slug.replace(/[-]/g, '\\-') + '-v(\\d[\\w.\\-]*)$');
        var rel = releases.filter(function (r) { return !r.draft && !r.prerelease && re.test(r.tag_name); })
          .sort(function (x, y) { return new Date(y.published_at) - new Date(x.published_at); })[0];
        if (!rel) return;
        var assets = (rel.assets || []).filter(function (x) { return /\.zip$/i.test(x.name) && !/source/i.test(x.name); });
        function pick(re) { return assets.filter(function (x) { return re.test(x.name); })[0]; }
        var builds = [
          { os: 'windows', name: 'Windows', zip: pick(/windows/i) },
          { os: 'macos', name: 'macOS', zip: pick(/mac/i) },
          { os: 'linux', name: 'Linux', zip: pick(/linux/i) }
        ].filter(function (b) { return b.zip; });
        if (!builds.length && assets[0]) builds = [{ os: 'windows', name: 'Windows', zip: assets[0] }];
        var main = builds.filter(function (b) { return b.os === MY_OS; })[0] || builds[0];
        var link = a.querySelector('.dl');
        var title = a.querySelector('h3').textContent;
        function choose(b) {
          link.href = b.zip.browser_download_url;
          link.setAttribute('data-os', b.os);
          link.setAttribute('aria-label', 'Download ' + title + ' for ' + b.name);
        }
        if (!main) { link.href = rel.html_url; return; }
        choose(main);
        // System switch under the button (Win · Mac · Linux), only when the release has more than one build.
        var seg = a.querySelector('.seg');
        if (!seg || builds.length < 2) return;
        builds.forEach(function (b) {
          var btn = el('button', b === main ? 'on' : '', OS_ICON[b.os] + '<span>' + OS_SHORT[b.os] + '</span>');
          btn.type = 'button';
          btn.setAttribute('aria-pressed', b === main ? 'true' : 'false');
          btn.setAttribute('aria-label', b.name);
          btn.addEventListener('click', function () {
            seg.querySelectorAll('button').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('on'); btn.setAttribute('aria-pressed', 'true');
            choose(b);
          });
          seg.appendChild(btn);
        });
      });
    })
    .catch(function () { /* keep fallback links */ });

  // The desktop layout is designed at 1920px wide; scale it down on smaller desktop screens.
  function fit() { document.body.style.zoom = innerWidth > 900 ? Math.min(1, innerWidth / 1920) : 1; }
  fit();
  addEventListener('resize', fit);

  // Noise bands: the top one grows in as you scroll down from the top,
  // the bottom one shrinks away as you reach the end of the page.
  var root = document.documentElement;
  function bands() {
    var y = scrollY, max = root.scrollHeight - innerHeight, d = innerHeight * 0.6;
    var t = Math.max(0, Math.min(1, y / d));
    var b = Math.max(0, Math.min(1, (max - y) / d));
    root.style.setProperty('--t', t.toFixed(3));
    root.style.setProperty('--b', b.toFixed(3));
  }
  bands();
  addEventListener('scroll', bands, { passive: true });
  addEventListener('resize', bands);
})();
