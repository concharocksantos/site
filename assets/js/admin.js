(function () {
  'use strict';

  document.querySelectorAll('[data-confirm]').forEach(function (el) {
    el.addEventListener('submit', function (e) {
      var msg = el.getAttribute('data-confirm') || 'Confirmar ação?';
      if (!window.confirm(msg)) {
        e.preventDefault();
      }
    });
  });

  var sortableList = document.querySelector('[data-sortable-album]');
  if (sortableList) {
    var orderUrl = sortableList.getAttribute('data-order-url');
    var csrf = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

    function persistOrder() {
      var ids = Array.prototype.slice.call(sortableList.querySelectorAll('[data-item-id]'))
        .map(function (row) { return parseInt(row.getAttribute('data-item-id'), 10); });

      fetch(orderUrl, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrf,
          'Accept': 'application/json'
        },
        body: JSON.stringify({ order: ids })
      }).then(function (res) {
        if (!res.ok) throw new Error('Falha ao salvar ordenação');
      }).catch(function () {
        window.alert('Não foi possível salvar a nova ordem.');
      });
    }

    sortableList.addEventListener('click', function (e) {
      var up = e.target.closest('[data-move-up]');
      var down = e.target.closest('[data-move-down]');
      if (!up && !down) return;
      var row = e.target.closest('[data-item-id]');
      if (!row) return;
      if (up && row.previousElementSibling) {
        row.parentNode.insertBefore(row, row.previousElementSibling);
        persistOrder();
      } else if (down && row.nextElementSibling) {
        row.parentNode.insertBefore(row.nextElementSibling, row);
        persistOrder();
      }
    });
  }
})();
