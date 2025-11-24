let adj = [];
let noun = [];
let conj = [];
let punc = [];
let pronoun = [];
let img0, img1, img2;
let randoImg;
let imgs = [];
let names = [];

function preload() {
  img0 = loadImage("/assets/pepper.png");
  img1 = loadImage("/assets/soup.png");
  img2 = loadImage("/assets/sour.png");

  font = loadFont("/assets/comfortaa.ttf");
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont(font);

  wordstores();

  imgs = [img0, img1, img2];
  randoImg = random(imgs);
}

function draw() {
  background("black");

  frame();

  frameRate(1);
  textSize(15);
  textAlign(LEFT);

  header();

  note();

  image(randoImg, width / 1.5, height / 2, 200, 200);

  closing();
}

function frame() {
  push();
  rectMode(CENTER);
  stroke(color("red"));
  strokeWeight(3);
  fill("lightgrey");
  rect(width / 2, height / 2, width - 20, height - 20, 20);
  pop();
}

function wordstores() {
  adj = ["sweet", "sour", "crunchy", "umami", "spicy", "hot"];
  noun = ["person", "meal", "soup", "dessert", "lunch", "brunch"];
  pronoun = ["my", "their", "her", "his", "our"];
  conj = ["and", "or", "but"];
  punc = [".", "!", "?", "..."];
  names = ["Jimmy", "Joe", "Billy", "Bob", "Georgina", "Sally"];
}

function header() {
  text("Dear Journal, \n\n", width / 8, height / 8);
}

function note() {
  text(
    "Today" + " my " + random(noun) + " was " + random(adj),
    width / 8,
    height / 5
  );

  for (y = height / 3.5; y < height - height / 4.5; y += 64) {
    text(random(conj), width / 8, y);
    text(
      random(pronoun) + " " + random(noun) + " was " + random(adj),
      width / 8,
      y + 17
    );
  }
}

function closing() {
  push();
  textStyle(ITALIC);
  let randoName = random(names);
  text("From, \n" + randoName, width / 8, height - height / 8);
  pop();
}
