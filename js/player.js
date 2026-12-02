/* ===============================================================
   nvx — Mini music player — trilha eletrônica NVX
   Minimal, fixed bottom-center. Prev/next, play/pause, seek, mute, volume.
   ============================================================ */
(function () {
  'use strict';

  var PLAYLIST = [
    { file: 'assets/music/2littlebirds.mp3', title: '2LITTLEBIRDS' },
    { file: 'assets/music/erased.mp3', title: 'ERASED' },
    { file: 'assets/music/j0ns0rt3 - B0UNC3 .mp3', title: 'B0UNC3' },
    { file: 'assets/music/popoviciu.mp3', title: 'POPOVICIU' },
    { file: 'assets/music/tech_house_DIAMONDS_gothia.mp3', title: 'DIAMONDS GOTHIA' },
  ];
  var ARTIST = 'nvx_eletrônica';

  function boot() {
    var audio = document.getElementById('siteAudio');
    var titleEl = document.querySelector('#miniPlayer .mp-title');
    var toggle = document.getElementById('mpToggle');
    var prev = document.getElementById('mpPrev');
    var next = document.getElementById('mpNext');
    var mute = document.getElementById('mpMute');
    var seek = document.getElementById('mpSeek');
    var vol = document.getElementById('mpVol');
    var iconPlay = document.getElementById('mpIconPlay');
    var iconPause = document.getElementById('mpIconPause');
    var iconVol = document.getElementById('mpIconVol');
    var iconMuted = document.getElementById('mpIconMuted');
    if (!audio || !toggle) return;

    var index = 0;
    var lastVolume = 0.6;

    function setPlayIcon(playing) {
      iconPlay.style.display = playing ? 'none' : '';
      iconPause.style.display = playing ? '' : 'none';
      toggle.setAttribute('aria-label', playing ? 'pausar' : 'tocar');
    }
    function setMuteIcon(muted) {
      iconVol.style.display = muted ? 'none' : '';
      iconMuted.style.display = muted ? '' : 'none';
    }

    function load(i, autoplay) {
      index = (i + PLAYLIST.length) % PLAYLIST.length;
      var keepPlaying = !audio.paused;
      audio.src = PLAYLIST[index].file;
      if (titleEl) titleEl.textContent = PLAYLIST[index].title;
      seek.value = 0;
      if (autoplay || keepPlaying) {
        var p = audio.play();
        if (p && p.catch) p.catch(function () {});
      }
    }

    toggle.addEventListener('click', function () {
      if (audio.paused) {
        if (!audio.src) load(index, false);
        var p = audio.play();
        if (p && p.catch) p.catch(function () {});
      } else {
        audio.pause();
      }
    });
    prev.addEventListener('click', function () { load(index - 1, true); });
    next.addEventListener('click', function () { load(index + 1, true); });
    document.getElementById('miniPlayer').addEventListener('click', function (e) {
      if (e.target.closest('.mp-btn, input[type="range"]')) return;
      load(index + 1, true);
    });

    audio.addEventListener('play', function () { setPlayIcon(true); });
    audio.addEventListener('pause', function () { setPlayIcon(false); });
    audio.addEventListener('ended', function () { load(index + 1, true); });

    var seeking = false;
    audio.addEventListener('timeupdate', function () {
      if (seeking || !audio.duration) return;
      seek.value = (audio.currentTime / audio.duration) * 100;
    });
    seek.addEventListener('mousedown', function () { seeking = true; });
    seek.addEventListener('mouseup', function () { seeking = false; });
    seek.addEventListener('mouseleave', function () { seeking = false; });
    seek.addEventListener('input', function () {
      if (audio.duration) {
        audio.currentTime = (seek.value / 100) * audio.duration;
      }
    });

    mute.addEventListener('click', function () {
      if (audio.muted) {
        audio.muted = false;
        audio.volume = lastVolume || 0.6;
      } else {
        lastVolume = audio.volume || lastVolume;
        audio.muted = true;
      }
      setMuteIcon(audio.muted);
    });
    audio.addEventListener('volumechange', function () {
      setMuteIcon(audio.muted || audio.volume === 0);
      if (!vol.matches(':active')) vol.value = audio.muted ? 0 : audio.volume * 100;
    });

    vol.addEventListener('input', function () {
      audio.muted = false;
      audio.volume = vol.value / 100;
      if (audio.volume > 0) lastVolume = audio.volume;
    });

    var waiting = false;
    function tryAutoplay() {
      var p = audio.play();
      if (p && p.catch) {
        p.catch(function () {
          waiting = true;
          audio.muted = true;
          toggle.classList.add('pulse');
          setMuteIcon(true);
          audio.play().catch(function () {});
          var unmute = function () {
            if (!waiting) return;
            waiting = false;
            toggle.classList.remove('pulse');
            audio.muted = false;
            audio.volume = lastVolume;
            setMuteIcon(false);
            document.removeEventListener('pointerdown', unmute);
            document.removeEventListener('keydown', unmute);
            document.removeEventListener('touchstart', unmute);
          };
          document.addEventListener('pointerdown', unmute, { once: false });
          document.addEventListener('keydown', unmute, { once: false });
          document.addEventListener('touchstart', unmute, { once: false });
        });
      }
    }

    audio.volume = lastVolume;
    audio.src = PLAYLIST[0].file;
    if (titleEl) titleEl.textContent = PLAYLIST[0].title;
    setPlayIcon(false);
    setMuteIcon(false);
    tryAutoplay();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();