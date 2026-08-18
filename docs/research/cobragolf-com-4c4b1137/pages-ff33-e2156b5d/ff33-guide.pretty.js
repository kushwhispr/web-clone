let lang = "en";
window.location.href.includes("/fr") && (lang = "fr");
const translations = {
  en: {
    higher: "higher",
    lower: "lower",
    upright: "upright",
    flat: "flat",
    right: "right",
    left: "left",
    strong: "strong",
    weak: "weak",
  },
  fr: {
    higher: "plus haut",
    lower: "plus bas",
    upright: "redress\xE9",
    flat: "aplati",
    right: "droite",
    left: "gauche",
    strong: "strong",
    weak: "weak",
  },
  ja: {
    higher: "higher",
    lower: "lower",
    upright: "\u30A2\u30C3\u30D7\u30E9\u30A4\u30C8",
    flat: "\u30D5\u30E9\u30C3\u30C8",
    right: "\u53F3\u65B9\u5411",
    left: "\u5DE6\u65B9\u5411",
    strong: "strong",
    weak: "weak",
  },
};
let sel_hand = "right";
const canvas = document.getElementById("myCanvas"),
  ctx = canvas.getContext("2d"),
  startX = 300,
  startY = 900;
let animFrameId = null;
function bezierPoint(t, p0x, p0y, p1x, p1y, p2x, p2y, p3x, p3y) {
  const mt = 1 - t;
  return {
    x:
      mt * mt * mt * p0x +
      3 * mt * mt * t * p1x +
      3 * mt * t * t * p2x +
      t * t * t * p3x,
    y:
      mt * mt * mt * p0y +
      3 * mt * mt * t * p1y +
      3 * mt * t * t * p2y +
      t * t * t * p3y,
  };
}
function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}
function drawCurve(cp1x, cp1y, cp2x, cp2y, endX, endY) {
  animFrameId && cancelAnimationFrame(animFrameId);
  const totalFrames = 55;
  let frame = 0;
  function animate() {
    frame++;
    const rawT = Math.min(frame / totalFrames, 1),
      t = easeOutCubic(rawT);
    (ctx.clearRect(0, 0, 600, 900),
      ctx.beginPath(),
      ctx.moveTo(startX, startY));
    const steps = 60;
    for (let i = 1; i <= steps; i++) {
      const st = (i / steps) * t,
        pt = bezierPoint(
          st,
          startX,
          startY,
          cp1x,
          cp1y,
          cp2x,
          cp2y,
          endX,
          endY,
        );
      ctx.lineTo(pt.x, pt.y);
    }
    ((ctx.lineWidth = 3),
      (ctx.strokeStyle = "rgba(76,187,23,1)"),
      (ctx.lineCap = "round"),
      (ctx.lineJoin = "round"),
      ctx.stroke(),
      rawT < 1
        ? (animFrameId = requestAnimationFrame(animate))
        : (animFrameId = null));
  }
  animate();
}
function createMandala() {
  const mandalaGridContainer = document.querySelector(
    ".mandala-grid-container",
  );
  for (let row = 7; row > -8; row--)
    for (let col = -7; col < 8; col++) {
      const gridItem = document.createElement("div"),
        gridItemContent = document.createElement("div");
      (gridItem.classList.add("grid-item"),
        gridItem.setAttribute("data-x", col),
        gridItem.setAttribute("data-y", row),
        gridItemContent.classList.add("grid-item-content"));
      const coord = col + "," + row,
        assignIntersect = () => {
          (gridItemContent.classList.add("mandala-node"),
            (gridItemContent.innerHTML = "&nbsp;"),
            gridItemContent.addEventListener("click", () =>
              clickMandalaHandler(gridItemContent),
            ));
        },
        assignTracerCoords = (cp1x, cp1y, cp2x, cp2y, eX, eY) => {
          ((gridItem.dataset.cp1x = cp1x),
            (gridItem.dataset.cp1y = cp1y),
            (gridItem.dataset.cp2x = cp2x),
            (gridItem.dataset.cp2y = cp2y),
            (gridItem.dataset.endX = eX),
            (gridItem.dataset.endY = eY));
        };
      switch (coord) {
        case "0,0":
          (assignIntersect(), assignTracerCoords(327, -57, 281, 360, 281, 596));
          break;
        case "0,6":
          (assignIntersect(),
            assignTracerCoords(335, -217, 275, -115, 282, 597));
          break;
        case "4,4":
          (assignIntersect(), assignTracerCoords(422, 99, 514, -206, 514, 612));
          break;
        case "6,0":
          (assignIntersect(), assignTracerCoords(518, 225, 576, 103, 576, 612));
          break;
        case "4,-4":
          (assignIntersect(), assignTracerCoords(359, 651, 496, 267, 496, 603));
          break;
        case "0,-6":
          (assignIntersect(), assignTracerCoords(322, 613, 304, 446, 281, 596));
          break;
        case "-4,-4":
          (assignIntersect(), assignTracerCoords(234, 651, 103, 256, 103, 603));
          break;
        case "-6,0":
          (assignIntersect(), assignTracerCoords(78, 226, 23, 103, 23, 612));
          break;
        case "-4,4":
          (assignIntersect(), assignTracerCoords(177, 91, 85, -204, 85, 612));
          break;
        case "1,2":
          (assignIntersect(), assignTracerCoords(308, 197, 352, -71, 352, 605));
          break;
        case "2,1":
          (assignIntersect(),
            assignTracerCoords(300, 528, 415, -144, 418, 608));
          break;
        case "2,-1":
          (assignIntersect(), assignTracerCoords(368, 231, 406, 190, 406, 600));
          break;
        case "1,-2":
          (assignIntersect(), assignTracerCoords(299, 357, 355, 208, 355, 600));
          break;
        case "-1,-2":
          (assignIntersect(), assignTracerCoords(299, 367, 250, 212, 243, 600));
          break;
        case "-2,-1":
          (assignIntersect(), assignTracerCoords(230, 231, 193, 188, 193, 600));
          break;
        case "-2,1":
          (assignIntersect(),
            assignTracerCoords(299, 529, 183, -144, 184, 608));
          break;
        case "-1,2":
          (assignIntersect(), assignTracerCoords(290, 197, 246, -71, 246, 605));
          break;
        case "0,4":
          (assignIntersect(), assignTracerCoords(333, -204, 281, 53, 281, 596));
          break;
        case "3,3":
          (assignIntersect(),
            assignTracerCoords(355, 206, 462, -157, 462, 612));
          break;
        case "4,0":
          (assignIntersect(), assignTracerCoords(457, 217, 499, 115, 499, 610));
          break;
        case "3,-3":
          (assignIntersect(), assignTracerCoords(369, 407, 444, 258, 444, 610));
          break;
        case "0,-4":
          (assignIntersect(), assignTracerCoords(326, 435, 292, 367, 281, 596));
          break;
        case "-3,-3":
          (assignIntersect(), assignTracerCoords(229, 407, 155, 258, 155, 610));
          break;
        case "-4,0":
          (assignIntersect(), assignTracerCoords(142, 215, 100, 115, 100, 610));
          break;
        case "-3,3":
          (assignIntersect(),
            assignTracerCoords(243, 205, 137, -157, 137, 612));
          break;
        case "2,5":
          (assignIntersect(),
            assignTracerCoords(387, -135, 399, -103, 399, 607));
          break;
        case "5,2":
          (assignIntersect(), assignTracerCoords(438, 219, 560, -77, 560, 613));
          break;
        case "5,-2":
          (assignIntersect(), assignTracerCoords(438, 390, 544, 194, 544, 614));
          break;
        case "2,-5":
          (assignIntersect(), assignTracerCoords(299, 673, 401, 333, 401, 604));
          break;
        case "-2,-5":
          (assignIntersect(), assignTracerCoords(300, 675, 198, 333, 198, 604));
          break;
        case "-5,-2":
          (assignIntersect(), assignTracerCoords(161, 390, 54, 194, 54, 614));
          break;
        case "-5,2":
          (assignIntersect(), assignTracerCoords(161, 219, 39, -77, 39, 613));
          break;
        case "-2,5":
          (assignIntersect(),
            assignTracerCoords(212, -135, 200, -103, 200, 607));
          break;
      }
      (gridItem.appendChild(gridItemContent),
        mandalaGridContainer.appendChild(gridItem));
    }
}
function clickMandalaHandler(nodeEl) {
  const parent = nodeEl.parentElement,
    { cp1x, cp1y, cp2x, cp2y, endX, endY } = parent.dataset;
  (cp1x !== void 0 && drawCurve(+cp1x, +cp1y, +cp2x, +cp2y, +endX, +endY),
    document
      .querySelectorAll(".mandala-node")
      .forEach((n) => n.classList.remove("ff-active")),
    nodeEl.classList.add("ff-active"),
    document
      .querySelector(".mandala-grid-container")
      .classList.add("curve-active"),
    (document.getElementById("submitContainer").style.display = "flex"));
}
function create_ffGrid(hand) {
  const ffScale = [
      "",
      "+2",
      "+1.7",
      "+1.4",
      "+1",
      "+0.7",
      "+0.3",
      "STD",
      "-0.3",
      "-0.7",
      "-1",
      "-1.4",
      "-1.7",
      "-2",
      "",
    ],
    gridContainer = document.querySelector(".grid-container");
  gridContainer.innerHTML = "";
  let ff_yIndex = 0;
  for (let row = 7; row > -8; row--) {
    row === 7 ? (ff_yIndex = 0) : ff_yIndex++;
    let ff_xIndex = 0;
    for (let col = -7; col < 8; col++) {
      col === -7 ? (ff_xIndex = 0) : ff_xIndex++;
      const gridItem = document.createElement("div"),
        gridItemContent = document.createElement("div");
      (gridItem.classList.add("grid-item"),
        gridItem.setAttribute("data-x", col),
        gridItem.setAttribute("data-y", row),
        gridItem.setAttribute("data-loft", ffScale[ff_yIndex]),
        gridItem.setAttribute(
          "data-lie",
          hand === "left"
            ? [...ffScale].reverse()[ff_xIndex]
            : ffScale[ff_xIndex],
        ),
        gridItemContent.classList.add("grid-item-content"));
      const coord = col + "," + row,
        assignIntersect = (id) => {
          (gridItem.setAttribute("id", id),
            (gridItemContent.innerHTML = id.toUpperCase()),
            gridItemContent.addEventListener("click", () =>
              clickFFHandler(id),
            ));
        },
        assignDupes = (d) => gridItem.setAttribute("data-dupes", d),
        assignRecs = (r) => gridItem.setAttribute("data-recs", r);
      switch (coord) {
        case "0,0":
          (gridItemContent.classList.add("primary-node"),
            assignIntersect("a1"),
            assignDupes(["b2", "c3", "d4", "h8", "g7", "f6", "e5"]));
          break;
        case "0,6":
          (gridItemContent.classList.add("secondary-node"),
            assignIntersect("c7"),
            assignRecs(["d6", "c8", "b7"]));
          break;
        case "4,4":
          (gridItemContent.classList.add("secondary-node"),
            assignIntersect("b6"),
            assignRecs(["a7", "b7", "a6"]));
          break;
        case "6,0":
          (gridItemContent.classList.add("secondary-node"),
            assignIntersect("a5"),
            assignRecs(["b4", "a6", "a4"]));
          break;
        case "4,-4":
          (gridItemContent.classList.add("secondary-node"),
            assignIntersect("h4"),
            assignRecs(["g4", "a3", "a4"]));
          break;
        case "0,-6":
          (gridItemContent.classList.add("secondary-node"),
            assignIntersect("g3"),
            assignRecs(["f3", "f4", "g4"]));
          break;
        case "-4,-4":
          (gridItemContent.classList.add("secondary-node"),
            assignIntersect("f2"),
            assignRecs(["f1", "g1", "f3"]));
          break;
        case "-6,0":
          (gridItemContent.classList.add("secondary-node"),
            assignIntersect("e1"),
            assignRecs(["d1", "d2", "f1"]));
          break;
        case "-4,4":
          (gridItemContent.classList.add("secondary-node"),
            assignIntersect("d8"),
            assignRecs(["d1", "c1", "c8"]));
          break;
        case "1,2":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("a8"),
            assignDupes(["d5"]),
            assignRecs(["d6", "a7"]));
          break;
        case "2,1":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("c4"),
            assignDupes(["h7"]),
            assignRecs(["a7", "b4"]));
          break;
        case "2,-1":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("b3"),
            assignDupes(["g6"]),
            assignRecs(["b4", "a3"]));
          break;
        case "1,-2":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("a2"),
            assignDupes(["f5"]),
            assignRecs(["f4", "a3"]));
          break;
        case "-1,-2":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("h1"),
            assignDupes(["e4"]),
            assignRecs(["g1", "f4"]));
          break;
        case "-2,-1":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("d3"),
            assignDupes(["g8"]),
            assignRecs(["d2", "g1"]));
          break;
        case "-2,1":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("c2"),
            assignDupes(["f7"]),
            assignRecs(["d2", "c1"]));
          break;
        case "-1,2":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("b1"),
            assignDupes(["e6"]),
            assignRecs(["c1", "d6"]));
          break;
        case "0,4":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("d6"),
            assignDupes(["b8"]),
            assignRecs(["c7", "c8", "b7"]));
          break;
        case "3,3":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("a7"),
            assignDupes(["c5"]),
            assignRecs(["b6", "b7", "a6"]));
          break;
        case "4,0":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("b4"),
            assignDupes(["h6"]),
            assignRecs(["a5", "a6", "a4"]));
          break;
        case "3,-3":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("a3"),
            assignDupes(["g5"]),
            assignRecs(["h4", "g4", "a4"]));
          break;
        case "0,-4":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("f4"),
            assignDupes(["h2"]),
            assignRecs(["g3", "f3", "g4"]));
          break;
        case "-3,-3":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("g1"),
            assignDupes(["e3"]),
            assignRecs(["f2", "f1", "f3"]));
          break;
        case "-4,0":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("d2"),
            assignDupes(["f8"]),
            assignRecs(["e1", "d1", "f1"]));
          break;
        case "-3,3":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("c1"),
            assignDupes(["e7"]),
            assignRecs(["d8", "d1", "c8"]));
          break;
        case "2,5":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("b7"),
            assignDupes(["c6"]),
            assignRecs(["c7", "b6"]));
          break;
        case "5,2":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("a6"),
            assignDupes(["b5"]),
            assignRecs(["b6", "a5"]));
          break;
        case "5,-2":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("a4"),
            assignDupes(["h5"]),
            assignRecs(["a5", "h4"]));
          break;
        case "2,-5":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("g4"),
            assignDupes(["h3"]),
            assignRecs(["g3", "h4"]));
          break;
        case "-2,-5":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("f3"),
            assignDupes(["g2"]),
            assignRecs(["f2", "g3"]));
          break;
        case "-5,-2":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("f1"),
            assignDupes(["e2"]),
            assignRecs(["e1", "f2"]));
          break;
        case "-5,2":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("d1"),
            assignDupes(["d8"]),
            assignRecs(["e1", "d8"]));
          break;
        case "-2,5":
          (gridItemContent.classList.add("tertiary-node"),
            assignIntersect("c8"),
            assignDupes(["d7"]),
            assignRecs(["d8", "c7"]));
          break;
      }
      (gridItem.appendChild(gridItemContent),
        gridContainer.appendChild(gridItem));
    }
  }
}
function clickFFHandler(id) {
  (document.querySelectorAll("#ff-grid .grid-item-content").forEach((div) => {
    (div.classList.remove("active-node", "active-node--secondary"),
      (div.style.color = "white"),
      div.classList.contains("primary-node")
        ? div.style.setProperty(
            "border-image-source",
            "url(https://cdn.shopify.com/s/files/1/0611/4131/9880/files/primary_node_border_green.png)",
          )
        : (div.style.borderColor = "white"));
  }),
    document
      .querySelector(`#${id} .grid-item-content`)
      .classList.add("active-node"));
  const recIds_str = document.getElementById(id).getAttribute("data-recs");
  (recIds_str &&
    recIds_str.split(",").forEach((recId) => {
      const recEl = document.querySelector(`#${recId} .grid-item-content`);
      recEl && recEl.classList.add("active-node--secondary");
    }),
    document
      .querySelectorAll(
        "#ff-grid .grid-item-content:not(.active-node, .active-node--secondary)",
      )
      .forEach((div) => {
        ((div.style.color = "#727272"),
          (div.style.borderColor = "#727272"),
          div.classList.contains("primary-node") &&
            div.style.setProperty(
              "border-image-source",
              "url(https://cdn.shopify.com/s/files/1/0611/4131/9880/files/primary_node_border_gray.png)",
            ));
      }));
  const node = document.getElementById(id),
    loft = node.getAttribute("data-loft"),
    lie = node.getAttribute("data-lie"),
    recs = node.getAttribute("data-recs"),
    t = translations[lang];
  document.getElementById("setting-text").textContent = id.toUpperCase();
  let loftStr = loft || "--";
  (loft && loft.includes("+")
    ? (loftStr += `\xB0 ${t.higher}`)
    : loft && loft.includes("-") && (loftStr += `\xB0 ${t.lower}`),
    (document.getElementById("loft-text").textContent = loftStr));
  let lieStr = lie || "--";
  (lie && lie.includes("+")
    ? (lieStr += `\xB0 ${t.upright}`)
    : lie && lie.includes("-") && (lieStr += `\xB0 ${t.flat}`),
    (document.getElementById("lie-text").textContent = lieStr),
    (document.getElementById("rec-text").textContent = recs
      ? recs.toUpperCase()
      : "--"));
}
function hand_toggle(hand) {
  sel_hand = hand;
  const t = translations[lang],
    activeNode = document.querySelector(
      "#ff-grid .grid-item-content.active-node",
    );
  if (
    (create_ffGrid(hand),
    hand === "left"
      ? ((document.getElementById("gl_tl").textContent = t.flat.toUpperCase()),
        (document.getElementById("gl_bl").textContent = t.flat.toUpperCase()),
        (document.getElementById("gl_tr").textContent =
          t.upright.toUpperCase()),
        (document.getElementById("gl_br").textContent =
          t.upright.toUpperCase()),
        (document.getElementById("hand-logo").src =
          "https://cdn.shopify.com/s/files/1/0611/4131/9880/files/ff_logo_left_black.svg"))
      : ((document.getElementById("gl_tl").textContent =
          t.upright.toUpperCase()),
        (document.getElementById("gl_bl").textContent =
          t.upright.toUpperCase()),
        (document.getElementById("gl_tr").textContent = t.flat.toUpperCase()),
        (document.getElementById("gl_br").textContent = t.flat.toUpperCase()),
        (document.getElementById("hand-logo").src =
          "https://cdn.shopify.com/s/files/1/0611/4131/9880/files/ff_logo_right_black.svg")),
    (document.getElementById("gl_r").textContent = t.right.toUpperCase()),
    (document.getElementById("gl_l").textContent = t.left.toUpperCase()),
    activeNode)
  ) {
    const nodeId = activeNode.parentElement.id;
    nodeId && clickFFHandler(nodeId);
  }
}
(document.getElementById("hand_toggle").addEventListener("click", function () {
  const toggle = document.getElementById("landing-toggle");
  (toggle.classList.toggle("active"),
    (sel_hand = toggle.classList.contains("active") ? "right" : "left"),
    hand_toggle(sel_hand));
}),
  document.getElementById("lc-next").addEventListener("click", function () {
    ((document.getElementById("landing-container").style.display = "none"),
      (document.getElementById("mandala-stage").style.display = "block"));
  }),
  document.getElementById("q_submit").addEventListener("click", function () {
    const activeNode = document.querySelector(".mandala-node.ff-active");
    if (!activeNode) return;
    const parent = activeNode.parentElement,
      miss_x = +parent.getAttribute("data-x"),
      miss_y = +parent.getAttribute("data-y"),
      rec_x = miss_x !== 0 ? miss_x * -1 : 0,
      rec_y = miss_y !== 0 ? miss_y * -1 : 0,
      recNode = document.querySelector(
        `#ff-grid .grid-item[data-x="${rec_x}"][data-y="${rec_y}"]`,
      );
    (window.scrollTo(0, 0),
      (document.getElementById("mandala-stage").style.display = "none"),
      (document.getElementById("ff-stage").style.display = "block"),
      setTimeout(() => {
        (recNode && recNode.id && clickFFHandler(recNode.id),
          fetch("https://hook.us1.make.com/p7l54oj1njnrapssyv4hbuqt1kx8ifd8", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              hand: sel_hand,
              miss_x,
              miss_y,
              recommended_setting: recNode ? recNode.id : "",
            }),
          }).catch(() => {}));
      }, 300));
  }),
  document
    .getElementById("reset_butt")
    .addEventListener("click", () => window.location.reload()),
  document.getElementById("clear_node").addEventListener("click", () => {
    (create_ffGrid(sel_hand),
      ["setting-text", "loft-text", "lie-text", "rec-text"].forEach((id) => {
        document.getElementById(id).textContent = "--";
      }));
  }),
  document.addEventListener("DOMContentLoaded", () => {
    new URLSearchParams(window.location.search).get("fitter") &&
      ((document.getElementById("landing-container").style.display = "none"),
      (document.getElementById("ff-stage").style.display = "block"),
      (document.getElementById("reset_butt").style.display = "none"),
      (document.querySelector(".fitter-hand-toggles").style.display = "unset"),
      (document.querySelector(".nodepop-recommendation h2").style.display =
        "none"),
      (document.querySelector(".rhd_lhh_link").style.display = "block"),
      (document.querySelector(".shop_ds_cta").style.display = "none"));
  }),
  create_ffGrid("right"),
  createMandala());
//# sourceMappingURL=/cdn/shop/t/94/assets/ff33-guide.js.map
