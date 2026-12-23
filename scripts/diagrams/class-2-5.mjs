// The two diagrams for each Class 2 and Class 5 maths lesson. part/stop = the stop each picture follows.
import * as S from "./svg.mjs";
const { page, text: t, line, rect, dot, circle, path, arrow, numberLine: nl, bar, dots, blocks, table, clock, ray, arc, polar, INK, BLUE, ORANGE, GREEN, PINK, PALE, GREY } = S;

const D = (part, stop, caption, say, alt, draw) => ({ part, stop, caption, say, alt, draw });
const range = (n) => [...Array(n).keys()];

/** Column method: rows of digit strings, right aligned, with an optional carried or exchanged row. */
function columns(title, heads, top, rows, answer, note) {
  const x = (i) => 600 + (i - (heads.length - 1) / 2) * 150, out = [];
  heads.forEach((h, i) => out.push(t(x(i), 160, h, 34, { fill: GREY })));
  (top ?? []).forEach((v, i) => v && out.push(t(x(i), 230, v, 48, { fill: PINK })));
  const gap0 = rows.length > 2 ? 82 : 100;
  rows.forEach((r, k) => { const gap = gap0; [...r[1]].forEach((v, i) => v !== " " && out.push(t(x(i), 310 + k * gap, v, 80))); if (r[0]) out.push(t(x(0) - 130, 310 + k * gap, r[0], 80)); });
  const gap = rows.length > 2 ? 82 : 100, y = 310 + rows.length * gap - 40;
  out.push(line(x(0) - 170, y, x(heads.length - 1) + 70, y, { w: 8 }));
  [...answer].forEach((v, i) => v !== " " && out.push(t(x(i), y + 90, v, 80, { fill: BLUE })));
  if (note) out.push(t(600, 710, note, 36, { fill: PINK }));
  return page(title, out);
}
/** Area / grid method boxes. */
function grid(title, colHeads, widths, rowHeads, heights, cells, total) {
  const W = widths.reduce((a, b) => a + b, 0), x0 = 640 - W / 2, out = [];
  let y = 200;
  rowHeads.forEach((r, i) => {
    let x = x0;
    colHeads.forEach((c, j) => {
      out.push(rect(x, y, widths[j], heights[i], { fill: ["#dbeafe", "#fef3c7", "#d1fae5", "#fce7f3"][(i * 2 + j) % 4] }), t(x + widths[j] / 2, y + heights[i] / 2 + 16, cells[i][j], 46));
      if (i === 0) out.push(t(x + widths[j] / 2, 175, c, 46, { fill: BLUE }));
      x += widths[j];
    });
    out.push(t(x0 - 60, y + heights[i] / 2 + 16, r, 46, { fill: ORANGE }));
    y += heights[i];
  });
  out.push(t(600, y + 80, total, 46));
  return page(title, out);
}
const bars = (title, rows, note) => page(title, rows.map(([label, parts, shade, o], i) => [t(600, 175 + i * (500 / rows.length), label, 40), bar(150, 200 + i * (500 / rows.length), 900, Math.min(110, 500 / rows.length - 70), parts, shade, o)]), note ? t(600, 720, note, 38, { fill: PINK }) : "");
const chart = (title, rows, widths, note, o) => { const W = widths.reduce((a, b) => a + b, 0); return page(title, table(600 - W / 2, 190, widths, rows, o), note ? t(600, 690, note, 38, { fill: PINK }) : ""); };
function ladder(title, steps, down, up) {
  return page(title, steps.map((s, i) => [rect(120 + i * 270, 150 + i * 130, 170, 90, { fill: PALE, rx: 16 }), t(205 + i * 270, 210 + i * 130, s, 48)]),
    down.map((s, i) => [arrow(300 + i * 270, 190 + i * 130, 380 + i * 270, 260 + i * 130, { stroke: BLUE }), t(420 + i * 270, 200 + i * 130, s, 34, { fill: BLUE })]),
    up.map((s, i) => [arrow(380 + i * 270, 290 + i * 130, 270 + i * 270, 260 + i * 130, { stroke: ORANGE }), t(270 + i * 270, 320 + i * 130, s, 34, { fill: ORANGE })]));
}
function square(x, y, size, shade, shade2 = 0) {
  const u = size / 10;
  return range(100).map((i) => { const c = Math.floor(i / 10), r = i % 10; return rect(x + c * u, y + r * u, u, u, { fill: i < shade ? BLUE : i < shade + shade2 ? ORANGE : "#fff", w: 2 }); });
}
/** Isometric stack of unit cubes, w wide, d deep, h tall. */
function cubes(cx, cy, w, d, h, s = 90) {
  const out = [], P = (x, y, z) => `${cx + (x - y) * s * 0.87} ${cy + (x + y) * s * 0.5 - z * s}`;
  const face = (pts, fill) => path(`M ${pts.join(" L ")} Z`, { fill, w: 4 });
  for (let z = 0; z < h; z++) for (let x = 0; x < w; x++) for (let y = 0; y < d; y++) out.push(
    face([P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], "#bfdbfe"),
    face([P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], "#60a5fa"),
    face([P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], "#3b82f6"));
  return out;
}
function protractor(deg) {
  const cx = 600, cy = 620, R = 420, out = [path(`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy} Z`, { fill: "#f1f5f9" })];
  for (let a = 0; a <= 180; a += 2) { const [x1, y1] = polar(cx, cy, R, a), [x2, y2] = polar(cx, cy, R - (a % 10 ? 14 : 30), a); out.push(line(x1, y1, x2, y2, { w: 2 })); }
  for (let a = 0; a <= 180; a += 10) { const [x, y] = polar(cx, cy, R - 62, a); out.push(t(x, y + (a % 180 === 0 ? -8 : 10), a, 26)); }
  out.push(ray(cx, cy, 480, 0, { w: 9, stroke: BLUE }), ray(cx, cy, 500, deg, { w: 9, stroke: BLUE }), arc(cx, cy, 140, 0, deg, { stroke: PINK, w: 8 }), t(cx + 190, cy - 90, `${deg}°`, 56, { fill: PINK }), dot(cx, cy, 14, PINK), t(cx, cy + 60, "centre on the vertex", 34, { fill: PINK }), t(cx + 360, cy + 60, "zero line", 34, { fill: BLUE }));
  return page("Measuring an angle", out);
}
function cornerTile(x, y) { return [rect(x, y, 260, 260, { fill: "#fde68a" }), path(`M ${x} ${y + 190} H ${x + 70} V ${y + 260}`, { stroke: PINK, w: 8 })]; }
function needle(cx, cy, r, frac) {
  const out = [circle(cx, cy, r, { w: 8 })];
  for (let i = 0; i < 10; i++) { const deg = 90 - i * 36, [a, b] = polar(cx, cy, r, deg), [c, d] = polar(cx, cy, r - 26, deg), [e, f] = polar(cx, cy, r - 70, deg); out.push(line(a, b, c, d), t(e, f + 11, i === 0 ? "0" : `${i * 100}`, 32)); }
  out.push(ray(cx, cy, r - 100, 90 - frac * 360, { w: 10, stroke: PINK }), dot(cx, cy, 14, INK), t(cx, cy - 90, "grams", 32, { fill: GREY }));
  return out;
}

export const DIAGRAMS = {
  "maths-class-2-numbers-to-1000": [
    D("hundreds", 1, "347 is 3 hundreds, 4 tens and 7 ones.", "Look at the blocks. Three hundreds, four tens and seven ones make 347.", "A place value chart for 347 with three hundred squares, four ten rods and seven ones",
      () => page("347", table(100, 120, [640, 220, 140], [["Hundreds", "Tens", "Ones"]], { h: 80 }), blocks(110, 230, 3, 0, 0)[0], blocks(770, 230, 0, 4, 0)[0], blocks(990, 230, 0, 0, 7)[0], t(420, 560, "3", 90), t(850, 560, "4", 90), t(1030, 560, "7", 90), t(600, 690, "300 + 40 + 7 = 347", 56, { fill: BLUE }))),
    D("compare", 0, "650 sits halfway between 600 and 700.", "Count the hundreds along the line. Six hundred and fifty sits after 600.", "A number line from 0 to 1,000 in hundreds with a point at 650",
      () => page("Where is 650?", nl({ min: 0, max: 1000, step: 100, labels: range(11).map((i) => [i * 100, i === 10 ? "1000" : `${i * 100}`]), points: [[650, "650"]] }))),
  ],
  "maths-class-2-adding-and-subtracting-past-100": [
    D("cross", 0, "186 + 37: jump 14 to 200, then 23.", "First jump 14 to reach 200. Then jump 23. We land on 223.", "A number line showing 186 add 37 as a jump of 14 to 200 and a jump of 23 to 223",
      () => page("186 + 37 = 223", nl({ y: 520, min: 180, max: 230, step: 1, labels: [[186, "186"], [200, "200"], [223, "223"]], jumps: [[186, 200, "+14"], [200, 223, "+23"]] }))),
    D("tens", 1, "Ten ones swap for one ten.", "We have twelve ones. Ten of them swap for one ten rod.", "Base ten blocks showing 254 add 138, where ten ones are exchanged for one ten, making 392",
      () => page("254 + 138 = 392", t(150, 260, "254", 50), blocks(260, 160, 2, 5, 4, 15)[0], t(150, 460, "138", 50), blocks(260, 360, 1, 3, 8, 15)[0], t(600, 610, "4 + 8 = 12 ones = 1 ten and 2 ones", 44, { fill: PINK }), t(600, 690, "3 hundreds + 9 tens + 2 ones = 392", 44, { fill: BLUE }))),
  ],
  "maths-class-2-column-addition": [
    D("layout", 1, "Add the ones first. Carry the ten.", "Seven and five make twelve. Write two and carry one ten.", "Column addition of 27 add 15 with the carried ten above the tens column",
      () => columns("27 + 15", ["Tens", "Ones"], ["1", ""], [["", "27"], ["+", "15"]], "42", "7 + 5 = 12: write 2, carry 1 ten")),
    D("carry", 0, "12 ones make 1 ten and 2 ones.", "Twelve ones can regroup. That is one ten and two ones.", "Base ten blocks showing twelve ones regrouped as one ten rod and two ones",
      () => page("Regroup the ones", blocks(250, 220, 0, 0, 12, 34)[0], t(330, 640, "12 ones", 48), arrow(470, 390, 680, 390, { stroke: PINK, w: 10 }), blocks(780, 220, 0, 1, 2, 34)[0], t(830, 640, "1 ten, 2 ones", 48))),
  ],
  "maths-class-2-column-subtraction": [
    D("exchange", 1, "Swap 1 ten for 10 ones, then take away.", "Two ones are not enough. Swap one ten for ten ones.", "Column subtraction 342 take away 127 with one ten exchanged, giving 215",
      () => columns("342 − 127", ["H", "T", "O"], ["", "3", "12"], [["", "342"], ["−", "127"]], "215", "12 − 7 = 5, 3 − 2 = 1, 3 − 1 = 2")),
    D("big", 1, "Count back: hundreds, tens, then ones.", "Start at 342. Jump back 100, then 20, then 7.", "A number line counting back from 342 by 100, 20 and 7 to land on 215",
      () => page("342 − 127 = 215", nl({ y: 500, min: 200, max: 350, step: 10, labels: [[215, "215"], [222, ""], [242, "242"], [342, "342"]], jumps: [[342, 242, "−100"], [242, 222, "−20"], [222, 215, "−7"]] }))),
  ],
  "maths-class-2-3-4-8-times-tables": [
    D("eights", 0, "Double 3 × 4 to find 3 × 8.", "Three rows of four is twelve. Double it to get twenty four.", "An array of 3 rows of 4 dots next to an array of 3 rows of 8 dots, showing 3 times 8 equals 24",
      () => page("Double the fours", dots(130, 300, 3, 4, 70), t(235, 550, "3 × 4 = 12", 44), arrow(430, 370, 540, 370, { stroke: PINK, w: 10 }), t(485, 320, "double", 34, { fill: PINK }), dots(620, 300, 3, 8, 70, (i, j) => (j < 4 ? BLUE : ORANGE)), t(865, 550, "3 × 8 = 24", 44))),
    D("fours", 1, "Jump in fours from 0 to 32.", "Each jump is four. Count four, eight, twelve and on.", "A number line with eight jumps of 4 from 0 to 32",
      () => page("Counting in fours", nl({ min: 0, max: 32, step: 1, labels: range(9).map((i) => [i * 4, `${i * 4}`]), jumps: range(8).map((i) => [i * 4, i * 4 + 4, "+4"]) }))),
  ],
  "maths-class-2-unit-fractions": [
    D("unit", 1, "More equal parts make smaller pieces.", "Each bar is the same whole. More parts make smaller pieces.", "Four equal bars showing one half, one third, one quarter and one eighth shaded",
      () => bars("Unit fractions", [["1/2", 2, 1], ["1/3", 3, 1], ["1/4", 4, 1], ["1/8", 8, 1]])),
    D("share", 0, "1/4 of 12 dates is 3 dates.", "Share twelve dates into four equal groups. Each group has three.", "Twelve dates shared into four equal groups of three",
      () => page("1/4 of 12 = 3", range(4).map((g) => [rect(90 + g * 270, 220, 230, 320, { rx: 30, fill: PALE }), range(3).map((i) => `<ellipse cx="${205 + g * 270}" cy="${285 + i * 95}" rx="52" ry="30" fill="#92400e"/>`), t(205 + g * 270, 600, "3 dates", 38)]))),
  ],
  "maths-class-2-adding-and-comparing-fractions": [
    D("add", 1, "1/8 + 2/8 = 3/8", "One eighth and two eighths make three eighths.", "Fraction bars showing one eighth add two eighths equals three eighths",
      () => bars("Adding eighths", [["1/8", 8, 1], ["2/8", 8, 2], ["1/8 + 2/8 = 3/8", 8, 1, { shade2: 2 }]])),
    D("same", 0, "3/5 is more than 1/5.", "Both bars have five parts. Three parts is more than one.", "Two equal bars comparing three fifths and one fifth",
      () => bars("Same bottom number", [["3/5", 5, 3], ["1/5", 5, 1, { fill: ORANGE }]], "3/5 > 1/5")),
  ],
  "maths-class-2-length-and-perimeter": [
    D("measure", 0, "Start at zero. Read where it ends.", "The pencil starts at zero. It ends at 7 centimetres.", "A ruler in centimetres with millimetre marks measuring a 7 centimetre pencil",
      () => page("How long is the pencil?", rect(150, 250, 550, 80, { fill: "#fbbf24" }), path("M 700 250 L 780 290 L 700 330 Z", { fill: "#fde68a" }), rect(90, 400, 1020, 140, { fill: "#f1f5f9" }), range(101).map((i) => line(150 + i * 9, 400, 150 + i * 9, 400 + (i % 10 === 0 ? 60 : i % 5 === 0 ? 45 : 28), { w: i % 10 ? 2 : 4 })), range(11).map((i) => t(150 + i * 90, 505, i, 36)), line(150, 220, 150, 400, { dash: "10 10", w: 3 }), line(780, 290, 780, 400, { dash: "10 10", w: 3 }), t(600, 620, "cm (10 small marks = 1 cm)", 34), t(600, 690, "The pencil is 7 cm long, which is 70 mm", 36, { fill: PINK }))),
    D("around", 1, "Add all four sides: 6 + 4 + 6 + 4 = 20.", "Walk round the rectangle. Six, four, six, four makes twenty.", "A rectangle on a grid with sides 6 and 4 centimetres and a perimeter of 20 centimetres",
      () => page("Perimeter", range(9).map((i) => line(280 + i * 80, 160, 280 + i * 80, 640, { stroke: "#cbd5e1", w: 2 })), range(7).map((i) => line(280, 160 + i * 80, 920, 160 + i * 80, { stroke: "#cbd5e1", w: 2 })), rect(360, 240, 480, 320, { stroke: BLUE, w: 10 }), t(600, 225, "6 cm", 40), t(600, 610, "6 cm", 40), t(300, 415, "4 cm", 40), t(900, 415, "4 cm", 40), t(600, 710, "6 + 4 + 6 + 4 = 20 cm", 44, { fill: BLUE }))),
  ],
  "maths-class-2-mass-and-capacity": [
    D("capacity", 0, "The water is at 300 millilitres.", "Read the line at the top of the water. It says 300.", "A measuring jug marked every 100 millilitres with water up to 300 millilitres",
      () => page("How much water?", rect(420, 380, 360, 270, { fill: "#7dd3fc", stroke: "none" }), path("M 420 150 V 650 H 780 V 150", { w: 9 }), range(5).map((i) => [line(420, 560 - i * 90, 500, 560 - i * 90), t(580, 572 - i * 90, `${(i + 1) * 100} ml`, 36)]), arrow(940, 380, 800, 380, { stroke: PINK, w: 9 }), t(1010, 394, "300 ml", 44, { fill: PINK }))),
    D("read", 1, "The needle points to 500 grams.", "Follow the needle. It points to 500 grams, half a kilogram.", "A dial scale from 0 to 1 kilogram with the needle at 500 grams",
      () => page("A dial scale", needle(600, 400, 270, 0.5), t(600, 720, "1000 g = 1 kg", 38, { fill: BLUE }))),
  ],
  "maths-class-2-time-to-the-minute": [
    D("past", 1, "Read past, then to.", "Look at the long blue hand. Say past or to.", "Three clocks showing 12 minutes past 7, quarter past 7 and quarter to 8",
      () => page("Telling the time", clock(230, 370, 170, 7, 12, "7:12"), clock(600, 370, 170, 7, 15, "quarter past 7"), clock(970, 370, 170, 7, 45, "quarter to 8"))),
    D("durations", 0, "4:10 to 4:35 is 25 minutes.", "Count on in fives from 4:10. That is 25 minutes.", "A number line from 4:10 to 4:35 showing five jumps of 5 minutes",
      () => page("How long?", nl({ min: 10, max: 35, step: 1, labels: range(6).map((i) => [10 + i * 5, `4:${10 + i * 5}`]), jumps: range(5).map((i) => [10 + i * 5, 15 + i * 5, "5"]) }), t(600, 640, "5 + 5 + 5 + 5 + 5 = 25 minutes", 44, { fill: BLUE }))),
  ],
  "maths-class-2-right-angles-and-lines": [
    D("right", 0, "A square corner fits a right angle.", "Put a square corner in the angle. It fits exactly.", "A square tile with a right angle marked in its corner next to a smaller and a larger angle",
      () => page("Is it a right angle?", cornerTile(90, 240), t(220, 570, "right angle", 38), ray(470, 500, 260, 0), ray(470, 500, 260, 45), arc(470, 500, 90, 0, 45, { stroke: PINK }), t(600, 570, "smaller", 38), ray(950, 500, 200, 0), ray(950, 500, 260, 130), arc(950, 500, 80, 0, 130, { stroke: PINK }), t(960, 570, "bigger", 38))),
    D("lines", 1, "Four kinds of lines.", "Flat, standing up, never meeting, and meeting at a square corner.", "Horizontal, vertical, parallel and perpendicular lines, each labelled",
      () => page("Lines", line(80, 360, 320, 360, { w: 10 }), t(200, 580, "horizontal", 36), line(450, 210, 450, 500, { w: 10 }), t(450, 580, "vertical", 36), line(590, 300, 840, 300, { w: 10, stroke: BLUE }), line(590, 420, 840, 420, { w: 10, stroke: BLUE }), t(715, 580, "parallel", 36), line(920, 470, 1130, 470, { w: 10 }), line(1025, 210, 1025, 470, { w: 10 }), path("M 1025 420 H 1075 V 470", { stroke: PINK, w: 7 }), t(1025, 580, "perpendicular", 32))),
  ],
  "maths-class-2-multiplying-bigger-numbers": [
    D("split", 1, "3 × 14 = 30 + 12 = 42", "Split fourteen into ten and four. Add thirty and twelve.", "An array of 3 rows of 14 dots split into tens and ones, showing 30 add 12 equals 42",
      () => page("3 × 14", dots(180, 300, 3, 10, 60), dots(820, 300, 3, 4, 60, ORANGE), line(770, 250, 770, 470, { dash: "14 12", stroke: PINK }), t(450, 230, "10", 48, { fill: BLUE }), t(910, 230, "4", 48, { fill: ORANGE }), t(450, 550, "3 × 10 = 30", 44), t(940, 550, "3 × 4 = 12", 44), t(600, 660, "30 + 12 = 42", 56))),
    D("grid", 0, "3 × 25 = 60 + 15 = 75", "Three twenties make sixty. Three fives make fifteen.", "Grid method for 3 times 25 with boxes showing 60 and 15, total 75",
      () => grid("3 × 25", ["20", "5"], [520, 260], ["3"], [260], [["60", "15"]], "60 + 15 = 75")),
  ],
  "maths-class-5-numbers-to-a-million": [
    D("places", 1, "Each digit has its own place.", "Read the digits in groups of three, from the millions down.", "A place value chart from millions to ones showing 2,407,350",
      () => page("2,407,350", table(75, 190, range(7).map(() => 150), [["M", "HTh", "TTh", "Th", "H", "T", "O"], ["2", "4", "0", "7", "3", "5", "0"]], { h: 130, head: 36 }), t(600, 570, "two million, four hundred and seven thousand,", 40, { fill: PINK }), t(600, 640, "three hundred and fifty", 40, { fill: PINK }))),
    D("compare", 0, "372,000 is just past the midpoint.", "The midpoint is 350,000. Our number sits a little further on.", "A number line from 300,000 to 400,000 with the midpoint 350,000 and 372,000 marked",
      () => page("Between 300,000 and 400,000", nl({ min: 300, max: 400, step: 10, labels: [[300, "300,000"], [350, "350,000"], [400, "400,000"]], points: [[372, "372,000"]], x0: 130, x1: 1070 }))),
  ],
  "maths-class-5-short-and-long-multiplication": [
    D("longm", 0, "24 × 13 = 200 + 40 + 60 + 12 = 312", "Split both numbers. Find four small products, then add them.", "An area model for 24 times 13 split into four rectangles with products 200, 40, 60 and 12",
      () => grid("24 × 13", ["20", "4"], [560, 220], ["10", "3"], [240, 140], [["200", "40"], ["60", "12"]], "200 + 40 + 60 + 12 = 312")),
    D("longm", 1, "124 × 32 = 248 + 3,720 = 3,968", "First multiply by two ones. Then by three tens, with a zero.", "Written long multiplication of 124 by 32 giving 248 and 3,720, total 3,968",
      () => columns("124 × 32", ["Th", "H", "T", "O"], null, [["", " 124"], ["×", "  32"], ["", " 248"], ["+", "3720"]], "3968", "")),
  ],
  "maths-class-5-short-division": [
    D("short", 1, "852 ÷ 4 = 213", "Divide the hundreds first. Carry each leftover to the next column.", "Short division of 852 by 4 with one ten exchanged, answer 213",
      () => page("852 ÷ 4", t(480, 270, "2", 100, { fill: BLUE }), t(640, 270, "1", 100, { fill: BLUE }), t(800, 270, "3", 100, { fill: BLUE }), path("M 410 330 H 880 M 410 330 Q 450 420 410 500", { w: 9 }), t(330, 450, "4", 100), t(480, 450, "8", 100), t(640, 450, "5", 100), t(800, 450, "2", 100), t(742, 415, "1", 56, { fill: PINK }), t(600, 620, "8 ÷ 4 = 2,  5 ÷ 4 = 1 r 1,  12 ÷ 4 = 3", 40))),
    D("rem", 0, "45 ÷ 8 = 5 remainder 5", "Five full groups of eight use forty. Five children are left.", "45 children shared into five groups of 8 with 5 left over",
      () => page("45 ÷ 8 = 5 r 5", range(5).map((g) => [rect(75 + g * 180, 190, 150, 320, { rx: 20, fill: PALE }), dots(115 + g * 180, 230, 4, 2, 70)]), rect(985, 190, 150, 320, { rx: 20, stroke: PINK }), range(5).map((i) => dot(1025 + (i % 2) * 70, 230 + Math.floor(i / 2) * 70, 18, PINK)), t(510, 580, "5 groups of 8", 42), t(1060, 580, "5 left", 42, { fill: PINK }))),
  ],
  "maths-class-5-factors-multiples-and-primes": [
    D("factors", 0, "Factor pairs of 12: 1×12, 2×6, 3×4.", "Each rectangle uses twelve squares. Its sides are a factor pair.", "Three rectangles made from 12 squares: 1 by 12, 2 by 6 and 3 by 4",
      () => { const tiles = (x, y, r, c) => range(r * c).map((i) => rect(x + (i % c) * 62, y + Math.floor(i / c) * 62, 62, 62, { fill: "#93c5fd" })); return page("Factors of 12", tiles(228, 150, 1, 12), t(600, 265, "1 × 12", 40), tiles(140, 340, 2, 6), t(326, 520, "2 × 6", 40), tiles(760, 340, 3, 4), t(884, 580, "3 × 4", 40), t(600, 690, "Factors: 1, 2, 3, 4, 6, 12", 44, { fill: PINK })); }),
    D("powers", 0, "Square numbers make squares.", "One, four, nine and sixteen dots each make a square.", "Dot squares showing the square numbers 1, 4, 9 and 16",
      () => page("Square numbers", [1, 2, 3, 4].map((n, i) => { const x = [120, 330, 580, 880][i]; return [dots(x, 450 - (n - 1) * 70, n, n, 70, BLUE, 24), t(x + (n - 1) * 35, 540, `${n} × ${n} = ${n * n}`, 36)]; }))),
  ],
  "maths-class-5-comparing-fractions": [
    D("line", 0, "5/4 and 1 1/2 are more than one.", "Count in quarters. Anything past one whole is an improper fraction.", "A number line from 0 to 2 in quarters marking 3/4, 5/4 and 1 1/2",
      () => page("Fractions past one", nl({ min: 0, max: 2, step: 0.25, labels: [[0, "0"], [1, "1"], [2, "2"]], points: [[0.75, "3/4"], [1.25, "5/4"], [1.5, "1 1/2"]] }))),
    D("common", 0, "3/4 = 9/12 is more than 2/3 = 8/12.", "Change both into twelfths. Nine twelfths is more than eight.", "Two bars split into twelfths comparing two thirds and three quarters",
      () => bars("2/3 or 3/4?", [["2/3 = 8/12", 12, 8], ["3/4 = 9/12", 12, 9, { fill: ORANGE }]], "3/4 > 2/3")),
  ],
  "maths-class-5-multiplying-fractions": [
    D("groups", 0, "3 × 1/4 = 3/4", "Three lots of one quarter fill three parts of the bar.", "Three separate quarters joined into one bar showing three quarters",
      () => bars("3 lots of 1/4", [["1/4", 4, 1], ["1/4", 4, 1], ["1/4", 4, 1], ["3 × 1/4 = 3/4", 4, 3, { fill: GREEN }]])),
    D("scale", 0, "3/4 of 20 is 15.", "Split twenty into four equal parts. Three parts make fifteen.", "A bar of 20 split into four parts of 5, with three parts shaded to show 15",
      () => page("3/4 of 20", t(600, 250, "20", 54), line(150, 285, 1050, 285, { w: 4 }), bar(150, 320, 900, 150, 4, 3, { labels: ["5", "5", "5", "5"], size: 48 }), line(150, 500, 825, 500, { stroke: PINK, w: 8 }), t(487, 570, "15", 60, { fill: PINK }))),
  ],
  "maths-class-5-tenths-and-hundredths": [
    D("hundredths", 1, "0.37 is 3 tenths and 7 hundredths.", "Three full columns are three tenths. Seven small squares are hundredths.", "A hundred square with 37 squares shaded, 3 columns and 7 more squares",
      () => page("0.37", square(120, 130, 560, 30, 7), t(920, 300, "3 tenths", 52, { fill: BLUE }), t(920, 390, "7 hundredths", 52, { fill: ORANGE }), t(920, 500, "= 0.37", 64))),
    D("thou", 1, "0.65 is between 0.6 and 0.7.", "Compare tenths first. Then look at the hundredths.", "A number line from 0 to 1 in tenths with 0.6 and 0.65 marked",
      () => page("0.6 and 0.65", nl({ min: 0, max: 1, step: 0.1, labels: range(11).map((i) => [i / 10, i === 0 ? "0" : i === 10 ? "1" : `0.${i}`]), points: [[0.6, "0.6"], [0.65, "0.65"]] }))),
  ],
  "maths-class-5-percentages": [
    D("meaning", 0, "25 out of 100 is 25%.", "Twenty five squares are shaded out of one hundred.", "A hundred square with 25 squares shaded to show 25 percent",
      () => page("25%", square(320, 120, 560, 25))),
    D("link", 0, "25% = 1/4, 50% = 1/2, 100% = 1", "The same place on the strip has three names.", "A percentage strip marked 0, 25, 50 and 100 percent with matching fractions and decimals",
      () => page("Three ways to say it", bar(100, 270, 1000, 130, 4, 1), [[100, "0%", "0", "0"], [350, "25%", "1/4", "0.25"], [600, "50%", "1/2", "0.5"], [1100, "100%", "1", "1.0"]].map(([x, a, b, c]) => [t(x, 240, a, 44), t(x, 480, b, 44, { fill: BLUE }), t(x, 570, c, 44, { fill: ORANGE })]))),
  ],
  "maths-class-5-calculating-with-decimals": [
    D("ten", 0, "3.4 × 10 = 34", "Multiplying by ten moves each digit one place to the left.", "A place value chart showing 3.4 times 10 equals 34 with digits moving one place left",
      () => page("3.4 × 10 = 34", table(225, 160, [250, 250, 250], [["Tens", "Ones", "Tenths"], ["", "3", "4"], ["3", "4", ""]], { h: 140 }), arrow(550, 400, 420, 460, { stroke: PINK, w: 8 }), arrow(800, 400, 670, 460, { stroke: PINK, w: 8 }), t(600, 670, "Each digit moves one place left", 40, { fill: PINK }))),
    D("div", 0, "4.8 ÷ 4 = 1.2", "Share four point eight into four equal parts.", "A bar model showing 4.8 shared into four equal parts of 1.2",
      () => page("4.8 ÷ 4 = 1.2", t(600, 250, "4.8", 60), line(150, 285, 1050, 285), bar(150, 320, 900, 170, 4, 4, { labels: ["1.2", "1.2", "1.2", "1.2"], size: 52 }))),
  ],
  "maths-class-5-converting-units": [
    D("length", 0, "1 metre is 100 centimetres.", "Both lines show the same length, in two different units.", "A double number line matching 0 to 1 metre with 0 to 100 centimetres",
      () => page("Metres and centimetres", nl({ y: 280, min: 0, max: 100, step: 25, labels: [[0, "0 m"], [25, "0.25 m"], [50, "0.5 m"], [75, "0.75 m"], [100, "1 m"]] }), nl({ y: 520, min: 0, max: 100, step: 25, labels: [[0, "0 cm"], [25, "25 cm"], [50, "50 cm"], [75, "75 cm"], [100, "100 cm"]] }))),
    D("length", 1, "Smaller units: multiply. Bigger units: divide.", "Going down, multiply. Going back up, divide.", "A conversion ladder from kilometres to metres to centimetres to millimetres",
      () => ladder("The length ladder", ["km", "m", "cm", "mm"], ["× 1000", "× 100", "× 10"], ["÷ 1000", "÷ 100", "÷ 10"])),
  ],
  "maths-class-5-area-and-volume": [
    D("odd", 0, "Split the L shape into two rectangles.", "Find each rectangle's area. Then add the two areas.", "An L shaped figure split into a 3 by 6 rectangle and a 5 by 2 rectangle, total area 28 square centimetres",
      () => page("Area of an L shape", rect(280, 170, 210, 420, { fill: "#bfdbfe" }), rect(490, 450, 350, 140, { fill: "#fde68a" }), t(385, 390, "18 cm²", 40), t(665, 535, "10 cm²", 40), t(385, 150, "3 cm", 36), t(225, 390, "6 cm", 36), t(665, 430, "5 cm", 36), t(900, 530, "2 cm", 36), t(600, 690, "18 + 10 = 28 cm²", 46, { fill: BLUE }))),
    D("volume", 1, "3 × 2 × 4 = 24 cubes", "Six cubes make one layer. Four layers make twenty four.", "A cuboid built from unit cubes, 3 long, 2 wide and 4 tall, with a volume of 24 cubic centimetres",
      () => page("Volume of a cuboid", cubes(480, 430, 3, 2, 4, 70), t(940, 330, "3 long", 42), t(940, 400, "2 wide", 42), t(940, 470, "4 tall", 42), t(600, 710, "3 × 2 × 4 = 24 cm³", 46, { fill: BLUE }))),
  ],
  "maths-class-5-measuring-angles": [
    D("measure", 0, "This angle measures 70°.", "Centre on the vertex. Zero line along one arm. Read 70.", "A protractor measuring a 70 degree angle with its centre on the vertex", () => protractor(70)),
    D("lines", 0, "110° + 70° = 180°", "The two angles sit on a straight line. Together they make 180.", "A straight line split by a ray into angles of 110 degrees and 70 degrees",
      () => page("Angles on a straight line", line(120, 550, 1080, 550, { w: 9 }), ray(600, 550, 420, 70, { w: 9, stroke: BLUE }), arc(600, 550, 110, 0, 70, { stroke: PINK, w: 8 }), arc(600, 550, 150, 70, 180, { stroke: ORANGE, w: 8 }), t(760, 480, "70°", 56, { fill: PINK }), t(420, 390, "110°", 56, { fill: ORANGE }), t(600, 680, "110° + 70° = 180°", 50))),
  ],
};
