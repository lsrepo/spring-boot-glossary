(function () {
  var search = document.getElementById('search');
  var entries = Array.prototype.slice.call(document.querySelectorAll('.term-entry'));
  var visibleCount = document.getElementById('visible-count');

  search.addEventListener('input', function () {
    var query = search.value.trim().toLowerCase();
    var visible = 0;
    entries.forEach(function (entry) {
      var matches = !query || entry.dataset.term.indexOf(query) !== -1 ||
        entry.textContent.toLowerCase().indexOf(query) !== -1;
      entry.classList.toggle('hidden', !matches);
      if (matches) visible++;
    });
    visibleCount.textContent = visible;
  });
})();
