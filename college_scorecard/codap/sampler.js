// Pure helpers for the CODAP plugin: CSV parsing, column typing and seeded sampling.
(function (root) {
  "use strict";

  // RFC 4180 CSV parser: handles quoted fields, doubled quotes and line breaks inside quotes.
  function parseCsv(text) {
    var rows = [], row = [], field = "", inQuotes = false, i = 0, c;
    if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
    while (i < text.length) {
      c = text[i];
      if (inQuotes) {
        if (c === '"') {
          if (text[i + 1] === '"') { field += '"'; i += 2; continue; }
          inQuotes = false;
        } else field += c;
      } else if (c === '"') inQuotes = true;
      else if (c === ",") { row.push(field); field = ""; }
      else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        row.push(field); field = "";
        if (row.length > 1 || row[0] !== "") rows.push(row);
        row = [];
      } else field += c;
      i++;
    }
    if (field !== "" || row.length) { row.push(field); rows.push(row); }
    return { header: rows[0] || [], rows: rows.slice(1) };
  }

  var NUMBER = /^-?(\d+\.?\d*|\.\d+)([eE][-+]?\d+)?$/;
  var ID_NAME = /(^|_)(id|fips|code|serialno|unitid|opeid\d*|geoid|zip)$/i;

  // A column is numeric when every filled cell is a number, no cell has a leading zero
  // (codes such as 06085), and its name does not look like an identifier.
  function columnTypes(header, rows) {
    return header.map(function (name, j) {
      if (ID_NAME.test(name)) return "categorical";
      var seen = false;
      for (var r = 0; r < rows.length; r++) {
        var v = rows[r][j];
        if (v === undefined || v === "") continue;
        seen = true;
        if (!NUMBER.test(v) || /^-?0\d/.test(v)) return "categorical";
      }
      return seen ? "numeric" : "categorical";
    });
  }

  // Small seeded random number generator (mulberry32): same seed, same sequence.
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Simple random sample of n row indexes without replacement, in the original row order.
  function sampleIndexes(total, n, seed) {
    n = Math.min(n, total);
    var idx = new Array(total), rand = rng(seed), i, j, tmp;
    for (i = 0; i < total; i++) idx[i] = i;
    for (i = 0; i < n; i++) {
      j = i + Math.floor(rand() * (total - i));
      tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp;
    }
    return idx.slice(0, n).sort(function (x, y) { return x - y; });
  }

  function toItems(header, types, rows, indexes) {
    return indexes.map(function (r) {
      var item = {};
      header.forEach(function (name, j) {
        var v = rows[r][j];
        item[name] = (v === undefined || v === "") ? "" : (types[j] === "numeric" ? Number(v) : v);
      });
      return item;
    });
  }

  function toCsv(header, items) {
    function q(v) { v = String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
    return [header.map(q).join(",")].concat(items.map(function (it) {
      return header.map(function (h) { return q(it[h]); }).join(",");
    })).join("\n") + "\n";
  }

  var api = { parseCsv: parseCsv, columnTypes: columnTypes, sampleIndexes: sampleIndexes, toItems: toItems, toCsv: toCsv };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Sampler = api;
})(this);
