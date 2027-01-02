// College Scorecard plugin for CODAP. Reads the CSV files in college_scorecard/data and sends
// the chosen variables and colleges to a CODAP table. Based on the NHANES plugin in this repository.
(function () {
  "use strict";

  // ---- Settings --------------------------------------------------------------------------
  // The data is read straight from the main branch, so it is current as soon as the summer
  // GitHub Action saves new files. For testing, add ?base=https://example.org/college_scorecard/
  var BASE = new URLSearchParams(location.search).get("base") ||
             "https://raw.githubusercontent.com/WVC-Math/data/main/college_scorecard/";
  if (!/\/$/.test(BASE)) BASE += "/";
  var UNITS = {
    campuses: { files: { "class": "campuses", all: "all_colleges" }, label: "campus", one: "campus", many: "campuses", title: "Campuses" },
    colleges: { files: { "class": "one_row_per_college", all: "one_row_per_college_all_types" }, label: "college", one: "college", many: "colleges", title: "Colleges" }
  };
  var GROUPS = [
    { key: "measures", title: "Numbers" },
    { key: "categories", title: "Categories" },
    { key: "labels", title: "Labels and ID numbers" }
  ];
  var DEFAULTS = ["undergrads", "grad_rate", "control", "region"];
  var LABELS = ["city", "unitid", "main_unitid", "college_id"];
  var ABOUT = {
    city: "City of the campus.",
    state: "State, as a two-letter postal code.",
    control: "Who runs the college: public, private nonprofit or private for-profit.",
    highest_degree: "Highest type of award given. Graduate means master's or doctoral degrees.",
    region: "Region of the U.S.",
    setting: "City, suburb, town or rural.",
    campuses: "Number of campuses that belong to the college.",
    undergrads: "Undergraduates seeking a degree or certificate.",
    grad_rate: "Percent of full-time, first-time students who finished: within 6 years for a 4-year degree, 3 years for a 2-year degree.",
    retention_rate: "Percent of full-time, first-time students who came back for a second year.",
    admission_rate: "Percent of applicants who were admitted.",
    pell_percent: "Percent of undergraduates with a Pell Grant, a federal grant for lower-income students.",
    in_state_tuition: "Published yearly tuition and fees for in-state students, in dollars, before financial aid.",
    students_per_faculty: "Undergraduates per instructional faculty member.",
    earnings_10yr_after_start: "Median yearly earnings in dollars, 10 years after starting college. Students with federal aid only.",
    earnings_4yr_after_degree: "Median yearly earnings in dollars of graduates, 4 years after finishing. Students with federal aid only.",
    median_debt: "Median federal student loan debt in dollars of borrowers who finished.",
    grad_cohort: "Number of students the graduation rate is based on.",
    main_degree: "Type of undergraduate award given most often.",
    online_only: "Whether the college teaches only online.",
    unitid: "Federal ID number of the campus. Not a measurement.",
    main_unitid: "Federal ID number of the main campus. Not a measurement.",
    college_id: "Federal ID number of the college. Not a measurement."
  };
  var FALLBACK_YEAR = "2026";
  var CHUNK = 500;

  // ---- State -----------------------------------------------------------------------------
  var years = [FALLBACK_YEAR];
  var year = null;
  var vars = {};         // group key -> [{ name, numeric, description }]
  var chosen = {};       // variable name -> true
  var files = {};        // "name_year" -> promise of { header, col: {name: index}, types, rows }
  var ready = false, sending = false, refreshToken = 0, fileToken = 0;

  var $ = function (id) { return document.getElementById(id); };
  var inCodap = window.parent !== window;
  var phone = null;
  function fmt(n) { return n.toLocaleString("en-US"); }
  function unit() { return UNITS[$("unit").value]; }
  function count(n) { return fmt(n) + " " + (n === 1 ? unit().one : unit().many); }
  function status(text, kind) { $("status").textContent = text; $("status").className = kind || ""; }

  // ---- Reading the data ------------------------------------------------------------------
  function getText(path) {
    return fetch(BASE + path, { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("could not read " + path + " (HTTP " + r.status + ")");
      return r.text();
    });
  }

  // scorecard_releases.json has one entry per year, and the summer Action keeps it current.
  function findYears() {
    return getText("data/scorecard_releases.json").then(function (text) {
      var found = Object.keys(JSON.parse(text)).filter(function (y) { return /^\d{4}$/.test(y); }).sort().reverse();
      if (found.length) years = found;
    }).catch(function () { /* keep the fallback year */ });
  }

  function loadFile() {
    var key = unit().files[$("types").value] + "_" + year;
    if (!files[key]) {
      files[key] = getText("data/scorecard_" + key + ".csv").then(function (text) {
        var csv = Sampler.parseCsv(text), col = {};
        csv.header.forEach(function (h, j) { col[h] = j; });
        return { header: csv.header, col: col, rows: csv.rows, types: Sampler.columnTypes(csv.header, csv.rows) };
      });
      files[key].catch(function () { delete files[key]; });   // allow another try
    }
    return files[key];
  }

  // Sort the columns of a file into the groups on the form. The name of the college is always sent.
  function listVariables(file) {
    var out = { measures: [], categories: [], labels: [] };
    file.header.forEach(function (name, j) {
      if (name === unit().label) return;
      var numeric = file.types[j] === "numeric";
      var group = LABELS.indexOf(name) >= 0 ? "labels" : numeric ? "measures" : "categories";
      out[group].push({ name: name, numeric: numeric && group === "measures", description: ABOUT[name] || "" });
    });
    return out;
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

  function filters() { return { control: $("control").value, region: $("region").value, main_degree: $("degree").value }; }

  // Resolves to { vars, pool }, where pool holds one row of text values per college that fits.
  function buildPool() {
    var y = year, list = chosenVars(), want = filters(), complete = $("complete").checked, label = unit().label;
    return loadFile().then(function (data) {
      var pool = [];
      data.rows.forEach(function (r) {
        for (var f in want) if (want[f] && r[data.col[f]] !== want[f]) return;
        var values = list.map(function (v) { return r[data.col[v.name]] || ""; });
        if (complete && values.indexOf("") >= 0) return;
        pool.push([r[data.col[label]]].concat(values));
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
      if (!total) throw new Error("No " + unit().many + " fit these choices.");
      if (sampling && n > total) throw new Error("Only " + count(total) + (total === 1 ? " fits" : " fit") + " these choices. Use a smaller sample size.");
      s.rows = sampling ? Sampler.sampleIndexes(total, n, seed).map(function (i) { return s.pool[i]; }) : s.pool;
      s.names = [unit().label].concat(s.vars.map(function (v) { return v.name; }));
      s.items = s.rows.map(function (r) {
        var item = {};
        s.names.forEach(function (name, j) {
          item[name] = r[j] !== "" && j > 0 && s.vars[j - 1].numeric ? Number(r[j]) : r[j];
        });
        return item;
      });
      var f = filters(), who = [f.control, f.region, f.main_degree && "mainly " + f.main_degree].filter(Boolean).join(", ");
      if ($("types").value === "all") who = who ? "all types; " + who : "all types";
      s.summary = sampling
        ? "Random sample of " + fmt(n) + " from " + count(total) + (who ? " (" + who + ")" : "") + ", seed " + seed
        : "All " + count(total) + (who ? " (" + who + ")" : "");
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

  // Read the chosen file and fill in the form from it.
  function useFile(form) {
    var token = ++fileToken;
    ready = false; setButtons(false);
    $("count").textContent = "Loading…";
    return loadFile().then(function (file) {
      if (token !== fileToken) return;      // a later choice replaced this one
      vars = listVariables(file);
      if (form) { chosen = {}; form.vars.forEach(function (n) { chosen[n] = true; }); }
      else if (!Object.keys(chosen).length) DEFAULTS.forEach(function (n) { chosen[n] = true; });
      function values(name) {
        var seen = {};
        file.rows.forEach(function (row) { seen[row[file.col[name]]] = true; });
        return Object.keys(seen).filter(Boolean).sort();
      }
      var keep = form || getForm(), degrees = values("main_degree");
      fillSelect("control", values("control"), keep.control);
      fillSelect("region", values("region"), keep.region);
      fillSelect("degree", degrees, degrees.length > 1 ? keep.degree : "");
      $("degreeBox").hidden = degrees.length < 2;
      buildGroups();
      ready = true;
      return refresh();
    }).catch(function (e) {
      if (token !== fileToken) return;
      $("count").textContent = "The data could not be loaded.";
      status("Check the internet connection and open the plugin again. Details: " + e.message + ".", "err");
    });
  }

  // ---- Saving the choices inside the CODAP document ----------------------------------------
  function getForm() {
    return { year: year, unit: $("unit").value, types: $("types").value, vars: Object.keys(chosen),
             control: $("control").value, region: $("region").value, degree: $("degree").value,
             complete: $("complete").checked, all: $("howAll").checked, size: $("size").value,
             seed: $("seed").value, newTable: $("newTable").checked };
  }
  function setSimpleFields(f) {
    if (UNITS[f.unit]) $("unit").value = f.unit;
    $("types").value = f.types === "all" ? "all" : "class";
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
      name: "College Scorecard Data", title: "College Scorecard Data", version: "1.0",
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
    var known = {};
    known[unit().label] = true;
    GROUPS.forEach(function (g) { vars[g.key].forEach(function (v) { known[v.name] = true; }); });
    var want = s.names.slice().sort().join();
    var info = { match: null, used: {} };
    return codap("get", "dataContextList").then(must("list its tables")).then(function (reply) {
      var ours = [];
      (reply.values || []).forEach(function (c) {
        info.used[c.name] = true;
        if (new RegExp("^" + tableName(s) + "(_\\d+)?$").test(c.name)) ours.push(c.name);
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

  function tableName(s) { return "Scorecard_" + unit().many + "_" + s.year; }

  function createTable(s, used) {
    var name = tableName(s), k = 1;
    while (used[name]) name = tableName(s) + "_" + (++k);
    var attrs = [{ name: unit().label, type: "categorical", description: "Name of the " + unit().one + "." }];
    s.vars.forEach(function (v, j) {
      var a = { name: v.name, type: v.numeric ? "numeric" : "categorical", description: v.description };
      if (v.numeric) {
        a.precision = s.pool.reduce(function (most, r) {
          var text = r[j + 1] === "" ? "" : String(Number(r[j + 1])), dot = text.indexOf(".");
          return dot < 0 ? most : Math.max(most, text.length - dot - 1);
        }, 0);
      }
      attrs.push(a);
    });
    return codap("create", "dataContext", {
      name: name, title: "College Scorecard " + unit().many + " " + s.year + (k > 1 ? " (" + k + ")" : ""), description: s.summary,
      collections: [{ name: unit().title, title: unit().title, labels: { singleCase: unit().one, pluralCase: unit().many }, attrs: attrs }]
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
                        download: "scorecard_" + s.year + "_selection.csv" });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      status("Downloaded " + a.download + ". " + s.summary + ".", "ok");
    }).catch(function (e) { status(e.message, "err"); });
  }

  // ---- Start ---------------------------------------------------------------------------------
  ["control", "region", "degree", "complete", "howSample", "howAll"].forEach(function (id) { $(id).addEventListener("change", refresh); });
  ["size", "seed"].forEach(function (id) { $(id).addEventListener("input", refresh); });
  $("cycle").addEventListener("change", function () { year = $("cycle").value; useFile(); });
  ["unit", "types"].forEach(function (id) { $(id).addEventListener("change", function () { useFile(); }); });
  $("send").addEventListener("click", send);
  $("again").addEventListener("click", function () {
    $("seed").value = 1 + Math.floor(Math.random() * 99999);
    send();
  });
  $("download").addEventListener("click", download);

  Promise.all([connect(), findYears()]).then(function (r) {
    var form = r[0];
    if (form) setSimpleFields(form);
    years.forEach(function (y) { $("cycle").add(new Option(y, y)); });
    year = form && years.indexOf(form.year) >= 0 ? form.year : years[0];
    $("cycle").value = year;
    $("cycleBox").hidden = years.length < 2;
    return useFile(form);
  });
})();
