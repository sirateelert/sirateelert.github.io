(function () {
        var d = document.documentElement;
        var el = document.getElementById('preloader');
        if (!el) return;
        if (!d.classList.contains('is-loading')) { el.remove(); return; }

        var done = false;
        function ready() { d.classList.add('ready'); }
        function finish() {
          if (done) return;
          done = true;
          el.remove();
          ready();
          d.classList.remove('is-loading');
          if (!location.hash) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }

        el.addEventListener('animationstart', function (e) { if (e.animationName === 'pl-out') ready(); });
        el.addEventListener('animationend', function (e) { if (e.animationName === 'pl-out') finish(); });
        setTimeout(finish, 4000);
      })();
