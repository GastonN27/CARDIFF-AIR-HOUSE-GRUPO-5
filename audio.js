(function () {
  'use strict';
  var tracks = {'0-ira':'ira','1-ansiedad':'ansiedad','2-felicidad':'felicidad','3-amor':'amor','4-calma':'calma'};
  var player = new Audio();
  player.loop = true;
  player.preload = 'auto';
  player.volume = 0.75;
  var enabled = false, current = '', revision = 0;
  var button = document.createElement('button');
  button.id = 'soundToggle';
  button.type = 'button';
  button.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:10000;background:rgba(20,20,20,.86);color:white;border:1px solid #fff;border-radius:24px;padding:12px 18px;font:600 14px system-ui,sans-serif;cursor:pointer;touch-action:manipulation';
  document.body.appendChild(button);
  function render() { button.textContent = enabled ? '🔊 Silenciar sonido' : '🔇 Activar sonido'; button.setAttribute('aria-pressed',String(enabled)); }
  function play() {
    if (!enabled || !current) return;
    var attempt = ++revision;
    var result = player.play();
    if (result && result.catch) result.catch(function () { if (attempt === revision) { enabled = false; render(); } });
  }
  button.addEventListener('click',function () { enabled = !enabled; ++revision; if (enabled) play(); else player.pause(); render(); });
  window.cardiffAudio = {setScene:function (id) {
    if (!tracks[id] || id === current) return;
    ++revision; player.pause(); current = id;
    player.src = 'audio/' + tracks[id] + '.mp3';
    if (enabled) play();
  }};
  render();
})();
