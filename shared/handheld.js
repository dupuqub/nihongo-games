/* Handheld shell for every cartridge (Joe, 2026-12-19): the device is the
   app, tools live inside it. Wraps the page's existing content in the
   screen without touching its logic or state (nodes are moved, listeners
   and ids survive). Controls: analog pad moves the focus ring between
   visible buttons/links, A confirms, B goes back, C/D cycle focus,
   SELECT = home (device menu), START = confirm / primary action.
   Keyboard: arrows, A B C D, Enter, Escape. Touch works as before. */
(function () {
  if (document.querySelector('.hh-shell')) return;
  var home = document.body.dataset.home || '../';
  var bmp = document.createElement('link'); bmp.rel='stylesheet'; bmp.href = home + 'assets/bitmaps.css'; document.head.appendChild(bmp);
  var shell = document.createElement('div'); shell.className = 'hh-shell ' + (innerWidth > innerHeight ? 'hh-h' : 'hh-v');
  addEventListener('resize', function(){ shell.className = 'hh-shell ' + (innerWidth > innerHeight ? 'hh-h' : 'hh-v'); });
  var screen = document.createElement('div'); screen.className = 'hh-screen';
  var view = document.createElement('div'); view.className = 'hh-viewport';
  while (document.body.firstChild) view.appendChild(document.body.firstChild);
  screen.appendChild(view);
  var controls = document.createElement('div');
  controls.innerHTML =
    '<button class="hh-hot hh-pad" aria-label="direction pad"></button>' +
    '<button class="hh-hot hh-select" data-hh="select" aria-label="SELECT"></button>' +
    '<button class="hh-hot hh-start" data-hh="start" aria-label="START"></button>' +
    '<button class="hh-hot hh-a" data-hh="a" aria-label="A"></button>' +
    '<button class="hh-hot hh-b" data-hh="b" aria-label="B"></button>' +
    '<button class="hh-hot hh-c" data-hh="c" aria-label="C"></button>' +
    '<button class="hh-hot hh-d" data-hh="d" aria-label="D"></button>';
  var skin = document.createElement('div'); skin.className = 'hh-skin';
  shell.appendChild(screen); shell.appendChild(skin); shell.appendChild(controls);
  function paintSprites(){
    var o = innerWidth > innerHeight ? 'h' : 'v';
    skin.className = 'hh-skin bmp-shell-' + o;
    controls.querySelectorAll('.hh-hot').forEach(function(b){
      var k = b.classList.contains('hh-pad') ? 'pad' : b.dataset.hh;
      b.className = b.className.replace(/ bmp-[a-z-]+/g,'');
      if (k==='pad' || 'abcd'.indexOf(k)>=0) b.classList.add('bmp-' + (k==='pad'?'pad':'btn-'+k) + '-' + o);
    });
  }
  paintSprites(); addEventListener('resize', paintSprites);
  document.body.appendChild(shell);
  document.body.classList.add('hh');

  var focused = null;
  function items() {
    return Array.prototype.filter.call(
      view.querySelectorAll('a[href],button:not([disabled])'),
      function (el) {
        for (var n = el; n && n !== view; n = n.parentElement)
          if (n.hidden || getComputedStyle(n).display === 'none') return false;
        return true;
      });
  }
  function setFocus(el) {
    if (focused) focused.classList.remove('hh-focus');
    focused = el || null;
    if (focused) {
      focused.classList.add('hh-focus');
      if (focused.scrollIntoView) focused.scrollIntoView({ block: 'nearest' });
    }
  }
  function cycle(step) {
    var list = items(); if (!list.length) return;
    var i = list.indexOf(focused);
    setFocus(list[(i + step + list.length) % list.length]);
  }
  function move(dx, dy) {
    var list = items(); if (!list.length) return;
    if (!focused || list.indexOf(focused) < 0) { setFocus(list[0]); return; }
    var r = focused.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2, best = null, bestScore = 1e18;
    list.forEach(function (el) {
      if (el === focused) return;
      var b = el.getBoundingClientRect();
      var ox = b.left + b.width / 2 - cx, oy = b.top + b.height / 2 - cy;
      var along = ox * dx + oy * dy; if (along <= 4) return;
      var score = along + Math.abs(ox * dy - oy * dx) * 2;
      if (score < bestScore) { bestScore = score; best = el; }
    });
    if (best) setFocus(best);
  }
  function confirm() {
    var list = items();
    var el = (focused && list.indexOf(focused) >= 0) ? focused
      : view.querySelector('.big:not([disabled]),.next:not([disabled])') || list[0];
    if (el) el.click();
  }
  function back() {
    if (home && location.pathname.replace(/\/$/, '') !== new URL(home, location.href).pathname.replace(/\/$/, ''))
      location.href = home;
    else if (history.length > 1) history.back();
  }
  function press(k) {
    if (k === 'a' || k === 'start') confirm();
    else if (k === 'b') back();
    else if (k === 'c') cycle(-1);
    else if (k === 'd') cycle(1);
    else if (k === 'select') location.href = home;
  }
  controls.querySelectorAll('[data-hh]').forEach(function (b) {
    b.addEventListener('click', function () { press(b.dataset.hh); });
  });
  var pad = controls.querySelector('.hh-pad');
  pad.addEventListener('pointerdown', function (e) {
    var img = pad;
    if (img) { var r0 = pad.getBoundingClientRect();
      img.style.transform = 'translate(' + ((e.clientX-r0.left)/r0.width-.5)*10 + '%,' + ((e.clientY-r0.top)/r0.height-.5)*10 + '%) scale(.97)'; }
    setTimeout(function(){ if (img) img.style.transform=''; }, 180);
    var r = pad.getBoundingClientRect();
    var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    if (Math.abs(dx) < 10 && Math.abs(dy) < 10) { confirm(); return; }
    if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1, 0);
    else move(0, dy > 0 ? 1 : -1);
  });
  document.addEventListener('keydown', function (e) {
    var k = e.key.toLowerCase();
    if (e.key === 'ArrowUp') move(0, -1);
    else if (e.key === 'ArrowDown') move(0, 1);
    else if (e.key === 'ArrowLeft') move(-1, 0);
    else if (e.key === 'ArrowRight') move(1, 0);
    else if (e.key === 'Enter') confirm();
    else if (e.key === 'Escape') back();
    else if ('abcd'.indexOf(k) >= 0 && !e.metaKey && !e.ctrlKey) press(k);
    else return;
    e.preventDefault();
  });
  view.addEventListener('click', function () { setTimeout(function () {
    if (focused && items().indexOf(focused) < 0) setFocus(items()[0]);
  }, 0); });
  setFocus(items()[0]);
})();
