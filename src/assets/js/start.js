// Runs before the page is drawn, so the phone menu starts closed and the page doesn't jump.
// If the main script can't load, the class comes off again and every menu link shows.
(function () {
  'use strict';
  var root = document.documentElement;
  root.classList.add('js');
  window.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'SCRIPT') root.classList.remove('js');
  }, true);
})();
