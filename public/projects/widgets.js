// Report pages: the Brownlow player lookup, the arbitrage calculator (D48) and keyboard scrolling for wide tables.
// Each page arrives with a worked example already in the HTML; this only redraws it as you type.
(function () {
  'use strict';

  function el(tag, text, attrs) {
    var node = document.createElement(tag);
    if (text != null) node.textContent = text;
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  function row(tag, label, cells, scope) {
    // Roles are spelled out because the season tables change display on phones, which can drop the built-in ones.
    var tr = el('tr', null, { role: 'row' });
    tr.appendChild(el('th', label, { scope: scope, role: scope === 'col' ? 'columnheader' : 'rowheader' }));
    cells.forEach(function (c) { tr.appendChild(el(tag, c, tag === 'th' ? { scope: 'col', role: 'columnheader' } : { role: 'cell' })); });
    return tr;
  }

  // DataTables' sideways-scrolling areas can't be reached by keyboard in every browser until they take focus.
  window.addEventListener('load', function () {
    document.querySelectorAll('.cd-report .dataTable, .cd-report .dataTables_scroll, .cd-report .dataTables_scrollBody, .cd-report pre').forEach(function (box) {
      if (box.scrollWidth > box.clientWidth + 1 || box.scrollHeight > box.clientHeight + 1) box.setAttribute('tabindex', '0');
    });
  });

  var lookup = document.getElementById('cd-lookup');
  if (lookup) {
    var votes = JSON.parse(document.getElementById('cd-lookup-data').textContent);
    var years = Object.keys(votes);
    var fold = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase().trim(); };
    var names = Array.from(new Set([].concat.apply([], years.map(function (y) { return Object.keys(votes[y]); })))).sort();
    var out = document.getElementById('cd-lookup-result');
    var input = lookup.elements.player;

    var draw = function (name) {
      var table = el('table', null, { class: 'cd-grid cd-grid--seasons', role: 'table' });
      var head = el('thead', null, { role: 'rowgroup' });
      var body = el('tbody', null, { role: 'rowgroup' });
      var cell = function (i) { return years.map(function (y) { return votes[y][name] ? votes[y][name][i] : '–'; }); };
      head.appendChild(row('th', name, years, 'col'));
      body.appendChild(row('td', 'Predicted', cell(0), 'row'));
      body.appendChild(row('td', 'Actual', cell(1), 'row'));
      table.append(head, body);
      out.replaceChildren(table);
    };
    var search = function () {
      var q = fold(input.value);
      if (!q) return out.replaceChildren(el('p', 'Type a player’s name.'));
      var exact = names.filter(function (n) { return fold(n) === q; });
      var hits = exact.length ? exact : names.filter(function (n) { return fold(n).includes(q); });
      if (hits.length === 1) return draw(hits[0]);
      if (!hits.length) return out.replaceChildren(el('p', 'No votes predicted or polled for that name in these seasons.'));
      var some = hits.slice(0, 5).join(', ') + (hits.length > 5 ? ' and ' + (hits.length - 5) + ' more' : '');
      out.replaceChildren(el('p', hits.length + ' players match: ' + some + '.'));
    };
    input.addEventListener('input', search);
    input.addEventListener('focus', function () { input.select(); });
    lookup.addEventListener('submit', function (e) { e.preventDefault(); search(); });
  }

  var calc = document.getElementById('cd-calc');
  if (calc) {
    var result = document.getElementById('cd-calc-result');
    var num = function (name) { return parseFloat(calc.elements[name].value.replace(/[$,\s]/g, '')); };
    var money = function (n) { return '$' + n.toFixed(2); };
    var update = function () {
      var a = num('a'), b = num('b'), total = num('total');
      if (!(a > 1 && b > 1 && total > 0)) {
        return result.replaceChildren(el('p', 'Enter two decimal odds above 1.00 and an amount to stake.'));
      }
      var book = 1 / a + 1 / b;
      var onA = total / a / book;
      var profit = total / book - total;
      var verdict = Math.abs(profit) < 0.005 ? 'Break even' : profit > 0 ? 'Guaranteed profit' : 'Guaranteed loss';
      var list = el('dl', null, { class: 'cd-metrics' });
      [
        ['Combined book (under 100% is an arbitrage)', (100 * book).toFixed(2) + '%'],
        ['Stake on the first team', money(onA)],
        ['Stake on the second team', money(total - onA)],
        ['Paid back, whoever wins', money(total / book)],
        [verdict, money(Math.abs(profit)) + ' (' + (100 * Math.abs(profit) / total).toFixed(2) + '%)'],
      ].forEach(function (pair) {
        var item = el('div', null, { class: 'cd-metric' });
        item.append(el('dt', pair[0]), el('dd', pair[1]));
        list.appendChild(item);
      });
      result.replaceChildren(list);
    };
    calc.addEventListener('input', update);
    calc.addEventListener('submit', function (e) { e.preventDefault(); update(); });
  }
})();
