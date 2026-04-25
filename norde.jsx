// ============================================
// NORDE BRAND VIDEO - After Effects JSX Script
// Styl: dark navy + electric blue, minimalist
// Czas: ~55 sekund | 1920x1080 | 30fps
// ============================================

(function() {

  // --- USTAWIENIA ---
  var FPS       = 30;
  var WIDTH     = 1920;
  var HEIGHT    = 1080;

  // Kolory z Twojego style frame
  var NAVY      = [0.047, 0.082, 0.165];  // #0C1529
  var BLUE      = [0.165, 0.533, 0.949];  // #2A88F2
  var WHITE     = [1, 1, 1];
  var GREEN     = [0.0, 0.745, 0.424];    // #00BE6C
  var GRAY      = [0.4, 0.42, 0.5];

  // --- HELPER: tworzy kompozycję ---
  function makeComp(proj, name, duration) {
    return proj.items.addComp(name, WIDTH, HEIGHT, 1, duration, FPS);
  }

  // --- HELPER: tekst z fontem ---
  function addText(comp, txt, size, color, x, y, name) {
    var layer = comp.layers.addText(txt);
    layer.name = name || txt;
    var doc = layer.property("Source Text").value;
    doc.fontSize = size;
    doc.fillColor = color;
    doc.font = "Helvetica Neue";
    doc.justification = ParagraphJustification.CENTER_JUSTIFY;
    layer.property("Source Text").setValue(doc);
    layer.property("Transform").property("Position").setValue([x, y]);
    return layer;
  }

  // --- HELPER: prostokąt ---
  function addRect(comp, w, h, color, x, y, name) {
    var layer = comp.layers.addShape();
    layer.name = name || "Rect";
    var contents = layer.property("Contents");
    var group = contents.addProperty("ADBE Vector Group");
    var grpContents = group.property("Contents");
    var rect = grpContents.addProperty("ADBE Vector Shape - Rect");
    rect.property("Size").setValue([w, h]);
    var fill = grpContents.addProperty("ADBE Vector Graphic - Fill");
    fill.property("Color").setValue(color);
    layer.property("Transform").property("Position").setValue([x, y]);
    return layer;
  }

  // --- HELPER: linia (shape layer) ---
  function addLine(comp, x1, y1, x2, y2, color, thickness, name) {
    var layer = comp.layers.addShape();
    layer.name = name || "Line";
    var contents = layer.property("Contents");
    var group = contents.addProperty("ADBE Vector Group");
    var grpContents = group.property("Contents");
    var path = grpContents.addProperty("ADBE Vector Shape - Group");
    var shape = new Shape();
    shape.vertices    = [[x1 - WIDTH/2, y1 - HEIGHT/2],[x2 - WIDTH/2, y2 - HEIGHT/2]];
    shape.inTangents  = [[0,0],[0,0]];
    shape.outTangents = [[0,0],[0,0]];
    shape.closed = false;
    path.property("Path").setValue(shape);
    var stroke = grpContents.addProperty("ADBE Vector Graphic - Stroke");
    stroke.property("Color").setValue(color);
    stroke.property("Stroke Width").setValue(thickness);
    return layer;
  }

  // --- HELPER: keyframe opacity fade ---
  function fadeIn(layer, startFrame, endFrame) {
    var op = layer.property("Transform").property("Opacity");
    op.setValueAtTime(startFrame / FPS, 0);
    op.setValueAtTime(endFrame / FPS, 100);
  }

  // --- HELPER: keyframe scale pop ---
  function scaleIn(layer, startFrame, endFrame) {
    var sc = layer.property("Transform").property("Scale");
    sc.setValueAtTime(startFrame / FPS, [0, 0]);
    sc.setValueAtTime(endFrame / FPS, [100, 100]);
  }

  // --- HELPER: position slide ---
  function slideIn(layer, startFrame, endFrame, fromY, toY) {
    var pos = layer.property("Transform").property("Position");
    var cur = pos.value;
    pos.setValueAtTime(startFrame / FPS, [cur[0], fromY]);
    pos.setValueAtTime(endFrame / FPS, [cur[0], toY]);
  }

  // ============================================
  // TWORZYMY PROJEKT
  // ============================================

  var proj = app.project;
  app.beginUndoGroup("Norde Brand Video");

  // Folder w projekcie
  var folder = proj.items.addFolder("NORDE BRAND VIDEO");

  // ============================================
  // SCENA 1: LOGO REVEAL (0-5s)
  // ============================================
  var sc1 = makeComp(proj, "SC1 - Logo Reveal", 5);
  sc1.parentFolder = folder;

  // Tło
  var bg1 = addRect(sc1, WIDTH, HEIGHT, NAVY, WIDTH/2, HEIGHT/2, "BG");

  // Linia pozioma (rysuje się od środka)
  var line1 = addLine(sc1, WIDTH/2, HEIGHT/2, WIDTH/2 + 300, HEIGHT/2, BLUE, 2, "Line_reveal");
  var line2 = addLine(sc1, WIDTH/2, HEIGHT/2, WIDTH/2 - 300, HEIGHT/2, BLUE, 2, "Line_reveal_L");

  // Logo text
  var logo = addText(sc1, "NORDE", 120, WHITE, WIDTH/2, HEIGHT/2 - 20, "Logo");
  var tagline = addText(sc1, "YOUR FINANCES. UNDER CONTROL.", 28, GRAY, WIDTH/2, HEIGHT/2 + 70, "Tagline");

  // Animacje
  fadeIn(logo, 20, 45);
  fadeIn(tagline, 35, 55);
  fadeIn(line1, 5, 25);
  fadeIn(line2, 5, 25);
  scaleIn(logo, 15, 40);

  // ============================================
  // SCENA 2: PROBLEM (5-15s)
  // ============================================
  var sc2 = makeComp(proj, "SC2 - Problem", 10);
  sc2.parentFolder = folder;

  addRect(sc2, WIDTH, HEIGHT, NAVY, WIDTH/2, HEIGHT/2, "BG");

  // Chaotyczne liczby
  var nums = ["-$430", "+$1200", "-$89", "???", "-$567", "+$300"];
  var positions = [
    [500, 350], [1100, 250], [800, 550],
    [1400, 400], [600, 650], [1300, 600]
  ];

  for (var i = 0; i < nums.length; i++) {
    var t = addText(sc2, nums[i], 52, i % 2 === 0 ? [0.9, 0.3, 0.3] : WHITE,
                    positions[i][0], positions[i][1], "Num_" + i);
    t.property("Transform").property("Rotation").setValue((Math.random() - 0.5) * 20);
    fadeIn(t, i * 5, i * 5 + 12);
  }

  var headline2 = addText(sc2, "Twoje pieniądze.\nBez kontroli.", 72, WHITE, WIDTH/2, HEIGHT/2, "Headline");
  fadeIn(headline2, 60, 80);
  slideIn(headline2, 60, 80, HEIGHT/2 + 40, HEIGHT/2);

  // ============================================
  // SCENA 3: ROZWIĄZANIE (15-30s)
  // ============================================
  var sc3 = makeComp(proj, "SC3 - Rozwiazanie", 15);
  sc3.parentFolder = folder;

  addRect(sc3, WIDTH, HEIGHT, NAVY, WIDTH/2, HEIGHT/2, "BG");

  // Mock UI - karta z wykresem (uproszczona)
  var card = addRect(sc3, 900, 600, [0.07, 0.12, 0.22], WIDTH/2, HEIGHT/2, "Card_BG");
  fadeIn(card, 0, 20);
  scaleIn(card, 0, 20);

  var balanceLabel = addText(sc3, "Account Balance", 24, GRAY, WIDTH/2, HEIGHT/2 - 200, "Label_Balance");
  var balanceValue = addText(sc3, "$24,560.80", 80, WHITE, WIDTH/2, HEIGHT/2 - 140, "Balance");
  var badge = addText(sc3, "↑ +3.2% Today", 26, GREEN, WIDTH/2, HEIGHT/2 - 70, "Badge");

  // Linia wykresu (uproszczona)
  var chartLine = addLine(sc3, 820, 600, 1100, 480, BLUE, 3, "Chart_line_1");
  var chartLine2 = addLine(sc3, 1100, 480, 1380, 400, BLUE, 3, "Chart_line_2");
  var chartLine3 = addLine(sc3, 820, 700, 1100, 600, [0.3, 0.4, 0.6], 1.5, "Chart_grid");

  fadeIn(balanceLabel, 15, 30);
  fadeIn(balanceValue, 20, 35);
  fadeIn(badge, 30, 45);
  fadeIn(chartLine, 40, 55);
  fadeIn(chartLine2, 50, 65);

  var headline3 = addText(sc3, "Wszystko pod kontrolą.", 56, WHITE, WIDTH/2, HEIGHT/2 + 220, "Headline3");
  fadeIn(headline3, 60, 80);

  // ============================================
  // SCENA 4: BENEFITY (30-45s)
  // ============================================
  var sc4 = makeComp(proj, "SC4 - Benefits", 15);
  sc4.parentFolder = folder;

  addRect(sc4, WIDTH, HEIGHT, NAVY, WIDTH/2, HEIGHT/2, "BG");

  var benefits = [
    { icon: "🔒", title: "Bezpieczne", sub: "Bank-level encryption" },
    { icon: "📈", title: "Inteligentne", sub: "AI-powered insights" },
    { icon: "⚡", title: "Błyskawiczne", sub: "Real-time updates" }
  ];

  var xPositions = [530, 960, 1390];

  for (var j = 0; j < benefits.length; j++) {
    var bCard = addRect(sc4, 360, 300, [0.07, 0.12, 0.22], xPositions[j], HEIGHT/2, "BCard_" + j);
    var bIcon = addText(sc4, benefits[j].icon, 64, WHITE, xPositions[j], HEIGHT/2 - 70, "Icon_" + j);
    var bTitle = addText(sc4, benefits[j].title, 40, WHITE, xPositions[j], HEIGHT/2 + 20, "BTitle_" + j);
    var bSub = addText(sc4, benefits[j].sub, 24, GRAY, xPositions[j], HEIGHT/2 + 70, "BSub_" + j);

    var delay = j * 15;
    fadeIn(bCard, delay, delay + 15);
    fadeIn(bIcon, delay + 5, delay + 20);
    fadeIn(bTitle, delay + 10, delay + 25);
    fadeIn(bSub, delay + 15, delay + 30);
    scaleIn(bCard, delay, delay + 15);
  }

  // ============================================
  // SCENA 5: CTA (45-55s)
  // ============================================
  var sc5 = makeComp(proj, "SC5 - CTA", 10);
  sc5.parentFolder = folder;

  addRect(sc5, WIDTH, HEIGHT, NAVY, WIDTH/2, HEIGHT/2, "BG");

  // Linia dekoracyjna
  addLine(sc5, WIDTH/2 - 200, HEIGHT/2 + 60, WIDTH/2 + 200, HEIGHT/2 + 60, BLUE, 1, "Deco_line");

  var ctaLogo = addText(sc5, "NORDE", 100, WHITE, WIDTH/2, HEIGHT/2 - 40, "CTA_Logo");
  var ctaSub  = addText(sc5, "Pobierz aplikację. Zacznij dziś.", 32, GRAY, WIDTH/2, HEIGHT/2 + 90, "CTA_Sub");
  var ctaBadge = addText(sc5, "App Store  ·  Google Play", 22, BLUE, WIDTH/2, HEIGHT/2 + 140, "CTA_Stores");

  fadeIn(ctaLogo, 0, 20);
  fadeIn(ctaSub, 15, 35);
  fadeIn(ctaBadge, 25, 45);
  scaleIn(ctaLogo, 0, 20);

  // ============================================
  // MASTER COMP - łączy wszystkie sceny
  // ============================================
  var master = makeComp(proj, "MASTER - Norde Brand Video", 55);
  master.parentFolder = folder;

  // Kolejność i offset czasowy każdej sceny
  var scenes = [
    { comp: sc1, startTime: 0  },
    { comp: sc2, startTime: 5  },
    { comp: sc3, startTime: 15 },
    { comp: sc4, startTime: 30 },
    { comp: sc5, startTime: 45 }
  ];

  for (var k = 0; k < scenes.length; k++) {
    var scLayer = master.layers.add(scenes[k].comp);
    scLayer.startTime = scenes[k].startTime;
  }

  // Otwórz MASTER w podglądzie
  master.openInViewer();

  app.endUndoGroup();

  alert("GOTOWE! Projekt 'Norde Brand Video' został utworzony.\n\nW panelu Project znajdziesz folder 'NORDE BRAND VIDEO'\nz 5 scenami + MASTER comp.\n\nNastępny krok: Dopracuj keyframe'y w każdej scenie.");

})();
