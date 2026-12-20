// Site behaviour: music rail, social tiles, download links, desktop scaling.
(function () {
  'use strict';

  var REPO = 'SB-UA-39/vst-plugins-download';
  var ARTIST = 'https://open.spotify.com/artist/6QiB7oWU9wBLqWVkuJgyFa';
  var IG = 'https://www.instagram.com/kr_witchhouse_official';
  var THREADS = 'https://www.threads.com/@kr_witchhouse_official';
  // Leave empty to hide the Support block.
  var SUPPORT_URL = ''; // TODO: donate link from Sergii

  // spotify: track link like https://open.spotify.com/track/<id>.
  // With a link the card plays inline (Spotify embed); without one it opens the artist page.
  var TRACKS = [
    { title: 'Dying Siren', time: '2:47', spotify: '', cover: 'radial-gradient(circle at 30% 30%,#ff7a1a,#3a0d00 70%)' },
    { title: 'Щедрик (Witch house remix)', time: '2:10', spotify: '', cover: 'radial-gradient(circle at 30% 30%,#2fb0a6,#04201d 70%)' },
    { title: 'д̴е̷ ̛з̵а̕к̸і́нч͞и͞т͘ьс̵я тв̵о͞я̴ іс̸т͢о͏р̛і͞я к҉о͏л̕и д̵ощ зм҉иє̕ кр̸ов͢', time: '3:42', spotify: '', cover: 'radial-gradient(circle at 30% 30%,#a04ae0,#1a0630 70%)' }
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
    meta.appendChild(text('div', 'sa', 'Kryvø_Rizh · ' + t.time));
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
      '<div class="si">' + IG_ICON + '</div><div><div class="sn">New tracks first</div>' +
      '<div class="sd">Snippets, demos and late-night studio bits</div><div class="hd">@kr_witchhouse_official</div></div>');
    ig.href = IG; ig.target = '_blank'; ig.rel = 'noopener';
    var th = el('a', 'soc th',
      '<div class="si" aria-hidden="true">@</div><div><div class="sn">Write to me here</div>' +
      '<div class="sd">Ideas, bugs, collabs: just drop a line on Threads</div><div class="hd">@kr_witchhouse_official</div></div>');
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
    });
  });

  // "Want it somewhere else?" line under the tags: links to Threads, clicks counted as want/<slug>.
  cards.forEach(function (a) {
    var slug = a.getAttribute('data-slug');
    var box = el('div', 'want');
    box.appendChild(document.createTextNode('Making music on something else? '));
    var l = text('a', '', 'Drop me a line on Threads, I read everything ↗');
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
        link.href = main ? main.zip.browser_download_url : rel.html_url;
        if (main) {
          link.setAttribute('data-os', main.os);
          link.setAttribute('aria-label', 'Download ' + a.querySelector('h3').textContent + ' for ' + main.name);
        }
        var ver = a.querySelector('.ver');
        if (ver) ver.textContent = 'v' + re.exec(rel.tag_name)[1] + (main && builds.length > 1 ? ' · ' + main.name : '');
        // Other systems as small links under the button; only those that have a zip in the release.
        var alt = a.querySelector('.alt');
        var others = builds.filter(function (b) { return b !== main; });
        if (alt && others.length) {
          alt.appendChild(document.createTextNode('Also for '));
          others.forEach(function (b, i) {
            if (i) alt.appendChild(document.createTextNode(' · '));
            var l = text('a', '', b.name);
            l.href = b.zip.browser_download_url;
            l.addEventListener('click', function () { track('download/' + slug + '/' + b.os, 'Download ' + slug + ' (' + b.os + ')'); });
            alt.appendChild(l);
          });
        }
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
