(function () {
        var d = document.documentElement;
        var ONCE_PER_SESSION = true; // set false to show on every refresh

        var stored = null;
        try { stored = localStorage.getItem('theme'); } catch (e) {}
        var dark = stored ? stored === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
        d.setAttribute('data-theme', dark ? 'dark' : 'light');
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', dark ? '#131312' : '#EDEFEC');

        try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) {}

        // A reload starts at the top, even if the address still ends in #section.
        var nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
        if (nav && nav.type === 'reload' && location.hash) history.replaceState(null, '', location.pathname + location.search);

        var skip = false;
        if (ONCE_PER_SESSION) {
          try { skip = !!sessionStorage.getItem('sl-seen'); sessionStorage.setItem('sl-seen', '1'); } catch (e) {}
        }
        if (skip) { d.classList.add('ready'); return; }

        d.classList.add('is-loading');
        var go = function () { d.classList.add('fonts-ready'); };
        var t = setTimeout(go, 1200);
        var load = document.fonts && document.fonts.load
          ? document.fonts.load('500 1em "Playfair Display"')
          : Promise.resolve();
        load.then(function () { clearTimeout(t); go(); }, function () { clearTimeout(t); go(); });
      })();
