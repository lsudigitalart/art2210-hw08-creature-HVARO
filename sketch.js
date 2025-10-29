let cx, cy, w, h;
let img;
let sombreroImg;
let imageScale = 0.6; 
let leftCurve;
let rightCurve;
let bottomLeftCurve;
let bottomRightCurve;
const EYE_SEPARATION_RATIO = 0.35;
const EYE_SIZE_RATIO = 0.18;    
const EYE_VERTICAL_OFFSET = 0.20; 
const IMG_MIN_SCALE = 1; 
const IMG_MAX_SCALE = 3; 
const SOMBRERO_SCALE = 0.9;  
const SOMBRERO_PADDING = 6;  

function preload() {
  img = loadImage('mustache-wig-and-stache-bash-the-denver-ear-0.png');
  sombreroImg = loadImage('sombrero-clipart-lg.png');
}

function setup() {
  createCanvas(400, 400);
  background(254
  );
  w = random(80, 300);
  h = random(80, 250);
  cx = width / 2;
  cy = height / 2;

  imageScale = random(IMG_MIN_SCALE, IMG_MAX_SCALE);

  imageMode(CENTER);
  noLoop();

  const CURVE_EXT_MIN = 0.6;
  const CURVE_EXT_MAX = 1.4;
  const VERT_SPREAD = 0.6; 
  const leftExt = random(CURVE_EXT_MIN, CURVE_EXT_MAX);
  leftCurve = {
    startXOffset: -w / 2,
    startYOffset: 0,
    cp1x: -w * random(0.2, 0.6),        
    cp1y: h * random(-VERT_SPREAD, VERT_SPREAD),
    cp2x: -w * random(0.4, 1.0),
    cp2y: h * random(-VERT_SPREAD, VERT_SPREAD),
    endX: -w / 2 - w * leftExt,
    endY: h * random(-VERT_SPREAD, VERT_SPREAD)
  };
  const rightExt = random(CURVE_EXT_MIN, CURVE_EXT_MAX);
  rightCurve = {
    startXOffset: w / 2,
    startYOffset: 0,
    cp1x: w * random(0.2, 0.6),
    cp1y: h * random(-VERT_SPREAD, VERT_SPREAD),
    cp2x: w * random(0.4, 1.0),
    cp2y: h * random(-VERT_SPREAD, VERT_SPREAD),
    endX: w / 2 + w * rightExt,
    endY: h * random(-VERT_SPREAD, VERT_SPREAD)
  };
  const BOTTOM_EXT_MIN = 0.6;
  const BOTTOM_EXT_MAX = 1.6;
  const HORIZ_SPREAD = 0.6;
  const bottomLeftExt = random(BOTTOM_EXT_MIN, BOTTOM_EXT_MAX);
  bottomLeftCurve = {
    startXOffset: -w * 0.25,
    startYOffset: h / 2,
    cp1x: -w * random(0.1, HORIZ_SPREAD),
    cp1y: h * random(0.4, 1.0), 
    cp2x: -w * random(0.2, HORIZ_SPREAD + 0.2),
    cp2y: h * random(0.8, 1.6),
    endX: -w * bottomLeftExt,
    endY: h * random(0.9, 2.0)
  };
  const bottomRightExt = random(BOTTOM_EXT_MIN, BOTTOM_EXT_MAX);
  bottomRightCurve = {
    startXOffset: w * 0.25,
    startYOffset: h / 2,
    cp1x: w * random(0.1, HORIZ_SPREAD),
    cp1y: h * random(0.4, 1.0),
    cp2x: w * random(0.2, HORIZ_SPREAD + 0.2),
    cp2y: h * random(0.8, 1.6),
    endX: w * bottomRightExt,
    endY: h * random(0.9, 2.0)
  };
}

function draw() {
  stroke(0);
  strokeWeight(6);
  fill(255);
  ellipse(cx, cy, w, h);

  if (leftCurve && rightCurve) {
    stroke(0);
    strokeWeight(6);
    noFill();

    const leftStartX = cx + leftCurve.startXOffset;
    const leftStartY = cy + leftCurve.startYOffset;
    const lcp1x = cx + leftCurve.cp1x;
    const lcp1y = cy + leftCurve.cp1y;
    const lcp2x = cx + leftCurve.cp2x;
    const lcp2y = cy + leftCurve.cp2y;
    const lendx  = cx + leftCurve.endX;
    const lendy  = cy + leftCurve.endY;
    bezier(leftStartX, leftStartY, lcp1x, lcp1y, lcp2x, lcp2y, lendx, lendy);

    const rightStartX = cx + rightCurve.startXOffset;
    const rightStartY = cy + rightCurve.startYOffset;
    const rcp1x = cx + rightCurve.cp1x;
    const rcp1y = cy + rightCurve.cp1y;
    const rcp2x = cx + rightCurve.cp2x;
    const rcp2y = cy + rightCurve.cp2y;
    const rendx  = cx + rightCurve.endX;
    const rendy  = cy + rightCurve.endY;
    bezier(rightStartX, rightStartY, rcp1x, rcp1y, rcp2x, rcp2y, rendx, rendy);

    if (bottomLeftCurve && bottomRightCurve) {
      const blStartX = cx + bottomLeftCurve.startXOffset;
      const blStartY = cy + bottomLeftCurve.startYOffset;
      const blcp1x = cx + bottomLeftCurve.cp1x;
      const blcp1y = cy + bottomLeftCurve.cp1y;
      const blcp2x = cx + bottomLeftCurve.cp2x;
      const blcp2y = cy + bottomLeftCurve.cp2y;
      const blendx  = cx + bottomLeftCurve.endX;
      const blendy  = cy + bottomLeftCurve.endY;
      bezier(blStartX, blStartY, blcp1x, blcp1y, blcp2x, blcp2y, blendx, blendy);

      const brStartX = cx + bottomRightCurve.startXOffset;
      const brStartY = cy + bottomRightCurve.startYOffset;
      const brcp1x = cx + bottomRightCurve.cp1x;
      const brcp1y = cy + bottomRightCurve.cp1y;
      const brcp2x = cx + bottomRightCurve.cp2x;
      const brcp2y = cy + bottomRightCurve.cp2y;
      const brendx  = cx + bottomRightCurve.endX;
      const brendy  = cy + bottomRightCurve.endY;
      bezier(brStartX, brStartY, brcp1x, brcp1y, brcp2x, brcp2y, brendx, brendy);
    }
    noFill();
  }

  let eyeW = constrain(w * EYE_SIZE_RATIO, 8, w * 0.45);
  let eyeH = constrain(h * EYE_SIZE_RATIO, 8, h * 0.45);
  eyeH = max(eyeH, eyeW * 1.2); 
  eyeH = constrain(eyeH, 8, h * 0.45); 
  let separation = constrain(w * EYE_SEPARATION_RATIO, eyeW + 8, w - eyeW - 8);

  const eyeY = cy - h * EYE_VERTICAL_OFFSET;
  const leftEyeX = cx - separation / 2;
  const rightEyeX = cx + separation / 2;

  noStroke();
  fill(0);
  ellipse(leftEyeX, eyeY, eyeW, eyeH);
  ellipse(rightEyeX, eyeY, eyeW, eyeH);

  if (sombreroImg) {
    let sombreroW = w * SOMBRERO_SCALE;
    let sScale = sombreroW / sombreroImg.width;
    let sombreroH = sombreroImg.height * sScale;

    const eyesTop = eyeY - eyeH / 2;
    let sombreroCenterY = eyesTop - SOMBRERO_PADDING - sombreroH / 2;

    if (sombreroCenterY - sombreroH / 2 < 0) {
      let maxH = max(1, (eyesTop - SOMBRERO_PADDING) * 2);
      sombreroH = maxH;
      sScale = sombreroH / sombreroImg.height;
      sombreroW = sombreroImg.width * sScale;
      sombreroCenterY = eyesTop - SOMBRERO_PADDING - sombreroH / 2;
    }

    imageMode(CENTER);
    image(sombreroImg, cx, sombreroCenterY, sombreroW, sombreroH);
  }

  if (img) {
    let targetW = w * imageScale;
    let scaleFactor = targetW / img.width;
    let targetH = img.height * scaleFactor;

    const PAD = 4;
    if (targetH > h - PAD) {
      targetH = max(0, h - PAD);
      scaleFactor = targetH / img.height;
      targetW = img.width * scaleFactor;
    }
    if (targetW > w - PAD) {
      targetW = max(0, w - PAD);
      scaleFactor = targetW / img.width;
      targetH = img.height * scaleFactor;
    }

    imageMode(CENTER);
    image(img, cx, cy, targetW, targetH);
  }
}
