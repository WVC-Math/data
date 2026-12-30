// NHANES plugin for CODAP. Reads the CSV files and data dictionaries in nhanes/data and
// sends the chosen variables and people to a CODAP table.
(function () {
  "use strict";

  // ---- Settings --------------------------------------------------------------------------
  // The data is read straight from the main branch, so it is current as soon as the yearly
  // GitHub Action saves new files. For testing, add ?base=https://example.org/nhanes/
  var BASE = new URLSearchParams(location.search).get("base") ||
             "https://raw.githubusercontent.com/WVC-Math/data/main/nhanes/";
  if (!/\/$/.test(BASE)) BASE += "/";
  var GROUPS = [
    { key: "adults", title: "Core variables" },
    { key: "demographics", title: "Demographics" },
    { key: "body_measures", title: "Body measures" },
    { key: "exam_lab", title: "Exam and lab" },
    { key: "diet_questionnaire", title: "Diet and questionnaires" }
  ];
  var FALLBACK_YEAR = "2023";
  var CHUNK = 500;

  // ---- State -----------------------------------------------------------------------------
  var years = [FALLBACK_YEAR];
  var year = null;
  var vars = {};         // group key -> [{ name, numeric, description }]
  var chosen = {};       // variable name -> true
  var files = {};        // "group_year" -> promise of { col: {name: index}, byId: {id: row}, rows }
  var ready = false, sending = false, refreshToken = 0;

  var $ = function (id) { return document.getElementById(id); };
  var inCodap = window.parent !== window;
  var phone = null;
  function fmt(n) { return n.toLocaleString("en-US"); }
  function people(n) { return fmt(n) + (n === 1 ? " person" : " people"); }
  function status(text, kind) { $("status").textContent = text; $("status").className = kind || ""; }

  // ---- Reading the data ------------------------------------------------------------------
  function getText(path) {
    return fetch(BASE + path, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("could not read " + path + " (HTTP " + r.status + ")");
      return r.text();
    });
  }

  // The nhanes README lists every CSV file, and the yearly Action keeps that list current.
  function findYears() {
    return getText("README.md").then(function (text) {
      var have = {}, m, re = /nhanes_([a-z_]+)_(\d{4})\.csv/g;
      while ((m = re.exec(text))) { (have[m[2]] = have[m[2]] || {})[m[1]] = true; }
      var found = Object.keys(have).filter(function (y) {
        return GROUPS.every(function (g) { return have[y][g.key]; });
      }).sort().reverse();
      if (found.length) years = found;
    }).catch(function () { /* keep the fallback year */ });
  }

  // Names, types and meanings come from the table in each data dictionary.
  function parseDictionary(text) {
    var out = [];
    text.split(/\r?\n/).forEach(function (line) {
      var cells = line.split("|").map(function (c) { return c.trim(); });
      var m = /^`(\w+)`$/.exec(cells[1] || "");
      if (m && cells.length > 4) out.push({ name: m[1], numeric: /^quantitative/i.test(cells[2]), description: cells[3] });
    });
    if (!out.length) throw new Error("a data dictionary has no variable list");
    return out;
  }

  function loadVariables(y) {
    return Promise.all(GROUPS.map(function (g) {
      return getText("data/nhanes_" + g.key + "_" + y + "_dictionary.md").then(parseDictionary);
    })).then(function (lists) {
      var core = {}, out = {};
      lists[0].forEach(function (v) { core[v.name] = true; });
      GROUPS.forEach(function (g, i) {
        out[g.key] = lists[i].filter(function (v) { return v.name !== "id" && (i === 0 || !core[v.name]); });
      });
      return out;
    });
  }

  function loadFile(group, y) {
    var key = group + "_" + y;
    if (!files[key]) {
      files[key] = getText("data/nhanes_" + key + ".csv").then(function (text) {
        var csv = Sampler.parseCsv(text), col = {}, byId = {};
        csv.header.forEach(function (h, j) { col[h] = j; });
        if (!("id" in col)) throw new Error("nhanes_" + key + ".csv has no id column");
        csv.rows.forEach(function (r) { byId[r[col.id]] = r; });
        return { col: col, byId: byId, rows: csv.rows };
      });
      files[key].catch(function () { delete files[key]; });   // allow another try
    }
    return files[key];
  }

  // ---- The selection ---------------------------------------------------------------------
  function chosenVars() {
    var list = [];
    GROUPS.forEach(function (g) {
      (vars[g.key] || []).forEach(function (v) {
        if (chosen[v.name]) list.push({ name: v.name, numeric: v.numeric, description: v.description, group: g.key });
      });
    });
    return list;
  }

  // Resolves to { vars, pool }, where pool holds one row of text values per person who fits.
  function buildPool() {
    var y = year, list = chosenVars(), need = { adults: true };
    var sex = $("sex").value, age = $("ageGroup").value, complete = $("complete").checked;
    list.forEach(function (v) { need[v.group] = true; });
    var keys = Object.keys(need);
    return Promise.all(keys.map(function (k) { return loadFile(k, y); })).then(function (loaded) {
      var data = {};
      keys.forEach(function (k, i) { data[k] = loaded[i]; });
      list.forEach(function (v) {
        if (!(v.name in data[v.group].col)) throw new Error(v.name + " is missing from its CSV file");
      });
      var core = data.adults, pool = [];
      core.rows.forEach(function (r) {
        if (sex && r[core.col.sex] !== sex) return;
        if (age && r[core.col.age_group] !== age) return;
        var id = r[core.col.id];
        var values = list.map(function (v) {
          var row = data[v.group].byId[id], value = row && row[data[v.group].col[v.name]];
          return value === undefined ? "" : value;
        });
        if (complete && values.indexOf("") >= 0) return;
        pool.push([id].concat(values));
      });
      return { vars: list, pool: pool, year: y };
    });
  }

  function wholeNumber(id) {
    var text = $(id).value.trim();
    return /^\d+$/.test(text) && Number(text) >= 1 && Number(text) <= 4294967295 ? Number(text) : null;
  }

  function draw() {
    var sampling = $("howSample").checked, n = wholeNumber("size"), seed = wholeNumber("seed");
    if (!chosenVars().length) return Promise.reject(new Error("Choose at least one variable."));
    if (sampling && n === null) return Promise.reject(new Error("Sample size must be a whole number, 1 or more."));
    if (sampling && seed === null) return Promise.reject(new Error("Seed must be a whole number, 1 or more."));
    return buildPool().then(function (s) {
      var total = s.pool.length;
      if (!total) throw new Error("Nobody fits these choices.");
      if (sampling && n > total) throw new Error("Only " + people(total) + " fit these choices. Use a smaller sample size.");
      s.rows = sampling ? Sampler.sampleIndexes(total, n, seed).map(function (i) { return s.pool[i]; }) : s.pool;
      s.names = ["id"].concat(s.vars.map(function (v) { return v.name; }));
      s.items = s.rows.map(function (r) {
        var item = {};
        s.names.forEach(function (name, j) {
          item[name] = r[j] !== "" && j > 0 && s.vars[j - 1].numeric ? Number(r[j]) : r[j];
        });
        return item;
      });
      var who = [$("sex").value, $("ageGroup").value].filter(Boolean).join(", ");
      s.summary = sampling
        ? "Random sample of " + fmt(n) + " from " + people(total) + (who ? " (" + who + ")" : "") + ", seed " + seed
        : "All " + people(total) + (who ? " (" + who + ")" : "");
      return s;
    });
  }

  // ---- The form --------------------------------------------------------------------------
  function el(tag, props, children) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) { e[k] = props[k]; });
    (children || []).forEach(function (c) { e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }

  function showGroupCount(g) {
    var all = vars[g.key], n = all.filter(function (v) { return chosen[v.name]; }).length;
    $("n_" + g.key).textContent = n + " of " + all.length;
  }

  function buildGroups() {
    var open = {};
    document.querySelectorAll("details.group[open]").forEach(function (d) { open[d.id] = true; });
    var first = !document.querySelector("details.group");
    $("groups").textContent = "";
    GROUPS.forEach(function (g, i) {
      var boxes = [];
      function setAll(on) {
        vars[g.key].forEach(function (v) { if (on) chosen[v.name] = true; else delete chosen[v.name]; });
        boxes.forEach(function (b) { b.checked = on; });
        showGroupCount(g); refresh();
      }
      var allButton = el("button", { className: "link", type: "button", textContent: "Choose all" });
      var noneButton = el("button", { className: "link", type: "button", textContent: "Clear" });
      allButton.setAttribute("aria-label", "Choose all: " + g.title);
      noneButton.setAttribute("aria-label", "Clear: " + g.title);
      allButton.onclick = function () { setAll(true); };
      noneButton.onclick = function () { setAll(false); };
      var body = el("div", { className: "vars" }, [el("div", { className: "links" }, [allButton, noneButton])]);
      vars[g.key].forEach(function (v) {
        var box = el("input", { type: "checkbox", checked: !!chosen[v.name], value: v.name });
        box.onchange = function () {
          if (box.checked) chosen[v.name] = true; else delete chosen[v.name];
          showGroupCount(g); refresh();
        };
        boxes.push(box);
        body.appendChild(el("label", { className: "check" }, [box, el("span", {}, [
          el("b", { textContent: v.name }), v.numeric ? "" : " (categorical)",
          el("span", { className: "hint", textContent: v.description })])]));
      });
      var details = el("details", { className: "group", id: "g_" + g.key }, [
        el("summary", {}, [g.title, el("span", { className: "n", id: "n_" + g.key })]), body]);
      details.open = first ? i === 0 : !!open["g_" + g.key];
      $("groups").appendChild(details);
      showGroupCount(g);
    });
  }

  function fillSelect(id, values, keep) {
    var s = $(id);
    while (s.options.length > 1) s.remove(1);
    values.forEach(function (v) { s.add(new Option(v, v)); });
    s.value = values.indexOf(keep) >= 0 ? keep : "";
  }

  function setButtons(ok) {
    var on = ok && ready && !sending;
    $("send").disabled = $("again").disabled = !(on && inCodap);
    $("download").disabled = !on;
    $("again").hidden = !$("howSample").checked;
  }

  // Update the count line after any change. Only the latest change is allowed to write.
  function refresh() {
    var token = ++refreshToken;
    $("sampleRow").style.opacity = $("howSample").checked ? 1 : 0.5;
    if (!ready) return Promise.resolve();
    setButtons(false);
    return draw().then(function (s) {
      if (token !== refreshToken) return;
      $("count").textContent = s.summary + ". " + (s.vars.length === 1 ? "1 variable." : s.vars.length + " variables.");
      setButtons(true);
    }).catch(function (e) {
      if (token !== refreshToken) return;
      $("count").textContent = e.message;
      setButtons(false);
    });
  }

  function useYear(y, form) {
    ready = false; setButtons(false);
    $("count").textContent = "Loading…";
    return Promise.all([loadVariables(y), loadFile("adults", y)]).then(function (r) {
      vars = r[0]; year = y;
      if (form && form.vars) { chosen = {}; form.vars.forEach(function (n) { chosen[n] = true; }); }
      else if (!Object.keys(chosen).length) vars.adults.forEach(function (v) { chosen[v.name] = true; });
      var core = r[1];
      function values(name) {
        var seen = {};
        core.rows.forEach(function (row) { seen[row[core.col[name]]] = true; });
        return Object.keys(seen).filter(Boolean).sort();
      }
      fillSelect("sex", values("sex"), form ? form.sex : $("sex").value);
      fillSelect("ageGroup", values("age_group"), form ? form.ageGroup : $("ageGroup").value);
      buildGroups();
      ready = true;
      return refresh();
    }).catch(function (e) {
      $("count").textContent = "The data could not be loaded.";
      status("Check the internet connection and open the plugin again. Details: " + e.message + ".", "err");
    });
  }

  // ---- Saving the choices inside the CODAP document ----------------------------------------
  function getForm() {
    return { year: year, vars: Object.keys(chosen), sex: $("sex").value, ageGroup: $("ageGroup").value,
             complete: $("complete").checked, all: $("howAll").checked, size: $("size").value,
             seed: $("seed").value, newTable: $("newTable").checked };
  }
  function setSimpleFields(f) {
    $("complete").checked = !!f.complete;
    $("howAll").checked = !!f.all; $("howSample").checked = !f.all;
    if (f.size) $("size").value = f.size;
    if (f.seed) $("seed").value = f.seed;
    $("newTable").checked = !!f.newTable;
  }

  // ---- Talking to CODAP --------------------------------------------------------------------
  // iframe-phone calls back with an error after 2 seconds and again when the real reply
  // arrives, so the early call is ignored and we wait up to 60 seconds.
  function codap(action, resource, values) {
    return new Promise(function (resolve, reject) {
      var done = false, message = { action: action, resource: resource };
      if (values !== undefined) message.values = values;
      var timer = setTimeout(function () {
        if (!done) { done = true; reject(new Error("CODAP did not answer")); }
      }, 60000);
      phone.call(message, function (reply, err) {
        if (done || err) return;
        done = true; clearTimeout(timer); resolve(reply || { success: false });
      });
    });
  }
  function must(what) {
    return function (reply) {
      if (!reply.success) throw new Error("CODAP could not " + what);
      return reply;
    };
  }

  function connect() {
    if (!inCodap) {
      $("standalone").hidden = false;
      $("codapLink").href = "https://codap.concord.org/app/?di=" + location.href;
      return Promise.resolve(null);
    }
    phone = new iframePhone.IframePhoneRpcEndpoint(function (request, respond) {
      if (request && request.action === "get" && request.resource === "interactiveState") {
        respond({ success: true, values: ready ? getForm() : (saved || {}) });
      } else respond({ success: true });
    }, "data-interactive", window.parent);
    var saved = null;
    return codap("update", "interactiveFrame", {
      name: "NHANES Health Data", title: "NHANES Health Data", version: "1.0",
      dimensions: { width: 370, height: 640 }
    }).then(function () { return codap("get", "interactiveFrame"); }).then(function (reply) {
      var state = reply.values && reply.values.savedState;
      saved = state && state.vars ? state : null;
      return saved;
    }).catch(function () {
      status("CODAP did not answer. Close the plugin and open it again.", "err");
      return null;
    });
  }

  // Find a table this plugin made earlier with the same variables. Columns that students
  // added themselves are ignored.
  function findTable(s) {
    var known = { id: true };
    GROUPS.forEach(function (g) { vars[g.key].forEach(function (v) { known[v.name] = true; }); });
    var want = s.names.slice().sort().join();
    var info = { match: null, used: {} };
    return codap("get", "dataContextList").then(must("list its tables")).then(function (reply) {
      var ours = [];
      (reply.values || []).forEach(function (c) {
        info.used[c.name] = true;
        if (new RegExp("^NHANES_" + s.year + "(_\\d+)?$").test(c.name)) ours.push(c.name);
      });
      return ours.reduce(function (p, name) {
        return p.then(function () { return codap("get", "dataContext[" + name + "]"); }).then(function (r) {
          var have = [];
          ((r.values && r.values.collections) || []).forEach(function (c) {
            (c.attrs || []).forEach(function (a) { if (known[a.name]) have.push(a.name); });
          });
          if (have.sort().join() === want) info.match = name;   // the newest match wins
        });
      }, Promise.resolve());
    }).then(function () { return info; });
  }

  function createTable(s, used) {
    var name = "NHANES_" + s.year, k = 1;
    while (used[name]) name = "NHANES_" + s.year + "_" + (++k);
    var attrs = [{ name: "id", type: "categorical", description: "Participant number. Not a measurement." }];
    s.vars.forEach(function (v, j) {
      var a = { name: v.name, type: v.numeric ? "numeric" : "categorical", description: v.description };
      if (v.numeric) {
        a.precision = s.pool.reduce(function (most, r) {
          var dot = r[j + 1].indexOf(".");
          return dot < 0 ? most : Math.max(most, r[j + 1].length - dot - 1);
        }, 0);
      }
      attrs.push(a);
    });
    return codap("create", "dataContext", {
      name: name, title: "NHANES " + s.year + (k > 1 ? " (" + k + ")" : ""), description: s.summary,
      collections: [{ name: "People", title: "People", labels: { singleCase: "person", pluralCase: "people" }, attrs: attrs }]
    }).then(must("create the table")).then(function () { return name; });
  }

  function send() {
    if (sending) return;
    sending = true; setButtons(false);
    status("Preparing…");
    var refilled = false;
    draw().then(function (s) {
      return findTable(s).then(function (info) {
        if (info.match && !$("newTable").checked) {
          refilled = true;
          return codap("delete", "dataContext[" + info.match + "].allCases").then(must("empty the table"))
            .then(function () { return codap("update", "dataContext[" + info.match + "]", { description: s.summary }); })
            .then(function () { return info.match; });
        }
        return createTable(s, info.used);
      }).then(function (name) {
        var p = Promise.resolve();
        for (var i = 0; i < s.items.length; i += CHUNK) (function (i) {
          p = p.then(function () {
            status("Sending " + fmt(Math.min(i + CHUNK, s.items.length)) + " of " + fmt(s.items.length) + "…");
            return codap("create", "dataContext[" + name + "].item", s.items.slice(i, i + CHUNK)).then(must("add the rows"));
          });
        })(i);
        return p.then(function () {
          return codap("create", "component", { type: "caseTable", dataContext: name });   // opens it, or brings it forward
        });
      }).then(function () {
        status((refilled ? "Table refilled. " : "New table made. ") + s.summary + ".", "ok");
      });
    }).catch(function (e) {
      status(e.message.replace(/\.?$/, "."), "err");
    }).then(function () { sending = false; return refresh(); });
  }

  function download() {
    draw().then(function (s) {
      var a = el("a", { href: URL.createObjectURL(new Blob([Sampler.toCsv(s.names, s.items)], { type: "text/csv" })),
                        download: "nhanes_" + s.year + "_selection.csv" });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      status("Downloaded " + a.download + ". " + s.summary + ".", "ok");
    }).catch(function (e) { status(e.message, "err"); });
  }

  // ---- Start ---------------------------------------------------------------------------------
  ["sex", "ageGroup", "complete", "howSample", "howAll"].forEach(function (id) { $(id).addEventListener("change", refresh); });
  ["size", "seed"].forEach(function (id) { $(id).addEventListener("input", refresh); });
  $("cycle").addEventListener("change", function () { useYear($("cycle").value); });
  $("send").addEventListener("click", send);
  $("again").addEventListener("click", function () {
    $("seed").value = 1 + Math.floor(Math.random() * 99999);
    send();
  });
  $("download").addEventListener("click", download);

  Promise.all([connect(), findYears()]).then(function (r) {
    var form = r[0];
    if (form) setSimpleFields(form);
    years.forEach(function (y) { $("cycle").add(new Option((y - 2) + " to " + y, y)); });
    var y = form && years.indexOf(form.year) >= 0 ? form.year : years[0];
    $("cycle").value = y;
    $("cycleBox").hidden = years.length < 2;
    return useYear(y, form);
  });
})();
