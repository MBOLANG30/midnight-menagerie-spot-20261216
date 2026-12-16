// scenes-market-aquarium.js — Level 1 Lantern Night Market, Level 2 Coral Aquarium.
// Each scene paints a rich shared base, then every planted difference paints its
// own variant, so the two panels differ ONLY at the listed difference spots.

import { W, H, rng, skyGrad, rect, circ, ell, tri, line, poly, star, glow, text, speckle, vignette } from "./paint.js";

function lantern(ctx, x, y, r, body, cap = "#7a2d12") {
  glow(ctx, x, y, r * 2.6, "rgba(255,190,80,0.35)");
  ell(ctx, x, y, r * 0.82, r, body);
  ell(ctx, x - r * 0.25, y - r * 0.3, r * 0.32, r * 0.5, "rgba(255,255,255,0.35)");
  for (const f of [-0.55, 0, 0.55]) {
    ctx.strokeStyle = "rgba(90,20,10,0.45)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(f) * r * 0.82 + 1, r * 0.96, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  rect(ctx, x - r * 0.42, y - r - 4, r * 0.84, 6, cap, 2);
  rect(ctx, x - r * 0.42, y + r - 2, r * 0.84, 6, cap, 2);
  line(ctx, x, y + r + 4, x, y + r + 13, "#ffd76a", 2.5);
  circ(ctx, x, y + r + 16, 3, "#ff5d7e");
}

function awning(ctx, x, y, w, c1, c2, skipStripe = -1) {
  const stripes = 7, sw = w / stripes;
  for (let i = 0; i < stripes; i++) {
    if (i === skipStripe) continue;
    poly(ctx, [[x + i * sw, y + 26], [x + i * sw + 8, y], [x + (i + 1) * sw + 8, y], [x + (i + 1) * sw, y + 26]],
      i % 2 ? c1 : c2);
    circ(ctx, x + i * sw + sw / 2, y + 27, sw / 2, i % 2 ? c1 : c2);
  }
  rect(ctx, x - 4, y + 24, w + 8, 5, "rgba(0,0,0,0.25)", 2);
}

function crate(ctx, x, y, w, h, tone = "#8a5a2b") {
  rect(ctx, x, y, w, h, tone, 3);
  rect(ctx, x, y, w, 7, "rgba(255,220,160,0.35)", 3);
  for (let i = 1; i < 3; i++) line(ctx, x + 3, y + (h / 3) * i, x + w - 3, y + (h / 3) * i, "rgba(60,32,8,0.55)", 2.5);
  line(ctx, x + 3, y + 3, x + 3, y + h - 3, "rgba(60,32,8,0.5)", 3);
  line(ctx, x + w - 3, y + 3, x + w - 3, y + h - 3, "rgba(60,32,8,0.5)", 3);
}

function fruitPile(ctx, x, y, colors) {
  const rows = [[-26, 0], [-9, 0], [9, 0], [26, 0], [-17, -14], [0, -14], [17, -14], [-8, -27], [9, -27], [0, -39]];
  rows.forEach(([dx, dy], i) => {
    circ(ctx, x + dx, y + dy, 10, colors[i % colors.length]);
    circ(ctx, x + dx - 3, y + dy - 3, 3, "rgba(255,255,255,0.55)");
    line(ctx, x + dx, y + dy - 9, x + dx + 3, y + dy - 14, "#3f7a2e", 2);
  });
}

function paintMarketBase(ctx) {
  const rand = rng(20261216);
  skyGrad(ctx, [[0, "#1c1050"], [0.42, "#4a2578"], [0.68, "#a03d6e"], [0.86, "#e8763f"], [1, "#3a1c4d"]]);
  for (let i = 0; i < 90; i++) {
    const x = rand() * W, y = rand() * 190;
    if (Math.hypot(x - 478, y - 62) < 52) continue;
    circ(ctx, x, y, 0.8 + rand() * 1.6, `rgba(255,246,200,${0.35 + rand() * 0.6})`);
  }
  // distant rooftops + lit windows
  const houses = [[-10, 196, 120, 130], [96, 172, 104, 154], [188, 204, 118, 122], [292, 162, 110, 164], [388, 192, 96, 134], [470, 176, 104, 150]];
  houses.forEach(([x, y, w, h], hi) => {
    rect(ctx, x, y, w, h, hi % 2 ? "#2a1850" : "#331d5e");
    poly(ctx, [[x - 8, y + 4], [x + w / 2, y - 34], [x + w + 8, y + 4]], "#1d0f42");
    rect(ctx, x + w * 0.68, y - 30, 13, 26, "#24124a");
    for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
      const wx = x + 14 + c * (w - 34) / 2, wy = y + 20 + r * 38;
      if (hi === 0 && r === 0 && c === 1) continue; // difference window
      const lit = rand() > 0.38;
      rect(ctx, wx, wy, 15, 20, lit ? "#ffd76a" : "#170b38", 2);
      if (lit) glow(ctx, wx + 7, wy + 10, 20, "rgba(255,205,90,0.28)");
      line(ctx, wx + 7.5, wy, wx + 7.5, wy + 20, "rgba(40,20,70,0.7)", 1.6);
    }
  });
  // string lanterns, two sagging rows (centre lantern of row 1 is a difference)
  const rows = [{ y: 92, sag: 34, n: 9, r: 13 }, { y: 150, sag: 40, n: 8, r: 16 }];
  const palette = ["#ff5d5d", "#ffb84d", "#ff7eb6", "#4dd0c4", "#ffd76a", "#b388ff"];
  rows.forEach((row, ri) => {
    ctx.strokeStyle = "rgba(20,10,40,0.8)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = -10; x <= W + 10; x += 10) {
      const t = x / W, y = row.y + Math.sin(t * Math.PI) * row.sag - t * 12;
      if (x === -10) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (let i = 0; i < row.n; i++) {
      const t = (i + 0.5) / row.n;
      const x = t * W, y = row.y + Math.sin(t * Math.PI) * row.sag - t * 12 + row.r + 6;
      if (ri === 0 && i === 4) continue; // difference lantern
      if (ri === 1 && i === 5) continue; // difference balloon hangs here instead
      lantern(ctx, x, y, row.r, palette[(i + ri * 2) % palette.length]);
    }
  });
  // ground: cobbles + warm pool of light
  rect(ctx, 0, 408, W, 52, "#2c1848");
  speckle(ctx, rand, 130, 0, 412, W, 456, ["#3d2566", "#4a2f7a", "#241243"], 3.4);
  ell(ctx, 280, 438, 240, 20, "rgba(255,170,80,0.13)");
  // three stalls
  const stalls = [
    { x: 26, w: 168, c1: "#e83e63", c2: "#fff1d6" },
    { x: 208, w: 168, c1: "#128a74", c2: "#fff1d6" },
    { x: 390, w: 150, c1: "#7b3fd4", c2: "#ffe9a8" },
  ];
  stalls.forEach((s, si) => {
    rect(ctx, s.x + 6, 300, 9, 116, "#5d3a17");
    rect(ctx, s.x + s.w - 15, 300, 9, 116, "#5d3a17");
    rect(ctx, s.x + 12, 306, s.w - 24, 62, "rgba(30,16,60,0.55)");
    awning(ctx, s.x, 268, s.w, s.c1, s.c2, si === 1 ? 3 : -1);
    rect(ctx, s.x - 4, 368, s.w + 8, 16, "#6e451c", 3);
    rect(ctx, s.x - 4, 368, s.w + 8, 5, "#a8743a", 2);
    rect(ctx, s.x + 2, 384, s.w - 4, 34, "#4c2c10");
    for (let i = 0; i < 5; i++) line(ctx, s.x + 14 + i * (s.w - 28) / 4, 386, s.x + 14 + i * (s.w - 28) / 4, 416, "rgba(0,0,0,0.35)", 3);
  });
  // left stall goods: jars + bread (sign board left blank for its difference)
  rect(ctx, 62, 232, 96, 40, "#3a2158", 6);
  ctx.strokeStyle = "#ffc94d"; ctx.lineWidth = 2.5; ctx.strokeRect(62, 232, 96, 40);
  [52, 84, 116, 148].forEach((x, i) => {
    rect(ctx, x, 330, 24, 38, ["#c94f30", "#2e8b74", "#d9a441", "#7b3fd4"][i], 7);
    rect(ctx, x + 3, 322, 18, 10, "#8a5a2b", 3);
    circ(ctx, x + 8, 342, 4, "rgba(255,255,255,0.5)");
  });
  // centre stall: hanging fish + sacks of spice (fruit pile is a difference)
  [238, 268, 322, 348].forEach((x, i) => {
    line(ctx, x, 300, x, 318, "#d9c9a8", 1.6);
    ell(ctx, x, 330, 9, 15, i % 2 ? "#7fc8d8" : "#4d9ec4");
    tri(ctx, x - 8, 342, x + 8, 342, x, 354, "#35708f");
    circ(ctx, x - 3, 322, 2.2, "#10233a");
  });
  [[232, "#e8763f"], [262, "#c22e4d"], [322, "#e8b93f"]].forEach(([x, c]) => {
    poly(ctx, [[x - 15, 368], [x - 11, 338], [x + 11, 338], [x + 15, 368]], "#b08a54");
    ell(ctx, x, 340, 12, 6, c);
  });
  // right stall: pottery + stacked bowls (cat crate is a difference)
  [414, 448, 482].forEach((x, i) => {
    ell(ctx, x, 348, 15, 19, ["#2e8b74", "#c94f30", "#3f6fd4"][i]);
    rect(ctx, x - 7, 326, 14, 9, ["#256e5c", "#a03d24", "#3159ad"][i], 3);
    ctx.strokeStyle = "rgba(255,240,210,0.75)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(x, 348, 13, 6, 0, 0.15, Math.PI - 0.15); ctx.stroke();
  });
  crate(ctx, 436, 392, 74, 34);
  crate(ctx, 30, 396, 62, 30, "#7a4e24");
  fruitPile(ctx, 61, 398, ["#9be15d", "#6fbf3f"]);
  crate(ctx, 500, 402, 52, 26, "#7a4e24");
  // back-shelf rows of bottles and tins inside every stall
  stalls.forEach((s, si) => {
    rect(ctx, s.x + 14, 338, s.w - 28, 6, "#6e451c", 2);
    for (let i = 0; i < 6; i++) {
      const bx = s.x + 22 + i * ((s.w - 52) / 5);
      const col = palette[(i + si * 2) % palette.length];
      rect(ctx, bx, 316, 13, 22, col, 4);
      rect(ctx, bx + 3.5, 309, 6, 8, "#d9c9a8", 2);
      circ(ctx, bx + 4, 324, 2.2, "rgba(255,255,255,0.65)");
    }
  });
  // bunting between stalls
  for (let i = 0; i < 12; i++) {
    const x = 196 + i * 15, y = 236 + Math.sin(i / 11 * Math.PI) * 12;
    tri(ctx, x, y, x + 13, y + 1, x + 6.5, y + 15, palette[i % palette.length]);
  }
  vignette(ctx, 0.2);
}

export const marketScene = {
  id: "market",
  title: "Lantern Night Market",
  subtitle: "Level 1 of 4 · Easy",
  par: 150,
  paint(ctx, variant) {
    paintMarketBase(ctx);
    for (const d of this.diffs) d.draw(ctx, variant);
  },
  diffs: [
    { x: 478, y: 62, r: 34, name: "the moon", draw(ctx, v) {
      glow(ctx, 478, 62, 74, "rgba(255,240,190,0.4)");
      circ(ctx, 478, 62, 30, "#ffedb5");
      if (v === 0) { circ(ctx, 466, 52, 7, "#e8d194"); circ(ctx, 490, 74, 5.5, "#e8d194"); circ(ctx, 486, 46, 4, "#e8d194"); }
      else { circ(ctx, 496, 50, 26, "#2a1660"); star(ctx, 446, 92, 7, "#ffe9a8"); }
    } },
    { x: 280, y: 131, r: 24, name: "the centre lantern", draw(ctx, v) {
      lantern(ctx, 280, 131, 15, v === 0 ? "#ff4040" : "#19c8b9");
    } },
    { x: 112, y: 56, r: 26, name: "the shooting star", draw(ctx, v) {
      if (v === 0) {
        line(ctx, 84, 40, 128, 66, "rgba(255,255,255,0.85)", 3.5);
        line(ctx, 92, 36, 128, 66, "rgba(170,220,255,0.6)", 2);
        star(ctx, 132, 68, 9, "#ffffff");
      } else { star(ctx, 112, 56, 6, "#ffe9a8"); }
    } },
    { x: 110, y: 252, r: 26, name: "the stall sign", draw(ctx, v) {
      if (v === 0) {
        ell(ctx, 104, 252, 24, 11, "#4dd0c4");
        tri(ctx, 126, 252, 142, 240, 142, 264, "#2a9d8f");
        circ(ctx, 92, 248, 3, "#10233a");
        ctx.strokeStyle = "#e8fffb"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(108, 252, 8, -0.9, 0.9); ctx.stroke();
      } else { star(ctx, 110, 252, 17, "#ffc94d"); circ(ctx, 110, 252, 5, "#e8763f"); }
    } },
    { x: 64, y: 226, r: 20, name: "the upstairs window", draw(ctx, v) {
      rect(ctx, 56, 216, 15, 20, v === 0 ? "#ffd76a" : "#170b38", 2);
      if (v === 0) { glow(ctx, 63, 226, 22, "rgba(255,205,90,0.4)"); circ(ctx, 63, 224, 4.5, "#8a5a2b"); }
      line(ctx, 63.5, 216, 63.5, 236, "rgba(40,20,70,0.7)", 1.6);
    } },
    { x: 292, y: 352, r: 30, name: "the fruit pile", draw(ctx, v) {
      fruitPile(ctx, 292, 368, v === 0 ? ["#ff8c2e", "#ffa94d"] : ["#e83e63", "#ff5d7e"]);
    } },
    { x: 472, y: 372, r: 28, name: "the market cat", draw(ctx, v) {
      if (v === 1) { ell(ctx, 472, 388, 26, 7, "rgba(0,0,0,0.3)"); return; }
      ell(ctx, 472, 380, 21, 14, "#2b2135");
      circ(ctx, 452, 364, 13, "#2b2135");
      tri(ctx, 443, 356, 446, 342, 454, 353, "#2b2135");
      tri(ctx, 455, 353, 463, 342, 465, 357, "#2b2135");
      circ(ctx, 448, 363, 2.6, "#ffd76a"); circ(ctx, 457, 363, 2.6, "#ffd76a");
      ctx.strokeStyle = "#2b2135"; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(490, 384); ctx.quadraticCurveTo(508, 372, 502, 350); ctx.stroke();
      circ(ctx, 502, 348, 4, "#2b2135");
    } },
    { x: 292, y: 284, r: 24, name: "the awning stripe", draw(ctx, v) {
      const x = 208 + 3 * 24;
      poly(ctx, [[x, 294], [x + 8, 268], [x + 32, 268], [x + 24, 294]], v === 0 ? "#128a74" : "#ffc94d");
      circ(ctx, x + 12, 295, 12, v === 0 ? "#128a74" : "#ffc94d");
    } },
    { x: 385, y: 196, r: 28, name: "the balloon", draw(ctx, v) {
      if (v === 0) {
        ell(ctx, 385, 182, 19, 24, "#ff5d7e");
        ell(ctx, 378, 172, 6, 10, "rgba(255,255,255,0.5)");
        tri(ctx, 380, 205, 390, 205, 385, 213, "#c22e4d");
        ctx.strokeStyle = "#ffe9a8"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(385, 213); ctx.quadraticCurveTo(376, 228, 385, 242); ctx.stroke();
      } else { lantern(ctx, 385, 196, 16, "#b388ff"); }
    } },
    { x: 362, y: 118, r: 24, name: "the chimney smoke", draw(ctx, v) {
      if (v === 0) {
        circ(ctx, 360, 122, 9, "rgba(230,225,255,0.75)");
        circ(ctx, 368, 106, 12, "rgba(230,225,255,0.55)");
        circ(ctx, 380, 88, 15, "rgba(230,225,255,0.38)");
      } else { star(ctx, 362, 112, 8, "#ffe9a8"); circ(ctx, 342, 96, 2.4, "#fff6c8"); }
    } },
  ],
};

function fish(ctx, x, y, s, body, fin, flip = 1) {
  ell(ctx, x, y, 22 * s, 11 * s, body);
  tri(ctx, x - 20 * s * flip, y, x - 34 * s * flip, y - 12 * s, x - 34 * s * flip, y + 12 * s, fin);
  tri(ctx, x - 2 * s, y - 9 * s, x + 8 * s, y - 18 * s, x + 12 * s, y - 7 * s, fin);
  circ(ctx, x + 13 * s * flip, y - 2 * s, 3 * s, "#0b2038");
  circ(ctx, x + 14 * s * flip, y - 3 * s, 1.2 * s, "#ffffff");
  ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 2.4 * s;
  ctx.beginPath(); ctx.arc(x + 2 * s * flip, y, 9 * s, -1.1, 1.1, flip < 0); ctx.stroke();
}

function coralBranch(ctx, x, y, s, color, rand) {
  ctx.strokeStyle = color; ctx.lineCap = "round";
  const branch = (bx, by, ang, len, wdt, depth) => {
    if (depth === 0 || len < 5) { circ(ctx, bx, by, wdt * 0.9, color); return; }
    const nx = bx + Math.cos(ang) * len, ny = by + Math.sin(ang) * len;
    ctx.lineWidth = wdt;
    ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(nx, ny); ctx.stroke();
    branch(nx, ny, ang - 0.42 - rand() * 0.25, len * 0.72, wdt * 0.72, depth - 1);
    branch(nx, ny, ang + 0.38 + rand() * 0.25, len * 0.72, wdt * 0.72, depth - 1);
  };
  branch(x, y, -Math.PI / 2, 30 * s, 8 * s, 4);
}

function seaweed(ctx, x, y, h, color, sway = 12) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x - 6, y);
  ctx.quadraticCurveTo(x + sway, y - h * 0.5, x - 2, y - h);
  ctx.quadraticCurveTo(x + 8, y - h * 0.5, x + 7, y);
  ctx.closePath(); ctx.fill();
}

function paintAquariumBase(ctx) {
  const rand = rng(777001);
  skyGrad(ctx, [[0, "#7fe3f2"], [0.3, "#2ea8cf"], [0.62, "#14689e"], [1, "#0a3d68"]]);
  // sun rays through the water
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * 95 + rand() * 30;
    poly(ctx, [[x, 0], [x + 34, 0], [x + 96, 330], [x + 30, 330]], "rgba(255,255,220,0.10)");
  }
  ell(ctx, 280, 6, 300, 26, "rgba(255,255,255,0.35)");
  speckle(ctx, rand, 160, 0, 20, W, 400, ["rgba(255,255,255,0.35)", "rgba(190,240,255,0.4)"], 1.8);
  // distant reef silhouettes
  poly(ctx, [[0, 460], [0, 330], [70, 292], [140, 338], [210, 306], [300, 352], [380, 318], [460, 356], [560, 322], [560, 460]], "rgba(10,60,100,0.55)");
  // sandy floor
  poly(ctx, [[0, 460], [0, 414], [120, 398], [260, 412], [400, 400], [560, 416], [560, 460]], "#eed9a4");
  speckle(ctx, rand, 220, 0, 406, W, 458, ["#dfc384", "#f7ead0", "#cbb276"], 2.6);
  // school of small fish (leader is a difference)
  const school = [[196, 108], [238, 88], [282, 104], [322, 82], [360, 104], [216, 146], [262, 132], [306, 148], [348, 134]];
  school.forEach(([x, y], i) => fish(ctx, x, y, 0.62, i % 2 ? "#ffd76a" : "#ffb84d", "#e8763f"));
  fish(ctx, 92, 196, 0.9, "#ff7eb6", "#e83e8f");
  fish(ctx, 470, 268, 0.8, "#4dd0c4", "#128a74", -1);
  fish(ctx, 150, 300, 0.7, "#b388ff", "#7b3fd4");
  // rocks, corals, plants
  [[46, 428, 54, 30], [512, 432, 62, 34], [330, 440, 70, 26]].forEach(([x, y, rx, ry]) => {
    ell(ctx, x, y, rx, ry, "#5d7a8c");
    ell(ctx, x - rx * 0.3, y - ry * 0.45, rx * 0.55, ry * 0.5, "#7d9cae");
    speckle(ctx, rand, 14, x - rx, y - ry, x + rx, y + ry * 0.4, ["#48626f", "#93b2c2"], 2.4);
  });
  coralBranch(ctx, 66, 430, 1.15, "#ff6b8a", rand);
  coralBranch(ctx, 516, 434, 1.0, "#ff9e57", rand);
  coralBranch(ctx, 196, 442, 0.8, "#c77dff", rand);
  seaweed(ctx, 24, 446, 128, "#1e9e6a", 16);
  seaweed(ctx, 44, 448, 96, "#27b97e", -12);
  seaweed(ctx, 536, 448, 118, "#1e9e6a", -15);
  seaweed(ctx, 512, 450, 82, "#2ecc8f", 11);
  seaweed(ctx, 356, 446, 66, "#27b97e", 10);
  // anemones: dotted domes with tentacle tips
  [[128, 436], [428, 444], [262, 448]].forEach(([x, y]) => {
    ell(ctx, x, y, 24, 13, "#8e44ad");
    for (let i = 0; i < 11; i++) {
      const a = Math.PI * (i / 10);
      const tx = x - Math.cos(a) * 20, ty = y - Math.sin(a) * 16;
      line(ctx, x, y - 4, tx, ty, "#c77dff", 3.4);
      circ(ctx, tx, ty, 3.2, "#ffb3e2");
    }
  });
  // treasure chest (gems are a difference)
  rect(ctx, 74, 388, 92, 46, "#7a4a1f", 5);
  poly(ctx, [[74, 390], [84, 366], [156, 366], [166, 390]], "#8f5a28");
  rect(ctx, 74, 388, 92, 8, "#5d3a17");
  [88, 142].forEach(x => rect(ctx, x, 368, 10, 66, "#c9a227", 2));
  rect(ctx, 112, 396, 16, 20, "#ffd76a", 3);
  circ(ctx, 120, 404, 4, "#7a4a1f");
  speckle(ctx, rand, 26, 60, 428, 186, 452, ["#ffd76a", "#f4c542", "#fff0b0"], 3.4);
  // sand castle (flag is a difference)
  rect(ctx, 420, 388, 96, 52, "#e3c98f", 4);
  rect(ctx, 414, 356, 30, 84, "#ecd3a0", 4);
  rect(ctx, 492, 356, 30, 84, "#ecd3a0", 4);
  [414, 492].forEach(x => { for (let i = 0; i < 3; i++) rect(ctx, x + i * 11, 346, 8, 12, "#ecd3a0"); });
  poly(ctx, [[458, 356], [468, 332], [478, 356]], "#e3c98f");
  rect(ctx, 460, 398, 17, 42, "#8a6a3a", 8);
  rect(ctx, 424, 372, 11, 15, "#8a6a3a", 5);
  rect(ctx, 502, 372, 11, 15, "#8a6a3a", 5);
  speckle(ctx, rand, 40, 414, 350, 524, 442, ["#d4b878", "#f7ead0"], 2);
  // shells + pebbles
  [[216, 430], [306, 438], [386, 428], [168, 448]].forEach(([x, y]) => {
    ell(ctx, x, y, 13, 9, "#ffd9e8");
    for (let i = -2; i <= 2; i++) line(ctx, x, y + 7, x + i * 6, y - 7, "#e89bb8", 1.8);
  });
  vignette(ctx, 0.16);
}

export const aquariumScene = {
  id: "aquarium",
  title: "The Coral Aquarium",
  subtitle: "Level 2 of 4 · Medium",
  par: 180,
  paint(ctx, variant) {
    paintAquariumBase(ctx);
    for (const d of this.diffs) d.draw(ctx, variant);
  },
  diffs: [
    { x: 404, y: 128, r: 42, name: "the sea turtle", draw(ctx, v) {
      ell(ctx, 404, 128, 46, 30, "#2e9e6a");
      ell(ctx, 404, 124, 38, 24, "#37b97e");
      ctx.strokeStyle = "#1e7a4e"; ctx.lineWidth = 2.4;
      for (const dx of [-22, 0, 22]) { ctx.beginPath(); ctx.ellipse(404 + dx, 124, 12, 17, 0, 0, Math.PI * 2); ctx.stroke(); }
      circ(ctx, 456, 118, 13, "#37b97e");
      circ(ctx, 461, 114, 2.8, "#0b2038");
      ell(ctx, 376, 154, 17, 8, "#2e9e6a", 0.6);
      ell(ctx, 434, 154, 17, 8, "#2e9e6a", -0.6);
      if (v === 0) star(ctx, 404, 122, 13, "#ffd76a");
      else circ(ctx, 404, 122, 10, "#1e7a4e");
    } },
    { x: 146, y: 122, r: 30, name: "the lead fish", draw(ctx, v) {
      fish(ctx, 146, 122, 1.05, v === 0 ? "#ff7a2e" : "#9b4dff", v === 0 ? "#d94f16" : "#6a2fb8");
      if (v === 0) { line(ctx, 140, 110, 140, 134, "#ffffff", 5); line(ctx, 154, 110, 154, 134, "#ffffff", 5); }
    } },
    { x: 120, y: 366, r: 28, name: "the treasure", draw(ctx, v) {
      if (v === 0) {
        circ(ctx, 96, 364, 8, "#ff5d7e"); circ(ctx, 120, 358, 9, "#4dd0c4"); circ(ctx, 144, 364, 8, "#ffd76a");
        star(ctx, 120, 344, 9, "#fff0b0");
      } else {
        circ(ctx, 100, 366, 7, "#ffd76a"); circ(ctx, 124, 362, 7, "#ffd76a"); circ(ctx, 146, 366, 6, "#f4c542");
      }
    } },
    { x: 298, y: 416, r: 26, name: "the starfish", draw(ctx, v) {
      star(ctx, 298, 416, 22, v === 0 ? "#ff7eb6" : "#3f8fe0", 5, -Math.PI / 2 + 0.3);
      circ(ctx, 298, 416, 5, v === 0 ? "#e83e8f" : "#2563ad");
      [[288, 406], [308, 408], [298, 428]].forEach(([x, y]) => circ(ctx, x, y, 2.6, "rgba(255,255,255,0.8)"));
    } },
    { x: 494, y: 176, r: 30, name: "the bubble column", draw(ctx, v) {
      const bubbles = v === 0 ? [[494, 232, 7], [486, 202, 9], [496, 168, 12], [488, 130, 8]] : [[494, 232, 7], [486, 202, 9]];
      for (const [x, y, r] of bubbles) {
        circ(ctx, x, y, r, "rgba(220,248,255,0.35)");
        ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
        circ(ctx, x - r * 0.35, y - r * 0.35, r * 0.28, "rgba(255,255,255,0.9)");
      }
    } },
    { x: 468, y: 318, r: 24, name: "the castle flag", draw(ctx, v) {
      line(ctx, 468, 334, 468, 300, "#8a6a3a", 3);
      poly(ctx, [[468, 300], [494, 308], [468, 317]], v === 0 ? "#e83e63" : "#19c8b9");
    } },
    { x: 66, y: 262, r: 30, name: "the seahorse", draw(ctx, v) {
      if (v === 1) { fish(ctx, 66, 262, 0.7, "#ffd76a", "#e8a33f"); return; }
      ctx.strokeStyle = "#ffb84d"; ctx.lineWidth = 13; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(66, 232); ctx.quadraticCurveTo(84, 258, 66, 282);
      ctx.quadraticCurveTo(52, 300, 68, 306); ctx.stroke();
      circ(ctx, 64, 230, 11, "#ffb84d");
      poly(ctx, [[72, 226], [90, 232], [72, 238]], "#f49a2e");
      circ(ctx, 66, 227, 2.8, "#0b2038");
      tri(ctx, 54, 222, 48, 206, 62, 216, "#ff7eb6");
      ell(ctx, 52, 258, 12, 6, "rgba(255,126,182,0.85)", -0.7);
      ctx.strokeStyle = "rgba(180,100,20,0.6)"; ctx.lineWidth = 2;
      for (const y of [248, 264, 280]) { ctx.beginPath(); ctx.arc(68, y, 9, -0.6, 1.6); ctx.stroke(); }
    } },
    { x: 222, y: 402, r: 26, name: "the clam's pearl", draw(ctx, v) {
      ell(ctx, 222, 414, 26, 13, "#7b5ea7");
      if (v === 0) {
        poly(ctx, [[198, 410], [222, 378], [248, 408]], "#9b7ec4");
        circ(ctx, 222, 404, 10, "#fff6ff");
        circ(ctx, 218, 400, 3.4, "#ffffff");
        glow(ctx, 222, 404, 30, "rgba(255,240,255,0.45)");
      } else {
        ell(ctx, 222, 406, 26, 12, "#9b7ec4");
        ctx.strokeStyle = "#6a4c96"; ctx.lineWidth = 2.2;
        for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(222, 414); ctx.lineTo(222 + i * 11, 398); ctx.stroke(); }
      }
    } },
    { x: 88, y: 74, r: 32, name: "the jellyfish", draw(ctx, v) {
      const body = v === 0 ? "rgba(255,126,182,0.85)" : "rgba(77,208,196,0.85)";
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.arc(88, 72, 26, Math.PI, 0); ctx.closePath(); ctx.fill();
      ell(ctx, 88, 72, 26, 7, body);
      circ(ctx, 78, 58, 4, "rgba(255,255,255,0.7)"); circ(ctx, 96, 52, 3, "rgba(255,255,255,0.7)");
      ctx.strokeStyle = body; ctx.lineWidth = 4; ctx.lineCap = "round";
      for (let i = 0; i < 5; i++) {
        const x = 68 + i * 10;
        ctx.beginPath(); ctx.moveTo(x, 76);
        ctx.quadraticCurveTo(x + 7, 94, x - 3, 112); ctx.stroke();
      }
    } },
    { x: 352, y: 392, r: 26, name: "the coral flower", draw(ctx, v) {
      line(ctx, 352, 428, 352, 400, "#1e9e6a", 5);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        ell(ctx, 352 + Math.cos(a) * 13, 390 + Math.sin(a) * 13, 10, 6.5,
          v === 0 ? "#ff5d7e" : "#ffc94d", a);
      }
      circ(ctx, 352, 390, 7, v === 0 ? "#ffd76a" : "#e8763f");
    } },
  ],
};
