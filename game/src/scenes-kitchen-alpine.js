// scenes-kitchen-alpine.js — Level 3 The Wizard's Kitchen, Level 4 Alpine Cable Cars.
// Same contract as the other scenes: one shared base, differences paint variants.

import { W, H, rng, skyGrad, rect, circ, ell, tri, line, poly, star, glow, text, speckle, vignette } from "./paint.js";

function jar(ctx, x, y, w, h, glass, fill) {
  rect(ctx, x, y, w, h, glass, 6);
  rect(ctx, x + 3, y + h * 0.38, w - 6, h * 0.56, fill, 5);
  rect(ctx, x + 2, y - 7, w - 4, 9, "#8a5a2b", 3);
  rect(ctx, x + 4, y + 5, 5, h - 14, "rgba(255,255,255,0.45)", 2);
}

function candle(ctx, x, y, h, wax = "#f7ead0") {
  rect(ctx, x - 8, y - h, 16, h, wax, 4);
  ell(ctx, x, y - h, 8, 3.4, "#fff6e0");
  rect(ctx, x - 13, y - 3, 26, 6, "#c9a227", 3);
}

function flame(ctx, x, y) {
  glow(ctx, x, y, 34, "rgba(255,180,70,0.5)");
  ell(ctx, x, y, 6, 11, "#ffb84d");
  ell(ctx, x, y + 3, 3.2, 6.5, "#fff3c4");
}

function paintKitchenBase(ctx) {
  const rand = rng(424242);
  skyGrad(ctx, [[0, "#4a2c50"], [0.55, "#6e3a4a"], [1, "#3a2038"]]);
  // stone wall bricks
  for (let r = 0; r < 9; r++) for (let c = 0; c < 8; c++) {
    const x = c * 74 + (r % 2) * 36 - 20, y = 14 + r * 44;
    rect(ctx, x, y, 68, 38, `rgba(255,190,150,${0.045 + rand() * 0.05})`, 6);
  }
  // floor boards + rug (rug medallion is a difference)
  rect(ctx, 0, 396, W, 64, "#4c2c1a");
  for (let i = 0; i < 9; i++) line(ctx, i * 70, 396, i * 70 - 26, 460, "rgba(0,0,0,0.35)", 3);
  ell(ctx, 280, 434, 196, 27, "#7a2440");
  ell(ctx, 280, 434, 172, 21, "#93304f");
  for (let i = 0; i < 14; i++) {
    const x = 128 + i * 23.5;
    poly(ctx, [[x, 422], [x + 8, 434], [x, 446], [x - 8, 434]], "#e8b93f");
  }
  // arched window with night sky (curtain colour is a difference)
  rect(ctx, 238, 34, 92, 128, "#2a1a4a", 40);
  ctx.save();
  ctx.beginPath(); ctx.roundRect(246, 42, 76, 112, 34); ctx.clip();
  skyGrad(ctx, [[0, "#141038"], [1, "#3a2a78"]]);
  for (let i = 0; i < 26; i++) circ(ctx, 248 + rand() * 72, 44 + rand() * 96, 1.3, "#ffeec0");
  circ(ctx, 296, 76, 17, "#ffedb5");
  circ(ctx, 289, 70, 4, "#e8d194");
  poly(ctx, [[246, 154], [272, 118], [298, 140], [322, 122], [322, 154]], "#1d1245");
  ctx.restore();
  ctx.strokeStyle = "#8a5a2b"; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(238, 34, 92, 128, 40); ctx.stroke();
  line(ctx, 284, 38, 284, 160, "#8a5a2b", 5);
  line(ctx, 242, 100, 326, 100, "#8a5a2b", 5);
  rect(ctx, 228, 158, 112, 10, "#6e451c", 3);
  // shelves with jars and books (one potion + one book are differences)
  rect(ctx, 28, 186, 188, 10, "#6e451c", 3);
  rect(ctx, 352, 186, 180, 10, "#6e451c", 3);
  jar(ctx, 40, 140, 30, 46, "rgba(190,240,230,0.5)", "#2ee6c8");
  jar(ctx, 78, 152, 24, 34, "rgba(255,230,190,0.5)", "#e8763f");
  jar(ctx, 150, 146, 27, 40, "rgba(230,210,255,0.5)", "#9b4dff");
  jar(ctx, 184, 156, 22, 30, "rgba(255,220,230,0.5)", "#ff5d7e");
  const bookCols = ["#c22e4d", "#2e8b74", "#3f6fd4", "#e8b93f", "#7b3fd4", "#e8763f"];
  bookCols.forEach((c, i) => {
    if (i === 2) return; // difference book
    rect(ctx, 362 + i * 21, 138, 17, 48, c, 2);
    rect(ctx, 365 + i * 21, 146, 11, 4, "rgba(255,240,200,0.8)");
  });
  jar(ctx, 496, 148, 26, 38, "rgba(220,255,220,0.5)", "#6fbf3f");
  // hanging pans + herbs (one bundle is a difference)
  line(ctx, 30, 216, 216, 216, "#3a2a1a", 5);
  [52, 96, 196].forEach((x, i) => {
    line(ctx, x, 216, x, 232, "#c9c9d4", 2.5);
    circ(ctx, x, 252, 19, i === 1 ? "#8c93a4" : "#5d6474");
    circ(ctx, x, 252, 14, "#39404f");
    circ(ctx, x - 5, 246, 4, "rgba(255,255,255,0.4)");
  });
  line(ctx, 344, 216, 532, 216, "#3a2a1a", 5);
  [372, 416, 500].forEach(x => {
    line(ctx, x, 216, x, 230, "#d9c9a8", 2);
    for (let i = 0; i < 7; i++) {
      const a = -0.7 + i * 0.23;
      ell(ctx, x + Math.sin(a) * 16, 252 + Math.cos(a) * 8, 6, 15, i % 2 ? "#2e8b4e" : "#3fae62", a);
    }
  });
  // fireplace + cauldron (brew is a difference)
  rect(ctx, 56, 286, 168, 124, "#5d3a3a", 8);
  speckle(ctx, rand, 60, 60, 290, 220, 406, ["#6e4646", "#4c2e2e", "#7d5454"], 4);
  poly(ctx, [[84, 410], [92, 322], [140, 300], [188, 322], [196, 410]], "#2a1414");
  glow(ctx, 140, 388, 74, "rgba(255,140,50,0.55)");
  [[104, 402, 17], [140, 394, 23], [176, 402, 17]].forEach(([x, y, r]) => {
    ell(ctx, x, y, r * 0.62, r, "#ff8c2e");
    ell(ctx, x, y + 5, r * 0.34, r * 0.6, "#ffd76a");
  });
  rect(ctx, 92, 404, 96, 11, "#4c2c10", 5);
  ell(ctx, 140, 356, 52, 34, "#23202e");
  ell(ctx, 140, 330, 50, 13, "#33304a");
  line(ctx, 96, 330, 66, 292, "#8c93a4", 4);
  line(ctx, 184, 330, 214, 292, "#8c93a4", 4);
  line(ctx, 176, 322, 214, 272, "#a8743a", 6);
  ell(ctx, 218, 268, 9, 6, "#c9c9d4", 0.6);
  // long table with feast (candles, pumpkin, teapot are differences)
  rect(ctx, 272, 368, 264, 15, "#6e451c", 4);
  rect(ctx, 272, 368, 264, 5, "#a8743a", 2);
  rect(ctx, 288, 383, 13, 44, "#4c2c10");
  rect(ctx, 506, 383, 13, 44, "#4c2c10");
  rect(ctx, 296, 350, 216, 19, "#93304f", 4);
  for (let i = 0; i < 10; i++) circ(ctx, 308 + i * 22, 360, 3, "#e8b93f");
  candle(ctx, 316, 352, 44);
  candle(ctx, 348, 352, 58);
  candle(ctx, 500, 352, 50);
  flame(ctx, 316, 296);
  flame(ctx, 500, 290);
  // bread, cheese, grapes, goblets
  ell(ctx, 404, 348, 30, 15, "#d99a4e");
  for (const dx of [-16, 0, 16]) line(ctx, 404 + dx - 6, 340, 404 + dx + 4, 348, "#a8743a", 3);
  poly(ctx, [[452, 352], [486, 352], [486, 328]], "#ffd76a");
  circ(ctx, 474, 344, 4.5, "#e8b93f"); circ(ctx, 482, 336, 3.4, "#e8b93f");
  [[376, 338], [388, 344], [370, 348], [382, 354]].forEach(([x, y]) => circ(ctx, x, y, 6.5, "#7b3fd4"));
  [428, 520].forEach(x => {
    poly(ctx, [[x - 9, 322], [x + 9, 322], [x + 4, 342], [x - 4, 342]], "#c9a227");
    rect(ctx, x - 2, 342, 4, 9, "#c9a227");
    rect(ctx, x - 8, 351, 16, 4, "#c9a227", 2);
  });
  // owl perch (owl is a difference) + wall clock frame (hands are a difference)
  line(ctx, 40, 108, 150, 108, "#6e451c", 7);
  line(ctx, 52, 108, 40, 132, "#6e451c", 5);
  circ(ctx, 472, 84, 40, "#6e451c");
  circ(ctx, 472, 84, 34, "#f7ead0");
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, 472 + Math.sin(a) * 27, 84 - Math.cos(a) * 27, i % 3 === 0 ? 3.2 : 1.8, "#6e451c");
  }
  vignette(ctx, 0.24);
}

export const kitchenScene = {
  id: "kitchen",
  title: "The Wizard's Kitchen",
  subtitle: "Level 3 of 4 · Hard",
  par: 210,
  paint(ctx, variant) {
    paintKitchenBase(ctx);
    for (const d of this.diffs) d.draw(ctx, variant);
  },
  diffs: [
    { x: 472, y: 84, r: 34, name: "the clock hands", draw(ctx, v) {
      const hour = v === 0 ? -0.5 : 2.4, minute = v === 0 ? 0.9 : -1.8;
      line(ctx, 472, 84, 472 + Math.sin(hour) * 17, 84 - Math.cos(hour) * 17, "#3a2158", 5);
      line(ctx, 472, 84, 472 + Math.sin(minute) * 25, 84 - Math.cos(minute) * 25, "#3a2158", 3.6);
      circ(ctx, 472, 84, 4.5, "#c22e4d");
    } },
    { x: 96, y: 72, r: 36, name: "the owl", draw(ctx, v) {
      ell(ctx, 96, 78, 24, 30, "#7a5230");
      ell(ctx, 96, 88, 16, 20, "#d9b98a");
      circ(ctx, 96, 52, 19, "#8a5f38");
      tri(ctx, 80, 42, 84, 28, 92, 40, "#7a5230");
      tri(ctx, 100, 40, 108, 28, 112, 42, "#7a5230");
      circ(ctx, 88, 52, 8, "#f7ead0"); circ(ctx, 104, 52, 8, "#f7ead0");
      if (v === 0) { circ(ctx, 88, 52, 3.6, "#241243"); circ(ctx, 104, 52, 3.6, "#241243"); }
      else {
        line(ctx, 82, 52, 94, 52, "#241243", 3);
        line(ctx, 98, 52, 110, 52, "#241243", 3);
        star(ctx, 126, 34, 7, "#ffe9a8");
      }
      tri(ctx, 92, 59, 100, 59, 96, 66, "#e8a33f");
      ell(ctx, 74, 80, 9, 20, "#6e451c", 0.35);
      ell(ctx, 118, 80, 9, 20, "#6e451c", -0.35);
      line(ctx, 86, 106, 86, 112, "#e8a33f", 3.4);
      line(ctx, 106, 106, 106, 112, "#e8a33f", 3.4);
    } },
    { x: 124, y: 162, r: 26, name: "the potion bottle", draw(ctx, v) {
      circ(ctx, 124, 168, 19, v === 0 ? "#2ee6c8" : "#ff5d7e");
      rect(ctx, 117, 138, 14, 18, v === 0 ? "#1fbfa5" : "#e83e63", 3);
      rect(ctx, 115, 131, 18, 9, "#8a5a2b", 3);
      circ(ctx, 117, 162, 4.5, "rgba(255,255,255,0.65)");
      circ(ctx, 130, 174, 3, "rgba(255,255,255,0.5)");
      glow(ctx, 124, 166, 36, v === 0 ? "rgba(46,230,200,0.35)" : "rgba(255,93,126,0.35)");
    } },
    { x: 348, y: 282, r: 24, name: "the middle candle", draw(ctx, v) {
      if (v === 0) flame(ctx, 348, 282);
      else { ctx.strokeStyle = "rgba(230,225,255,0.75)"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(348, 290); ctx.quadraticCurveTo(338, 272, 350, 258); ctx.stroke(); }
    } },
    { x: 462, y: 318, r: 28, name: "the pumpkin", draw(ctx, v) {
      ell(ctx, 462, 322, 27, 22, "#e8763f");
      for (const dx of [-15, 0, 15]) {
        ctx.strokeStyle = "rgba(160,70,20,0.6)"; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.ellipse(462 + dx, 322, 9, 20, 0, 0, Math.PI * 2); ctx.stroke();
      }
      rect(ctx, 457, 296, 9, 10, "#2e8b4e", 3);
      if (v === 0) {
        tri(ctx, 446, 316, 454, 308, 456, 318, "#3a1c08");
        tri(ctx, 468, 318, 470, 308, 478, 316, "#3a1c08");
        poly(ctx, [[446, 330], [478, 330], [470, 340], [462, 333], [454, 340]], "#3a1c08");
        glow(ctx, 462, 322, 40, "rgba(255,170,60,0.4)");
      } else { circ(ctx, 452, 316, 3.4, "#a34d16"); circ(ctx, 472, 316, 3.4, "#a34d16"); }
    } },
    { x: 140, y: 330, r: 34, name: "the cauldron brew", draw(ctx, v) {
      ell(ctx, 140, 330, 46, 11, v === 0 ? "#59d95e" : "#b44dff");
      circ(ctx, 118, 326, 7, v === 0 ? "#8bf58b" : "#d19bff");
      circ(ctx, 146, 323, 9, v === 0 ? "#8bf58b" : "#d19bff");
      circ(ctx, 166, 328, 6, v === 0 ? "#8bf58b" : "#d19bff");
      glow(ctx, 140, 326, 56, v === 0 ? "rgba(89,217,94,0.4)" : "rgba(180,77,255,0.4)");
      if (v === 0) star(ctx, 140, 300, 7, "#c8ffc8");
    } },
    { x: 412, y: 162, r: 24, name: "the spell book", draw(ctx, v) {
      rect(ctx, 404, 138, 17, 48, v === 0 ? "#3f6fd4" : "#e83e63", 2);
      rect(ctx, 407, 146, 11, 4, "rgba(255,240,200,0.85)");
      star(ctx, 412, 166, 5.5, "#ffd76a");
    } },
    { x: 248, y: 96, r: 26, name: "the window curtain", draw(ctx, v) {
      const c = v === 0 ? "#93304f" : "#128a74";
      poly(ctx, [[240, 40], [266, 40], [258, 128], [244, 150], [240, 96]], c);
      poly(ctx, [[328, 40], [302, 40], [310, 128], [324, 150], [328, 96]], c);
      circ(ctx, 252, 132, 5, "#ffd76a"); circ(ctx, 316, 132, 5, "#ffd76a");
    } },
    { x: 148, y: 250, r: 26, name: "the hanging bundle", draw(ctx, v) {
      line(ctx, 148, 216, 148, 230, "#d9c9a8", 2);
      if (v === 0) {
        for (let i = 0; i < 7; i++) {
          const a = -0.7 + i * 0.23;
          ell(ctx, 148 + Math.sin(a) * 16, 254 + Math.cos(a) * 8, 6, 15, i % 2 ? "#e83e63" : "#ff7eb6", a);
        }
      } else {
        [[138, 244], [158, 244], [148, 258], [136, 264], [160, 264]].forEach(([x, y]) => {
          ell(ctx, x, y, 10, 13, "#f7ead0");
          tri(ctx, x - 4, y - 12, x + 4, y - 12, x, y - 20, "#d9c9a8");
        });
      }
    } },
    { x: 280, y: 434, r: 26, name: "the rug medallion", draw(ctx, v) {
      poly(ctx, [[280, 412], [304, 434], [280, 456], [256, 434]], v === 0 ? "#2ee6c8" : "#ffc94d");
      poly(ctx, [[280, 422], [293, 434], [280, 446], [267, 434]], "#7a2440");
      circ(ctx, 280, 434, 4.5, v === 0 ? "#2ee6c8" : "#ffc94d");
    } },
    { x: 526, y: 430, r: 24, name: "the kitchen mouse", draw(ctx, v) {
      if (v === 1) { ell(ctx, 526, 440, 20, 6, "rgba(0,0,0,0.3)"); return; }
      ell(ctx, 524, 432, 17, 11, "#9aa3b5");
      circ(ctx, 508, 426, 9, "#9aa3b5");
      circ(ctx, 503, 418, 6, "#9aa3b5"); circ(ctx, 503, 418, 3.2, "#ffb3c8");
      circ(ctx, 505, 425, 2.2, "#241243");
      circ(ctx, 499, 430, 2.4, "#ff8fb0");
      ctx.strokeStyle = "#e8a8bc"; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(540, 436); ctx.quadraticCurveTo(556, 428, 552, 412); ctx.stroke();
      ell(ctx, 516, 434, 9, 6, "#c9d2e0");
    } },
    { x: 382, y: 312, r: 26, name: "the teapot", draw(ctx, v) {
      ell(ctx, 382, 318, 22, 17, v === 0 ? "#3f6fd4" : "#e8763f");
      poly(ctx, [[362, 314], [344, 304], [360, 326]], v === 0 ? "#3159ad" : "#c25a24");
      ctx.strokeStyle = v === 0 ? "#3159ad" : "#c25a24"; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(406, 316, 11, -1.2, 1.2); ctx.stroke();
      circ(ctx, 382, 300, 6, "#ffd76a");
      if (v === 0) {
        ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(346, 300); ctx.quadraticCurveTo(338, 284, 348, 272); ctx.stroke();
      }
    } },
  ],
};

function pine(ctx, x, y, s, tone = "#14532d") {
  rect(ctx, x - 4 * s, y - 16 * s, 8 * s, 18 * s, "#5d3a17");
  tri(ctx, x - 30 * s, y - 12 * s, x + 30 * s, y - 12 * s, x, y - 58 * s, tone);
  tri(ctx, x - 24 * s, y - 42 * s, x + 24 * s, y - 42 * s, x, y - 84 * s, tone);
  tri(ctx, x - 17 * s, y - 68 * s, x + 17 * s, y - 68 * s, x, y - 104 * s, tone);
  ctx.strokeStyle = "rgba(255,255,255,0.75)"; ctx.lineWidth = 3.4 * s; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 16 * s, y - 44 * s); ctx.lineTo(x, y - 80 * s); ctx.lineTo(x + 15 * s, y - 45 * s); ctx.stroke();
}

function cableCar(ctx, x, y, body, roof) {
  line(ctx, x, y - 44, x, y - 16, "#33304a", 5);
  circ(ctx, x, y - 46, 7, "#33304a");
  rect(ctx, x - 34, y - 18, 68, 12, roof, 5);
  rect(ctx, x - 30, y - 8, 60, 46, body, 8);
  rect(ctx, x - 24, y - 2, 20, 22, "#cfeeff", 3);
  rect(ctx, x + 4, y - 2, 20, 22, "#cfeeff", 3);
  rect(ctx, x - 30, y + 26, 60, 7, "rgba(0,0,0,0.25)", 3);
  circ(ctx, x - 14, y + 12, 3, "#ffd76a");
}

function paintAlpineBase(ctx) {
  const rand = rng(1357911);
  skyGrad(ctx, [[0, "#2a3a8f"], [0.38, "#6a7fd4"], [0.62, "#f2a65e"], [0.8, "#ffd9a0"], [1, "#eaf6ff"]]);
  speckle(ctx, rand, 50, 0, 8, W, 120, ["rgba(255,255,255,0.7)"], 1.5);
  // far peaks
  poly(ctx, [[-20, 300], [90, 130], [180, 240], [280, 96], [380, 230], [470, 140], [580, 300]], "#5d6fb8");
  [[90, 130, 46], [280, 96, 56], [470, 140, 44]].forEach(([x, y, w]) => {
    poly(ctx, [[x - w, y + w * 1.05], [x, y], [x + w, y + w * 1.05],
      [x + w * 0.4, y + w * 0.72], [x + w * 0.12, y + w * 0.95], [x - w * 0.2, y + w * 0.66], [x - w * 0.45, y + w * 0.9]], "#ffffff");
  });
  poly(ctx, [[-20, 340], [120, 220], [250, 320], [400, 226], [580, 340], [580, 460], [-20, 460]], "#8fb4dd");
  poly(ctx, [[86, 252], [120, 220], [156, 254], [132, 244], [116, 258], [100, 242]], "#ffffff");
  poly(ctx, [[362, 258], [400, 226], [438, 260], [414, 248], [398, 262], [382, 246]], "#ffffff");
  // snowy ground + frozen lake (ice fish is a difference)
  rect(ctx, 0, 356, W, 104, "#f2f8ff");
  ell(ctx, 196, 436, 150, 24, "#bfe6f7");
  ell(ctx, 196, 433, 132, 19, "#d8f2fd");
  ctx.strokeStyle = "rgba(120,190,230,0.7)"; ctx.lineWidth = 2;
  for (const [x, y, len, a] of [[110, 430, 46, 0.2], [250, 444, 58, -0.15], [170, 424, 34, 0.5]]) {
    line(ctx, x, y, x + Math.cos(a) * len, y + Math.sin(a) * len, "rgba(120,190,230,0.7)", 2);
  }
  speckle(ctx, rand, 180, 0, 360, W, 458, ["#ffffff", "#dceefc", "#c4dff5"], 2.6);
  // pine forest edges (decorated tree is a difference)
  pine(ctx, 34, 392, 1.05);
  pine(ctx, 528, 398, 1.15, "#0f4426");
  pine(ctx, 492, 380, 0.8);
  pine(ctx, 388, 384, 0.66);
  pine(ctx, 250, 378, 0.58, "#1a6b3c");
  // cable lines (cars are differences)
  line(ctx, -10, 168, 570, 96, "#2a2440", 3);
  line(ctx, -10, 184, 570, 112, "#2a2440", 2.2);
  // cabin (flag, window, smoke are differences)
  rect(ctx, 424, 322, 104, 66, "#8a5a2b", 4);
  for (let i = 0; i < 4; i++) line(ctx, 424, 336 + i * 14, 528, 336 + i * 14, "rgba(60,32,8,0.5)", 2.6);
  poly(ctx, [[412, 326], [476, 282], [540, 326]], "#6e451c");
  poly(ctx, [[412, 326], [476, 282], [540, 326], [524, 326], [476, 294], [428, 326]], "#ffffff");
  rect(ctx, 496, 292, 15, 30, "#7d5454");
  rect(ctx, 462, 346, 28, 42, "#5d3a17", 3);
  circ(ctx, 484, 368, 3, "#ffd76a");
  rect(ctx, 434, 338, 20, 20, "#ffd76a", 2);
  line(ctx, 444, 338, 444, 358, "#6e451c", 2.4);
  // sled + logs + lantern post
  rect(ctx, 356, 404, 52, 7, "#c22e4d", 3);
  line(ctx, 360, 411, 404, 411, "#8c93a4", 3.4);
  line(ctx, 366, 404, 366, 411, "#8c93a4", 3);
  line(ctx, 398, 404, 398, 411, "#8c93a4", 3);
  [[318, 420], [336, 420], [327, 406]].forEach(([x, y]) => {
    circ(ctx, x, y, 10, "#a8743a"); circ(ctx, x, y, 6, "#d9b98a"); circ(ctx, x, y, 2.4, "#8a5a2b");
  });
  line(ctx, 300, 412, 300, 352, "#33304a", 5);
  glow(ctx, 300, 344, 40, "rgba(255,205,90,0.5)");
  rect(ctx, 290, 332, 20, 24, "#ffd76a", 4);
  tri(ctx, 287, 333, 313, 333, 300, 320, "#33304a");
  vignette(ctx, 0.14);
}

export const alpineScene = {
  id: "alpine",
  title: "Alpine Cable Cars",
  subtitle: "Level 4 of 4 · Expert",
  par: 240,
  paint(ctx, variant) {
    paintAlpineBase(ctx);
    for (const d of this.diffs) d.draw(ctx, variant);
  },
  diffs: [
    { x: 82, y: 72, r: 36, name: "the morning sun", draw(ctx, v) {
      glow(ctx, 82, 72, 84, "rgba(255,214,120,0.55)");
      if (v === 0) {
        ctx.strokeStyle = "#ffc94d"; ctx.lineWidth = 5; ctx.lineCap = "round";
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2 + 0.4;
          line(ctx, 82 + Math.cos(a) * 34, 72 + Math.sin(a) * 34,
            82 + Math.cos(a) * 46, 72 + Math.sin(a) * 46, "#ffc94d", 5);
        }
      }
      circ(ctx, 82, 72, 27, "#ffd76a");
      circ(ctx, 82, 72, 21, "#ffe9a8");
      if (v === 1) { circ(ctx, 74, 68, 3, "#b9821e"); circ(ctx, 90, 68, 3, "#b9821e");
        ctx.strokeStyle = "#b9821e"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(82, 76, 9, 0.25, Math.PI - 0.25); ctx.stroke(); }
    } },
    { x: 306, y: 158, r: 40, name: "the red cable car", draw(ctx, v) {
      cableCar(ctx, 306, 158, v === 0 ? "#e83e63" : "#128a74", "#33304a");
    } },
    { x: 128, y: 196, r: 38, name: "the blue cable car passenger", draw(ctx, v) {
      cableCar(ctx, 128, 196, "#3f6fd4", "#e8b93f");
      if (v === 0) {
        circ(ctx, 114, 200, 8, "#f2c49b");
        poly(ctx, [[105, 196], [123, 196], [114, 184]], "#e83e63");
        circ(ctx, 114, 183, 3.4, "#ffffff");
      } else { star(ctx, 114, 200, 7, "#ffd76a"); }
    } },
    { x: 476, y: 268, r: 24, name: "the cabin flag", draw(ctx, v) {
      line(ctx, 476, 284, 476, 248, "#5d3a17", 3.4);
      poly(ctx, [[476, 248], [502, 256], [476, 265]], v === 0 ? "#e83e63" : "#ffc94d");
    } },
    { x: 512, y: 348, r: 20, name: "the cabin window", draw(ctx, v) {
      rect(ctx, 502, 338, 20, 20, v === 0 ? "#ffd76a" : "#2a3a5e", 2);
      if (v === 0) glow(ctx, 512, 348, 26, "rgba(255,205,90,0.45)");
      line(ctx, 512, 338, 512, 358, "#6e451c", 2.4);
    } },
    { x: 503, y: 272, r: 24, name: "the chimney smoke", draw(ctx, v) {
      if (v === 0) {
        circ(ctx, 504, 280, 8, "rgba(255,255,255,0.85)");
        circ(ctx, 512, 264, 11, "rgba(255,255,255,0.65)");
        circ(ctx, 524, 246, 14, "rgba(255,255,255,0.45)");
      } else { star(ctx, 508, 266, 8, "#ffffff"); circ(ctx, 528, 248, 3, "#ffffff"); }
    } },
    { x: 150, y: 386, r: 32, name: "the skier", draw(ctx, v) {
      line(ctx, 128, 420, 178, 420, "#e83e63", 4.4);
      line(ctx, 140, 412, 150, 388, "#2a3a8f", 7);
      line(ctx, 164, 412, 156, 388, "#2a3a8f", 7);
      line(ctx, 153, 390, 146, 360, v === 0 ? "#128a74" : "#7b3fd4", 13);
      circ(ctx, 144, 348, 11, "#f2c49b");
      poly(ctx, [[132, 344], [156, 344], [144, 330]], "#e83e63");
      circ(ctx, 144, 329, 4, "#ffffff");
      line(ctx, 148, 368, 172, 382, "#128a74", 6);
      line(ctx, 172, 382, 180, 416, "#8c93a4", 2.6);
      const scarf = v === 0 ? "#ffc94d" : "#ff5d7e";
      rect(ctx, 134, 354, 20, 8, scarf, 4);
      poly(ctx, [[136, 360], [112, 370], [134, 372]], scarf);
    } },
    { x: 78, y: 330, r: 42, name: "the decorated pine", draw(ctx, v) {
      pine(ctx, 78, 386, 1.25, "#14532d");
      if (v === 0) {
        const cols = ["#ff5d7e", "#ffd76a", "#4dd0c4", "#ff9e57"];
        for (let i = 0; i < 14; i++) {
          const t = i / 13, y = 368 - t * 92, spread = 30 * (1 - t * 0.75);
          circ(ctx, 78 + Math.sin(i * 2.4) * spread, y, 4.2, cols[i % 4]);
        }
        star(ctx, 78, 262, 10, "#ffd76a");
      }
    } },
    { x: 438, y: 76, r: 30, name: "the bird flock", draw(ctx, v) {
      const birds = v === 0 ? [[408, 84], [438, 66], [468, 86], [448, 100]] : [[408, 84], [468, 86]];
      ctx.strokeStyle = "#2a2440"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
      for (const [x, y] of birds) {
        ctx.beginPath();
        ctx.moveTo(x - 11, y); ctx.quadraticCurveTo(x - 4, y - 8, x, y);
        ctx.quadraticCurveTo(x + 4, y - 8, x + 11, y);
        ctx.stroke();
      }
    } },
    { x: 352, y: 392, r: 34, name: "the snowman", draw(ctx, v) {
      circ(ctx, 352, 416, 24, "#ffffff");
      circ(ctx, 352, 380, 17, "#ffffff");
      circ(ctx, 352, 354, 12.5, "#ffffff");
      circ(ctx, 348, 351, 2.2, "#241243"); circ(ctx, 357, 351, 2.2, "#241243");
      poly(ctx, [[352, 356], [368, 359], [352, 361]], "#ff8c2e");
      rect(ctx, 340, 366, 24, 7, v === 0 ? "#e83e63" : "#128a74", 3.5);
      poly(ctx, [[360, 372], [376, 384], [364, 388]], v === 0 ? "#e83e63" : "#128a74");
      circ(ctx, 352, 384, 2.8, "#241243"); circ(ctx, 352, 396, 2.8, "#241243");
      line(ctx, 336, 380, 316, 364, "#6e451c", 4);
      line(ctx, 368, 380, 388, 366, "#6e451c", 4);
      if (v === 0) { rect(ctx, 341, 336, 22, 6, "#241243", 2); rect(ctx, 345, 320, 14, 17, "#241243", 2); }
    } },
    { x: 206, y: 434, r: 28, name: "the fish under the ice", draw(ctx, v) {
      if (v === 0) {
        ell(ctx, 206, 434, 24, 10, "rgba(232,126,63,0.9)");
        tri(ctx, 184, 434, 170, 425, 170, 443, "rgba(201,79,48,0.9)");
        circ(ctx, 218, 431, 2.8, "#0b2038");
        circ(ctx, 232, 424, 3.4, "rgba(255,255,255,0.85)");
        circ(ctx, 240, 418, 2.4, "rgba(255,255,255,0.85)");
      } else {
        ctx.strokeStyle = "rgba(90,160,220,0.8)"; ctx.lineWidth = 2.2;
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          line(ctx, 206, 434, 206 + Math.cos(a) * 20, 434 + Math.sin(a) * 9, "rgba(90,160,220,0.8)", 2.2);
        }
      }
    } },
    { x: 280, y: 104, r: 24, name: "the summit flag", draw(ctx, v) {
      if (v === 0) {
        line(ctx, 280, 98, 280, 72, "#33304a", 3);
        poly(ctx, [[280, 72], [302, 79], [280, 87]], "#e83e63");
      } else { star(ctx, 280, 84, 8, "#ffffff"); }
    } },
  ],
};
