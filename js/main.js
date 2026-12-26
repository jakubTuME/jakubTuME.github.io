(function () {
  "use strict";

  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  var state = {
    activeCategory: "All",
    lastFocusedEl: null,
  };

  /* Helpers
     ====================================================================== */

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSafeHref(url) {
    if (!url || typeof url !== "string") return false;
    var trimmed = url.trim();
    if (!trimmed) return false;
    if (trimmed.indexOf("#") === 0) return true;
    if (/^(https?:|mailto:|assets\/|\.\/)/i.test(trimmed)) return true;
    return false;
  }

  function getTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }

  function setTheme(theme) {
    var next = theme === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (err) {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
    var toggle = document.getElementById("theme-toggle");
    if (toggle) {
      var isDark = next === "dark";
      toggle.setAttribute("aria-pressed", String(isDark));
      toggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  /* Technical SVG Schematics (fallback when project.image is empty)
     Uses theme CSS variables and avoids duplicate SVG IDs across cards/modal.
     ====================================================================== */

  function schematicGridBg() {
    var lines = [];
    for (var x = 40; x < 480; x += 40) {
      lines.push(
        '<line x1="' + x + '" y1="0" x2="' + x + '" y2="300" stroke="var(--schematic-grid)" stroke-width="1"/>'
      );
    }
    for (var y = 30; y < 300; y += 30) {
      lines.push(
        '<line x1="0" y1="' + y + '" x2="480" y2="' + y + '" stroke="var(--schematic-grid)" stroke-width="1"/>'
      );
    }
    // Corner crosshairs
    lines.push(
      '<path d="M16 24h16M24 16v16M448 276h16M456 268v16" stroke="var(--schematic-stroke)" stroke-opacity="0.28" stroke-width="1"/>'
    );
    return lines.join("");
  }

  function renderGearTeeth(cx, cy, rInner, rOuter, teeth, offsetDeg) {
    var pts = [];
    var step = (Math.PI * 2) / teeth;
    var offset = ((offsetDeg || 0) * Math.PI) / 180;
    for (var i = 0; i < teeth; i++) {
      var a0 = offset + i * step;
      var a1 = a0 + step * 0.22;
      var a2 = a0 + step * 0.42;
      var a3 = a0 + step * 0.64;
      pts.push((cx + Math.cos(a0) * rInner).toFixed(1) + "," + (cy + Math.sin(a0) * rInner).toFixed(1));
      pts.push((cx + Math.cos(a1) * rOuter).toFixed(1) + "," + (cy + Math.sin(a1) * rOuter).toFixed(1));
      pts.push((cx + Math.cos(a2) * rOuter).toFixed(1) + "," + (cy + Math.sin(a2) * rOuter).toFixed(1));
      pts.push((cx + Math.cos(a3) * rInner).toFixed(1) + "," + (cy + Math.sin(a3) * rInner).toFixed(1));
    }
    return pts.join(" ");
  }

  function schematicCaptions(left, right) {
    // Right caption stops short of the corner crosshair drawn by schematicGridBg().
    return (
      '<g font-family="JetBrains Mono, monospace" font-size="9">' +
      '<text x="24" y="284" fill="var(--schematic-stroke)" fill-opacity="0.7">' + escapeHtml(left) + "</text>" +
      '<text x="440" y="284" text-anchor="end" fill="var(--schematic-accent)">' + escapeHtml(right) + "</text>" +
      "</g>"
    );
  }

  // Diagonal weave lines clipped to a four-sided panel.
  // Corners: root leading/trailing edge, then tip leading/trailing edge.
  function renderWeaveHatch(rootLe, rootTe, tipLe, tipTe) {
    function point(u, v) {
      var x = (1 - v) * (rootLe[0] + u * (rootTe[0] - rootLe[0])) + v * (tipLe[0] + u * (tipTe[0] - tipLe[0]));
      var y = (1 - v) * (rootLe[1] + u * (rootTe[1] - rootLe[1])) + v * (tipLe[1] + u * (tipTe[1] - tipLe[1]));
      return x.toFixed(1) + " " + y.toFixed(1);
    }
    var d = "";
    for (var i = -9; i < 10; i++) {
      var c = i / 10;
      var v0 = Math.max(0, -c);
      var v1 = Math.min(1, 1 - c);
      d += "M" + point(c + v0, v0) + "L" + point(c + v1, v1);
      d += "M" + point(1 - c - v0, v0) + "L" + point(1 - c - v1, v1);
    }
    return '<path d="' + d + '" fill="none" stroke="var(--schematic-accent)" stroke-opacity="0.22" stroke-width="0.8"/>';
  }

  function renderSchematicSVG(type, label) {
    var title = escapeHtml(label || "Technical schematic");
    var grid = schematicGridBg();
    var body = "";

    if (type === "gearbox") {
      var sun = renderGearTeeth(240, 150, 22, 29, 10, 0);
      var pAngles = [-90, 30, 150];
      var planets = pAngles
        .map(function (deg) {
          var rad = (deg * Math.PI) / 180;
          var px = 240 + Math.cos(rad) * 58;
          var py = 150 + Math.sin(rad) * 58;
          var poly = renderGearTeeth(px, py, 24, 30, 12, deg * 0.5);
          return (
            '<polygon points="' + poly + '" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)" stroke-width="1.6"/>' +
            '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="10" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.5"/>' +
            '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="3" fill="var(--schematic-accent)"/>'
          );
        })
        .join("");

      body =
        // Centerlines
        '<line x1="90" y1="150" x2="390" y2="150" stroke="var(--schematic-stroke)" stroke-opacity="0.35" stroke-dasharray="10 5 2 5" stroke-width="1"/>' +
        '<line x1="240" y1="30" x2="240" y2="270" stroke="var(--schematic-stroke)" stroke-opacity="0.35" stroke-dasharray="10 5 2 5" stroke-width="1"/>' +
        // Outer housing & ring pitch
        '<circle cx="240" cy="150" r="104" fill="none" stroke="var(--schematic-stroke)" stroke-width="2.2"/>' +
        '<circle cx="240" cy="150" r="93" fill="none" stroke="var(--schematic-stroke)" stroke-opacity="0.6" stroke-dasharray="5 4" stroke-width="1.5"/>' +
        '<circle cx="240" cy="150" r="58" fill="none" stroke="var(--schematic-warm)" stroke-opacity="0.55" stroke-dasharray="4 4" stroke-width="1.2"/>' +
        // Planets
        planets +
        // Sun gear
        '<polygon points="' + sun + '" fill="var(--schematic-warm-fill)" stroke="var(--schematic-warm)" stroke-width="1.8"/>' +
        '<circle cx="240" cy="150" r="10" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.6"/>' +
        '<circle cx="240" cy="150" r="3.5" fill="var(--schematic-warm)"/>' +
        // Dimension callout
        '<line x1="344" y1="54" x2="388" y2="54" stroke="var(--schematic-stroke)" stroke-opacity="0.65" stroke-width="1"/>' +
        '<line x1="312" y1="78" x2="344" y2="54" stroke="var(--schematic-stroke)" stroke-opacity="0.65" stroke-width="1"/>' +
        '<text x="392" y="57" fill="var(--schematic-stroke)" font-family="JetBrains Mono, monospace" font-size="10">Ø68.0</text>' +
        '<text x="352" y="246" fill="var(--schematic-accent)" font-family="JetBrains Mono, monospace" font-size="10">i = 5:1</text>' +
        '<text x="48" y="246" fill="var(--schematic-stroke)" fill-opacity="0.7" font-family="JetBrains Mono, monospace" font-size="9">PLANETARY STAGE</text>';
    } else if (type === "rover") {
      body =
        // Ground datum
        '<line x1="48" y1="228" x2="432" y2="228" stroke="var(--schematic-stroke)" stroke-opacity="0.45" stroke-width="1.5"/>' +
        '<line x1="48" y1="234" x2="432" y2="234" stroke="var(--schematic-stroke)" stroke-opacity="0.2" stroke-dasharray="6 6" stroke-width="1"/>' +
        // Rear & front wheels
        '<g stroke="var(--schematic-stroke)" stroke-width="2">' +
        '<circle cx="144" cy="198" r="30" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)"/>' +
        '<circle cx="144" cy="198" r="14" fill="var(--schematic-bg)"/>' +
        '<circle cx="144" cy="198" r="4" fill="var(--schematic-accent)" stroke="none"/>' +
        '<circle cx="336" cy="198" r="30" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)"/>' +
        '<circle cx="336" cy="198" r="14" fill="var(--schematic-bg)"/>' +
        '<circle cx="336" cy="198" r="4" fill="var(--schematic-accent)" stroke="none"/>' +
        '</g>' +
        // Suspension / motor mount brackets
        '<path d="M144 198 L168 156 L312 156 L336 198" fill="none" stroke="var(--schematic-stroke)" stroke-width="2.2" stroke-linejoin="round"/>' +
        // Extrusion chassis deck
        '<rect x="112" y="138" width="256" height="22" rx="3" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="2"/>' +
        '<line x1="120" y1="149" x2="360" y2="149" stroke="var(--schematic-stroke)" stroke-opacity="0.35" stroke-dasharray="12 4" stroke-width="1"/>' +
        // Electronics & battery bay
        '<rect x="148" y="106" width="128" height="32" rx="2" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)" stroke-width="1.6"/>' +
        '<line x1="164" y1="122" x2="260" y2="122" stroke="var(--schematic-accent)" stroke-opacity="0.6" stroke-width="1"/>' +
        // Sensor mast & LiDAR
        '<rect x="296" y="74" width="12" height="64" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.8"/>' +
        '<rect x="282" y="56" width="40" height="18" rx="3" fill="var(--schematic-warm-fill)" stroke="var(--schematic-warm)" stroke-width="1.8"/>' +
        '<line x1="322" y1="65" x2="388" y2="45" stroke="var(--schematic-warm)" stroke-opacity="0.65" stroke-dasharray="4 3" stroke-width="1.2"/>' +
        '<line x1="322" y1="65" x2="394" y2="76" stroke="var(--schematic-warm)" stroke-opacity="0.65" stroke-dasharray="4 3" stroke-width="1.2"/>' +
        // Wheelbase dimension
        '<line x1="144" y1="246" x2="336" y2="246" stroke="var(--schematic-accent)" stroke-width="1.2"/>' +
        '<line x1="144" y1="238" x2="144" y2="252" stroke="var(--schematic-accent)" stroke-width="1"/>' +
        '<line x1="336" y1="238" x2="336" y2="252" stroke="var(--schematic-accent)" stroke-width="1"/>' +
        '<text x="208" y="261" fill="var(--schematic-accent)" font-family="JetBrains Mono, monospace" font-size="10">WB = 420 mm</text>' +
        '<text x="24" y="284" fill="var(--schematic-stroke)" fill-opacity="0.7" font-family="JetBrains Mono, monospace" font-size="9">SIDE ELEVATION // 2020 FRAME</text>';
    } else if (type === "heatsink") {
      var fins = [];
      for (var i = 0; i < 9; i++) {
        var fx = 112 + i * 30;
        var h = i % 2 === 0 ? 112 : 96;
        var fy = 198 - h;
        var fill = i >= 3 && i <= 5 ? "var(--schematic-warm-fill)" : "var(--schematic-accent-fill)";
        var stroke = i >= 3 && i <= 5 ? "var(--schematic-warm)" : "var(--schematic-accent)";
        fins.push(
          '<rect x="' + fx + '" y="' + fy + '" width="14" height="' + h + '" rx="2" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.6"/>'
        );
      }
      body =
        // Airflow arrows
        '<g stroke="var(--schematic-accent)" stroke-width="1.5" fill="none" stroke-linecap="round">' +
        '<path d="M52 108 H92 M86 103 L92 108 L86 113"/>' +
        '<path d="M52 138 H92 M86 133 L92 138 L86 143"/>' +
        '<path d="M52 168 H92 M86 163 L92 168 L86 173"/>' +
        '<path d="M388 108 H428 M422 103 L428 108 L422 113"/>' +
        '<path d="M388 138 H428 M422 133 L428 138 L422 143"/>' +
        '<path d="M388 168 H428 M422 163 L428 168 L422 173"/>' +
        '</g>' +
        // Pin fins
        fins.join("") +
        // Base plate
        '<rect x="96" y="198" width="288" height="22" rx="2" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="2"/>' +
        // Heat source block
        '<rect x="180" y="220" width="120" height="16" rx="2" fill="var(--schematic-warm-fill)" stroke="var(--schematic-warm)" stroke-width="1.8"/>' +
        '<text x="206" y="232" fill="var(--schematic-warm)" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">Q = 45 W</text>' +
        '<text x="24" y="284" fill="var(--schematic-stroke)" fill-opacity="0.7" font-family="JetBrains Mono, monospace" font-size="9">THERMAL CROSS-SECTION</text>' +
        '<text x="456" y="284" text-anchor="end" fill="var(--schematic-accent)" font-family="JetBrains Mono, monospace" font-size="9">v = 3.2 m/s</text>' +
        '<text x="198" y="262" fill="var(--schematic-stroke)" fill-opacity="0.7" font-family="JetBrains Mono, monospace" font-size="10">ΔT = −14.2 °C</text>';
    } else if (type === "ttail") {
      body =
        // Tail boom & centerline
        '<path d="M64 232 L340 236 Q354 242 340 248 L64 256 Z" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="2" stroke-linejoin="round"/>' +
        '<line x1="44" y1="243" x2="420" y2="243" stroke="var(--schematic-stroke)" stroke-opacity="0.4" stroke-dasharray="10 5 2 5" stroke-width="1"/>' +
        // Swept vertical stabilizer with weave hatch
        '<polygon points="150,233 312,235 368,92 276,92" fill="var(--schematic-accent-fill)"/>' +
        renderWeaveHatch([150, 233], [312, 235], [276, 92], [368, 92]) +
        '<polygon points="150,233 312,235 368,92 276,92" fill="none" stroke="var(--schematic-accent)" stroke-width="2" stroke-linejoin="round"/>' +
        // Internal spars & ribs
        '<path d="M191 233 L299 92 M247 234 L331 92 M181 198 L326 200 M212 163 L340 164" fill="none" stroke="var(--schematic-stroke)" stroke-opacity="0.65" stroke-dasharray="5 4" stroke-width="1.2"/>' +
        // Top-mounted horizontal tailplane (oblique view)
        '<polygon points="272,92 334,56 406,56 376,92 322,128 250,128" fill="var(--schematic-bg)"/>' +
        '<polygon points="272,92 334,56 406,56 376,92 322,128 250,128" fill="var(--schematic-warm-fill)" stroke="var(--schematic-warm)" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M352 56 L298 92 L268 128 M384 56 L345 92 L300 128 M303 74 L391 74 M261 110 L349 110" fill="none" stroke="var(--schematic-warm)" stroke-opacity="0.7" stroke-dasharray="5 4" stroke-width="1.1"/>' +
        '<line x1="264" y1="92" x2="388" y2="92" stroke="var(--schematic-stroke)" stroke-opacity="0.6" stroke-width="1.2"/>' +
        schematicCaptions("T-TAIL EMPENNAGE", "LAPYX 4 · CFRP");
    } else if (type === "uav") {
      body =
        // Tapered wings
        '<g fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)" stroke-width="2" stroke-linejoin="round">' +
        '<polygon points="255,102 420,132 420,154 252,150"/>' +
        '<polygon points="225,102 60,132 60,154 228,150"/>' +
        '</g>' +
        // Wing spars & ribs
        '<path d="M255 116 L420 139 M225 116 L60 139 M290 108 V151 M325 115 V152 M360 121 V153 M392 127 V153 M190 108 V151 M155 115 V152 M120 121 V153 M88 127 V153" fill="none" stroke="var(--schematic-stroke)" stroke-opacity="0.6" stroke-dasharray="5 4" stroke-width="1.1"/>' +
        // Fuselage
        '<path d="M240 40 C254 52 257 76 256 100 L251 170 L245 250 L235 250 L229 170 L224 100 C223 76 226 52 240 40 Z" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M227 76 H253 M225 102 H255 M228 150 H252 M231 194 H249" fill="none" stroke="var(--schematic-stroke)" stroke-opacity="0.45" stroke-width="1"/>' +
        // T-tail horizontal stabilizer
        '<polygon points="240,222 308,234 308,248 240,250 172,248 172,234" fill="var(--schematic-bg)"/>' +
        '<polygon points="240,222 308,234 308,248 240,250 172,248 172,234" fill="var(--schematic-warm-fill)" stroke="var(--schematic-warm)" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M172 243 L240 241 L308 243 M206 228 V249 M274 228 V249" fill="none" stroke="var(--schematic-warm)" stroke-opacity="0.7" stroke-dasharray="4 3" stroke-width="1"/>' +
        // Longitudinal centerline
        '<line x1="240" y1="26" x2="240" y2="266" stroke="var(--schematic-stroke)" stroke-opacity="0.5" stroke-dasharray="10 5 2 5" stroke-width="1"/>' +
        schematicCaptions("UAV PLANFORM", "LAPYX 5");
    } else if (type === "launcher") {
      body =
        // Ground datum
        '<line x1="48" y1="246" x2="432" y2="246" stroke="var(--schematic-stroke)" stroke-opacity="0.45" stroke-width="1.5"/>' +
        '<line x1="48" y1="252" x2="432" y2="252" stroke="var(--schematic-stroke)" stroke-opacity="0.2" stroke-dasharray="6 6" stroke-width="1"/>' +
        // Truss support frame
        '<path d="M106 234 H346 M132 196 V234 M197 165 V234 M263 134 V234 M328 104 V234 M132 234 L197 165 M197 234 L263 134 M263 234 L328 104" fill="none" stroke="var(--schematic-stroke)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M118 234 L112 246 H128 L122 234 M330 234 L324 246 H340 L334 234" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.6" stroke-linejoin="round"/>' +
        // Inclined rail, carriage shuttle, and airframe outline share the rail axis
        '<g transform="translate(90 216) rotate(-25.24)">' +
        '<rect x="0" y="-5" width="310" height="10" rx="2" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="2"/>' +
        '<line x1="8" y1="0" x2="302" y2="0" stroke="var(--schematic-stroke)" stroke-opacity="0.4" stroke-dasharray="12 4" stroke-width="1"/>' +
        '<rect x="302" y="-11" width="8" height="16" rx="1" fill="var(--schematic-stroke)"/>' +
        '<rect x="120" y="-17" width="52" height="12" rx="2" fill="var(--schematic-warm-fill)" stroke="var(--schematic-warm)" stroke-width="1.8"/>' +
        '<path d="M130 -17 V-27 M162 -17 V-27" stroke="var(--schematic-warm)" stroke-width="2"/>' +
        '<path d="M88 -33 L176 -39 Q196 -36 200 -32 Q194 -27 176 -27 L88 -30 Z" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M102 -34 L90 -52 M82 -52 H102" fill="none" stroke="var(--schematic-accent)" stroke-width="1.8" stroke-linecap="round"/>' +
        // Travel direction along the rail
        '<path d="M212 -20 H282 M275 -25 L282 -20 L275 -15" fill="none" stroke="var(--schematic-accent)" stroke-width="1.4" stroke-linecap="round"/>' +
        '</g>' +
        // Launch trajectory
        '<path d="M378 74 Q408 58 440 52" fill="none" stroke="var(--schematic-accent)" stroke-dasharray="6 4" stroke-width="1.6"/>' +
        '<path d="M433 48 L441 52 L435 58" fill="none" stroke="var(--schematic-accent)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        schematicCaptions("LAUNCH SYSTEM", "HERMES");
    } else if (type === "landinggear") {
      body =
        // Ground datum
        '<line x1="96" y1="254" x2="384" y2="254" stroke="var(--schematic-stroke)" stroke-opacity="0.45" stroke-width="1.5"/>' +
        '<line x1="96" y1="260" x2="384" y2="260" stroke="var(--schematic-stroke)" stroke-opacity="0.2" stroke-dasharray="6 6" stroke-width="1"/>' +
        // Wheel & tire
        '<circle cx="240" cy="214" r="40" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)" stroke-width="2.2"/>' +
        '<circle cx="240" cy="214" r="24" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.8"/>' +
        '<circle cx="240" cy="214" r="17" fill="none" stroke="var(--schematic-stroke)" stroke-opacity="0.5" stroke-dasharray="4 3" stroke-width="1.2"/>' +
        // Upper attachment mount
        '<path d="M136 42 H292 V54 H136 Z" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="2"/>' +
        '<path d="M222 54 H258 L254 72 H226 Z" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.8" stroke-linejoin="round"/>' +
        // Diagonal drag brace
        '<path d="M156 58 L228 132" stroke="var(--schematic-stroke)" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M156 58 L228 132" stroke="var(--schematic-bg)" stroke-width="3.5" stroke-linecap="round"/>' +
        '<g fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.6">' +
        '<circle cx="156" cy="58" r="5"/><circle cx="192" cy="95" r="5"/>' +
        '</g>' +
        // Piston, then main strut cylinder
        '<rect x="233" y="146" width="14" height="68" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.8"/>' +
        '<rect x="225" y="72" width="30" height="76" rx="2" fill="var(--schematic-bg)"/>' +
        '<rect x="225" y="72" width="30" height="76" rx="2" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)" stroke-width="2"/>' +
        '<rect x="221" y="126" width="38" height="12" rx="2" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.8"/>' +
        // Torque scissor links
        '<path d="M257 134 L290 158 L247 182" fill="none" stroke="var(--schematic-warm)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<g fill="var(--schematic-bg)" stroke="var(--schematic-warm)" stroke-width="1.6">' +
        '<circle cx="257" cy="134" r="4"/><circle cx="290" cy="158" r="4.5"/><circle cx="247" cy="182" r="4"/>' +
        '</g>' +
        // Axle & strut centerline
        '<circle cx="240" cy="214" r="9" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="1.8"/>' +
        '<circle cx="240" cy="214" r="3.5" fill="var(--schematic-warm)"/>' +
        '<line x1="240" y1="30" x2="240" y2="266" stroke="var(--schematic-stroke)" stroke-opacity="0.4" stroke-dasharray="10 5 2 5" stroke-width="1"/>' +
        schematicCaptions("LANDING GEAR ASSY", "L-39NG SKYFOX");
    } else {
      // Compliant gripper schematic
      body =
        // Centerline
        '<line x1="240" y1="36" x2="240" y2="262" stroke="var(--schematic-stroke)" stroke-opacity="0.35" stroke-dasharray="9 5 2 5" stroke-width="1"/>' +
        // Servo base housing
        '<rect x="184" y="206" width="112" height="36" rx="4" fill="var(--schematic-bg)" stroke="var(--schematic-stroke)" stroke-width="2"/>' +
        '<circle cx="240" cy="224" r="10" fill="var(--schematic-warm-fill)" stroke="var(--schematic-warm)" stroke-width="1.6"/>' +
        // Compliant flexure arms (left)
        '<path d="M210 206 C172 190, 146 156, 152 122 L176 74 L196 74 L182 124 C180 152, 200 180, 224 194" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)" stroke-width="2" stroke-linejoin="round"/>' +
        // Compliant flexure arms (right)
        '<path d="M270 206 C308 190, 334 156, 328 122 L304 74 L284 74 L298 124 C300 152, 280 180, 256 194" fill="var(--schematic-accent-fill)" stroke="var(--schematic-accent)" stroke-width="2" stroke-linejoin="round"/>' +
        // Hinge flexure highlights
        '<circle cx="164" cy="146" r="5" fill="var(--schematic-warm)" fill-opacity="0.85"/>' +
        '<circle cx="316" cy="146" r="5" fill="var(--schematic-warm)" fill-opacity="0.85"/>' +
        // Cross linkage
        '<line x1="240" y1="214" x2="188" y2="146" stroke="var(--schematic-stroke)" stroke-width="1.8" stroke-linecap="round"/>' +
        '<line x1="240" y1="214" x2="292" y2="146" stroke="var(--schematic-stroke)" stroke-width="1.8" stroke-linecap="round"/>' +
        // Target cylinder
        '<circle cx="240" cy="96" r="26" fill="none" stroke="var(--schematic-warm)" stroke-dasharray="5 4" stroke-width="1.8"/>' +
        '<circle cx="240" cy="96" r="3" fill="var(--schematic-warm)"/>' +
        // Span dimension
        '<line x1="196" y1="54" x2="284" y2="54" stroke="var(--schematic-accent)" stroke-width="1.2"/>' +
        '<line x1="196" y1="47" x2="196" y2="62" stroke="var(--schematic-accent)" stroke-width="1"/>' +
        '<line x1="284" y1="47" x2="284" y2="62" stroke="var(--schematic-accent)" stroke-width="1"/>' +
        '<text x="206" y="47" fill="var(--schematic-accent)" font-family="JetBrains Mono, monospace" font-size="10">0–52 mm</text>' +
        '<text x="24" y="284" fill="var(--schematic-stroke)" fill-opacity="0.7" font-family="JetBrains Mono, monospace" font-size="9">COMPLIANT FLEXURE</text>' +
        '<text x="456" y="284" text-anchor="end" fill="var(--schematic-stroke)" fill-opacity="0.7" font-family="JetBrains Mono, monospace" font-size="9">4 PARTS · PETG</text>';
    }

    return (
      '<svg class="schematic-svg" viewBox="0 0 480 300" role="img" aria-label="' +
      title +
      '">' +
      grid +
      body +
      "</svg>"
    );
  }

  function renderProjectVisual(project) {
    if (project.image && isSafeHref(project.image)) {
      return (
        '<img src="' +
        escapeHtml(project.image) +
        '" alt="' +
        escapeHtml(project.title) +
        ' render" loading="lazy">'
      );
    }
    return renderSchematicSVG(project.diagramType, project.title + " technical schematic");
  }

  /* Section Renderers
     ====================================================================== */

  function populateProfile() {
    var p = data.profile;
    document.title = p.name + " — Mechanical Engineering Portfolio";

    var initialsEl = document.getElementById("brand-initials");
    var brandNameEl = document.getElementById("brand-name");
    var tbNameEl = document.getElementById("tb-name");
    var statusEl = document.getElementById("hero-status");
    var roleEl = document.getElementById("hero-role");
    var headlineEl = document.getElementById("hero-title");
    var summaryEl = document.getElementById("hero-summary");
    var footerEl = document.getElementById("footer-copy");

    if (initialsEl) initialsEl.textContent = p.initials || "JT";
    if (brandNameEl) brandNameEl.textContent = p.name;
    if (tbNameEl) tbNameEl.textContent = p.name;
    if (statusEl) statusEl.textContent = p.status;
    if (roleEl) roleEl.textContent = p.role;
    if (headlineEl) headlineEl.textContent = p.headline;
    if (summaryEl) summaryEl.textContent = p.summary;
    if (footerEl) {
      var year = new Date().getFullYear();
      footerEl.textContent = "© " + year + " " + p.name + ". Hosted on GitHub Pages.";
    }

    // Contact links
    var emailLink = document.getElementById("contact-email-link");
    var linkedinLink = document.getElementById("contact-linkedin");
    var githubLink = document.getElementById("contact-github");

    if (emailLink) {
      emailLink.textContent = p.email;
      emailLink.href = "mailto:" + p.email;
    }
    if (linkedinLink && isSafeHref(p.linkedin)) {
      linkedinLink.href = p.linkedin;
    }
    if (githubLink && isSafeHref(p.github)) {
      githubLink.href = p.github;
    }

    // Smart CV links: PDF when configured, otherwise smooth jump to #background
    var hasCv = p.cvUrl && isSafeHref(p.cvUrl);
    var headerCv = document.getElementById("header-cv-btn");
    var mobileCv = document.getElementById("mobile-cv-btn");
    var sectionCv = document.getElementById("section-cv-btn");

    [headerCv, mobileCv].forEach(function (btn) {
      if (!btn) return;
      if (hasCv) {
        btn.href = p.cvUrl;
        btn.target = "_blank";
        btn.rel = "noopener noreferrer";
        btn.textContent = "Download CV";
      } else {
        btn.href = "#background";
        btn.removeAttribute("target");
        btn.removeAttribute("rel");
        btn.textContent = "Background & CV";
      }
    });

    if (sectionCv) {
      if (hasCv) {
        sectionCv.href = p.cvUrl;
        sectionCv.target = "_blank";
        sectionCv.rel = "noopener noreferrer";
        sectionCv.hidden = false;
      } else {
        sectionCv.hidden = true;
      }
    }

    // Hero CAD Title Block rows
    var tbRows = document.getElementById("title-block-rows");
    if (tbRows && Array.isArray(data.titleBlock)) {
      tbRows.innerHTML = data.titleBlock
        .map(function (row) {
          return (
            '<div class="title-block-row">' +
            "<dt>" + escapeHtml(row.label) + "</dt>" +
            "<dd>" + escapeHtml(row.value) + "</dd>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function getCategories() {
    var seen = {};
    var cats = ["All"];
    (data.projects || []).forEach(function (proj) {
      if (proj.category && !seen[proj.category]) {
        seen[proj.category] = true;
        cats.push(proj.category);
      }
    });
    return cats;
  }

  function renderFilters() {
    var container = document.getElementById("filter-pills");
    if (!container) return;

    var sampleNote = document.getElementById("sample-note");
    var hasSample = (data.projects || []).some(function (proj) {
      return Boolean(proj.isSample);
    });
    if (sampleNote) sampleNote.hidden = !hasSample;

    var cats = getCategories();
    container.innerHTML = cats
      .map(function (cat) {
        var active = cat === state.activeCategory;
        return (
          '<button class="filter-pill" type="button" data-category="' +
          escapeHtml(cat) +
          '" aria-pressed="' +
          (active ? "true" : "false") +
          '">' +
          escapeHtml(cat) +
          "</button>"
        );
      })
      .join("");
  }

  function renderProjects() {
    var grid = document.getElementById("projects-grid");
    var countEl = document.getElementById("project-count");
    if (!grid) return;

    var all = data.projects || [];
    var filtered =
      state.activeCategory === "All"
        ? all
        : all.filter(function (proj) {
            return proj.category === state.activeCategory;
          });

    if (countEl) {
      countEl.textContent =
        filtered.length + (filtered.length === 1 ? " project" : " projects");
    }

    if (!filtered.length) {
      grid.innerHTML =
        '<div class="empty-state">No projects match this category yet.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map(function (proj) {
        var metricsHtml = (proj.metrics || [])
          .slice(0, 3)
          .map(function (m) {
            return (
              '<div class="metric-item">' +
              '<span class="metric-label">' + escapeHtml(m.label) + "</span>" +
              '<span class="metric-value">' + escapeHtml(m.value) + "</span>" +
              "</div>"
            );
          })
          .join("");

        var tagsHtml = (proj.tools || [])
          .slice(0, 3)
          .map(function (t) {
            return '<li class="tag">' + escapeHtml(t) + "</li>";
          })
          .join("");

        var sampleBadge = proj.isSample
          ? '<span class="badge-sample">Sample</span>'
          : "";

        return (
          '<button class="project-card" type="button" data-project-id="' +
          escapeHtml(proj.id) +
          '" aria-label="View details for ' +
          escapeHtml(proj.title) +
          '">' +
          '<div class="project-card-visual">' +
          renderProjectVisual(proj) +
          '<div class="visual-badges">' +
          '<span class="badge-code">' + escapeHtml(proj.id) + "</span>" +
          sampleBadge +
          "</div>" +
          "</div>" +
          '<div class="project-card-body">' +
          '<div class="project-meta">' +
          '<span class="category">' + escapeHtml(proj.category) + "</span>" +
          "<span>" + escapeHtml(proj.year) + "</span>" +
          "</div>" +
          '<h3 class="project-card-title">' + escapeHtml(proj.title) + "</h3>" +
          '<p class="project-card-summary">' + escapeHtml(proj.summary) + "</p>" +
          '<div class="metrics-row">' + metricsHtml + "</div>" +
          '<div class="project-card-footer">' +
          '<ul class="tag-list">' + tagsHtml + "</ul>" +
          '<span class="card-cta" aria-hidden="true">Details &rarr;</span>' +
          "</div>" +
          "</div>" +
          "</button>"
        );
      })
      .join("");
  }

  function renderSkills() {
    var grid = document.getElementById("skills-grid");
    if (!grid || !Array.isArray(data.skillGroups)) return;

    grid.innerHTML = data.skillGroups
      .map(function (group) {
        var chips = (group.items || [])
          .map(function (item) {
            return '<li class="skill-chip">' + escapeHtml(item) + "</li>";
          })
          .join("");
        return (
          '<article class="skill-card">' +
          '<div class="skill-card-head">' +
          '<span class="skill-code">' + escapeHtml(group.code) + "</span>" +
          "<h3>" + escapeHtml(group.title) + "</h3>" +
          "</div>" +
          '<ul class="skill-chips">' + chips + "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderTimeline() {
    var list = document.getElementById("timeline-list");
    if (!list || !Array.isArray(data.timeline)) return;

    list.innerHTML = data.timeline
      .map(function (entry) {
        var bullets = (entry.highlights || [])
          .map(function (text) {
            return "<li>" + escapeHtml(text) + "</li>";
          })
          .join("");
        return (
          '<li class="timeline-item">' +
          '<span class="timeline-node" aria-hidden="true"></span>' +
          '<article class="timeline-card">' +
          '<div class="timeline-top">' +
          '<span class="timeline-period">' + escapeHtml(entry.period) + "</span>" +
          '<span class="timeline-type">' + escapeHtml(entry.type) + "</span>" +
          "</div>" +
          "<h3>" + escapeHtml(entry.title) + "</h3>" +
          '<p class="timeline-org">' + escapeHtml(entry.organization) + "</p>" +
          '<ul class="timeline-highlights">' + bullets + "</ul>" +
          "</article>" +
          "</li>"
        );
      })
      .join("");
  }

  /* Project Detail Modal
     ====================================================================== */

  function openModal(projectId, triggerEl) {
    var modal = document.getElementById("project-modal");
    if (!modal) return;
    var proj = (data.projects || []).find(function (item) {
      return item.id === projectId;
    });
    if (!proj) return;

    state.lastFocusedEl = triggerEl || document.activeElement;

    document.getElementById("modal-code").textContent = proj.id;
    document.getElementById("modal-sample").hidden = !proj.isSample;
    document.getElementById("modal-category-year").textContent =
      proj.category + " · " + proj.year;
    document.getElementById("modal-visual").innerHTML = renderProjectVisual(proj);
    document.getElementById("modal-title").textContent = proj.title;
    document.getElementById("modal-role").textContent = proj.role || proj.category;
    document.getElementById("modal-challenge").textContent = proj.challenge || "";
    document.getElementById("modal-approach").textContent = proj.approach || "";
    document.getElementById("modal-outcome").textContent = proj.outcome || "";

    document.getElementById("modal-metrics").innerHTML = (proj.metrics || [])
      .map(function (m) {
        return (
          '<div class="modal-metric-box">' +
          '<span class="metric-label">' + escapeHtml(m.label) + "</span>" +
          '<span class="metric-value">' + escapeHtml(m.value) + "</span>" +
          "</div>"
        );
      })
      .join("");

    document.getElementById("modal-tools").innerHTML = (proj.tools || [])
      .map(function (tool) {
        return '<li class="tag">' + escapeHtml(tool) + "</li>";
      })
      .join("");

    var linksEl = document.getElementById("modal-links");
    var validLinks = (proj.links || []).filter(function (lnk) {
      return lnk && lnk.label && isSafeHref(lnk.url);
    });
    if (validLinks.length) {
      linksEl.innerHTML = validLinks
        .map(function (lnk) {
          return (
            '<a class="btn btn-outline btn-sm" href="' +
            escapeHtml(lnk.url) +
            '" target="_blank" rel="noopener noreferrer">' +
            escapeHtml(lnk.label) +
            " &nearr;</a>"
          );
        })
        .join("");
      linksEl.hidden = false;
    } else {
      linksEl.innerHTML = "";
      linksEl.hidden = true;
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");

    var closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") {
      state.lastFocusedEl.focus();
      state.lastFocusedEl = null;
    }
  }

  /* Copy Email Action
     ====================================================================== */

  function copyEmail() {
    var email = data.profile.email;
    var labelEl = document.getElementById("copy-email-label");
    var btn = document.getElementById("copy-email-btn");
    if (!email || !labelEl || !btn) return;

    function showCopied() {
      labelEl.textContent = "Copied!";
      setTimeout(function () {
        labelEl.textContent = "Copy Email";
      }, 2000);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(showCopied).catch(function () {
        fallbackCopy(email, showCopied);
      });
    } else {
      fallbackCopy(email, showCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      var input = document.createElement("textarea");
      input.value = text;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      onDone();
    } catch (err) {
      // Ignore if clipboard is blocked
    }
  }

  /* Event Binding & Initialization
     ====================================================================== */

  function bindEvents() {
    // Sync theme toggle aria state with pre-painted theme
    setTheme(getTheme());

    var themeToggle = document.getElementById("theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        setTheme(getTheme() === "dark" ? "light" : "dark");
      });
    }

    // Mobile navigation drawer
    var mobileBtn = document.getElementById("mobile-menu-toggle");
    var mobileNav = document.getElementById("mobile-nav");
    if (mobileBtn && mobileNav) {
      mobileBtn.addEventListener("click", function () {
        var isOpen = mobileBtn.getAttribute("aria-expanded") === "true";
        mobileBtn.setAttribute("aria-expanded", String(!isOpen));
        mobileNav.hidden = isOpen;
      });
      mobileNav.addEventListener("click", function (ev) {
        if (ev.target.closest("a")) {
          mobileBtn.setAttribute("aria-expanded", "false");
          mobileNav.hidden = true;
        }
      });
    }

    // Category filter pills
    var filterPills = document.getElementById("filter-pills");
    if (filterPills) {
      filterPills.addEventListener("click", function (ev) {
        var pill = ev.target.closest(".filter-pill");
        if (!pill) return;
        state.activeCategory = pill.getAttribute("data-category") || "All";
        renderFilters();
        renderProjects();
      });
    }

    // Project card clicks
    var projectsGrid = document.getElementById("projects-grid");
    if (projectsGrid) {
      projectsGrid.addEventListener("click", function (ev) {
        var card = ev.target.closest(".project-card");
        if (!card) return;
        openModal(card.getAttribute("data-project-id"), card);
      });
    }

    // Modal close button, backdrop click, and Escape key
    var modal = document.getElementById("project-modal");
    var closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) {
      closeBtn.addEventListener("click", closeModal);
    }
    if (modal) {
      modal.addEventListener("click", function (ev) {
        if (ev.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape") closeModal();
    });

    // Copy email button
    var copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", copyEmail);
    }
  }

  populateProfile();
  renderFilters();
  renderProjects();
  renderSkills();
  renderTimeline();
  bindEvents();
})();
