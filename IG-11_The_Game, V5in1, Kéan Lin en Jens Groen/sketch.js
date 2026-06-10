var warray = new Array();
var carray = new Array();
var bgarray = new Array();

var resw;
var resc;
var crchy;
var wspeed;
var cspeed;
var ySpeed = 0;
var direc = 1;
var img;
var btime = 0;
var anitime;
var isJumping = false;
var ground;
var offset;
var fbullet;
var bgImg;
var x1 = 0;
var x2;
var scrollSpeed = 4;
var bgi = 0;
var hardcore = 0;

let titleScreenShown = false;
let gameOverC = false;
let level = 1;
let startTime;
let showTitleScreen = true; // a flag to control whether the title screen is displayed
let normalButton;
let hardcoreButton;
let lives = 3; // the number of lives the player has left
let died = false;
let isInvulnerable = false;
let opacity;
let normaldiff = false;
let hardcorediff = false;
let winC = false;
let borderVisible = false;

const startjump = 35;

function preload() {
  w0 = loadImage("assets/Idle.png");
  w1 = loadImage("assets/Walk_Frame_1_groot.png");
  w2 = loadImage("assets/Walk_Frame_2_groot.png");
  w3 = loadImage("assets/Walk_Frame_3_groot.png");
  w4 = loadImage("assets/Walk_Frame_4_groot.png");
  w5 = loadImage("assets/Walk_Frame_5_groot.png");
  w6 = loadImage("assets/Walk_Frame_6_groot.png");
  c1 = loadImage("assets/crouch_1_groot.png");
  c2 = loadImage("assets/crouch_2_groot.png");
  c3 = loadImage("assets/crouch_3_groot.png");
  c4 = loadImage("assets/crouch_4_groot.png");
  b1 = loadImage("assets/bullet.png");
  arrows = loadImage("assets/arrows.png");
  fKey = loadImage("assets/f_key.png");
  eKey = loadImage("assets/e_key.png");
  fontP = loadFont("assets/PublicPixel-z84yD.ttf");
  fontH = loadFont("assets/Something Strange.ttf");
  sfxHit = loadSound("assets/character-hit.mp3");
  sfxClick = loadSound("assets/retro-click.wav");
  sfxFinish = loadSound("assets/game-finish.wav");
  sfxLvlup = loadSound("assets/level-up.wav");
  sfxDeath = loadSound("assets/death-sound.mp3");
  sfxJump = loadSound("assets/jump-sound.mp3");
  sfxLvlX = loadSound("assets/sfxThemeX.mp3");
  sfxTheme = loadSound("assets/background-tension.mp3");
  sfxTitle = loadSound("assets/Paradigm.mp3");
  bg1 = loadImage("assets/lvl1.png");
  bg2 = loadImage("assets/lvl2.png");
  bg3 = loadImage("assets/lvl3.png");
  bg4 = loadImage("assets/lvl4.png");
  bg5 = loadImage("assets/lvl5.png");
  bgx = loadImage("assets/lvlx.png");
}

function setup() {
  //Creates a new character object with initial position and image, also creates two 'obstakels' objects
  warray.push(w1, w2, w3, w4, w5, w6);
  carray.push(c1, c2, c3, c4);
  createCanvas(1920, 1080);
  //Defines the x and y coordinate of the character, as well as the width and the height of the image
  imgwidth = 154;
  imgheight = 350;
  x = 400;
  y = height - imgheight;
  wspeed = 10;
  cspeed = 10;
  ground = height - imgheight - 130;
  anitime = 0;
  //Starting image of the character's walking animations
  img = w1;
  // Creates two new 'obstakels' with initial position and image
  obstakel1 = new obstakels(0);
  obstakel2 = new obstakels(width / 2);
  fbullet = b1;
  // Creates a new character with initial position and image
  character = new Character(x, y, img);
  startTime = millis(); // set the start time for the level
  startTime2 = millis();
  timeLeft = 30; // set the initial time left to 30 seconds
  normalButton = createButton("Normal");
  normalButton.style(
    "font-size: 24px; color: #FFFFFF; background-color: #0ED10E; border: none; padding: 32px 32px; text-align: center; display: inline-block; cursor: pointer; transitionDuration: 0.4s; border-radius: 5px; box-shadow: 0 0 10px #2AF504; font-family: fontP; width: 250px;"
  );
  normalButton.position(width / 2 - 370, height / 2 + 50);
  normalButton.mousePressed(startNormalGame);
  hardcoreButton = createButton("Hardcore");
  hardcoreButton.style(
    "font-size: 24px; color: #D33333; background-color: #000000; border: none; padding: 32px 32px; text-align: center; display: inline-block; cursor: pointer; transitionDuration: 0.4s; border-radius: 5px; box-shadow: 0 0 10px #FF0000; text-shadow: 0 0 10px #FF0000; font-family: fontP; width: 250px;"
  );
  hardcoreButton.position(width / 2 + 250 - 150, height / 2 + 50);
  hardcoreButton.mousePressed(startHardcoreGame);
  bgarray.push(bg1, bg2, bg3, bg4, bg5, bgx, bgx);
  x2 = width;
  bgImg = bg1;
}

class Character {
  //Defines the behavior of the character, including moving, jumping, and drawing on the canvas.
  constructor(x, y, img) {
    this.x = x;
    this.y = y;
    this.img = img;
    this.opacity = map(Math.sin(frameCount * 0.1), -1, 1, 0.2, 1);
  }

  animation() {
    //Controls the speed of the character's walking and crouching animations
    if (keyIsDown(DOWN_ARROW)) {
      if (anitime > cspeed * resc) {
        if (anitime > cspeed * 4) {
          anitime = 0;
        } else {
          this.img = carray[resc];
        }
      }
    } else {
      if (anitime > wspeed * resw) {
        if (anitime > wspeed * 6) {
          anitime = 0;
        } else {
          this.img = warray[resw];
        }
      }
    }
  }
  // Method to make the character jump
  jump() {
    if (!isJumping) {
      isJumping = true;
      sfxJump.play();
      ySpeed = startjump;
    }
  }

  // Method to update the character's position
  updatePosition() {
    this.y = min(ground, this.y - ySpeed);
    if (this.y >= ground) {
      ySpeed = 0;
      this.y = ground;
      isJumping = false;
    } else {
      if (keyIsDown(DOWN_ARROW)) {
        ySpeed -= 8;
      } else {
        ySpeed -= 1;
      }
    }
  }

  // Method to draw the character on the canvas
  show() {
    if (isInvulnerable) {
      this.opacity = map(Math.sin(frameCount * 0.1), -1, 1, 0.2, 1);
      tint(255, 255 * this.opacity);
    }
    image(this.img, this.x - 160, this.y, imgwidth, imgheight);
    noTint(); // resets the tint to default
  }
}

class obstakels {
  //defines the behavior of the obstacles, including moving and drawing on the canvas.
  constructor(offset) {
    this.height = 50;
    this.width = 100;
    this.x = width + this.width + offset;
    this.y = height - this.height - 130 - random(700);
  }

  move() {
    if (hardcorediff) {
      hardcore = 10;
    }
    if (this.x < -this.width) {
      this.x = width + this.width;
      this.y = height - this.height - 130 - random(700);
    } else {
      this.x -= hardcore + 5 * level;
    }
  }

  show() {
    image(fbullet, this.x, this.y, this.width, this.height);
  }

  collision() {
    //checks if the character and the bullet/rocket have caused a collision
    if (
      this.x < HBX + HBwidth &&
      this.x + this.width > HBX &&
      this.y < HBY + HBheight &&
      this.y + this.height > HBY
    ) {
      if (!isInvulnerable) {
        sfxTheme.stop();
        sfxLvlX.stop();
        sfxHit.play();
        //removes a life
        lives--;
        if (lives > 0) {
          restartLevel();
        }
      }
    }
    // Game Over if there are 0 lives left.
    if (lives === 0) {
      gameOver();
    }
  }
}
function lopen() {
  direc = 1;
  if (keyIsDown(UP_ARROW)) {
    character.jump();
  }
}

function hitbox() {
  //defines the hitbox of the character
  HBX = 265;
  HBwidth = imgwidth - 50;
  HBY = character.y + crchy;
  HBheight = imgheight - crchy;
  if (keyIsDown(DOWN_ARROW)) {
    crchy = 70;
  } else {
    crchy = 0;
  }
  //Visual hitbox to see the hitbox of the character, used in beta-phase
  //rect(HBX, HBY, HBwidth, HBheight);
}

function timeleft() {
  // Calculate the elapsed time
  let elapsedTime = millis() - startTime;
  let elapsedTime2 = millis() - startTime2;
  // Calculate the time left as 30 seconds minus the elapsed time
  timeLeft = 30 - elapsedTime / 1000;

  // Display the time left on the canvas
  textSize(20);
  textFont(fontP);
  fill("rgba(254,254,254,0.9)");
  textAlign(CENTER, CENTER);
  if (timeLeft >= 10) {
    text("Seconds left: " + timeLeft.toFixed(1), 200, 30); // display the time left with one decimal place
  } else {
    text("Seconds left: " + timeLeft.toFixed(1), 190, 30); // display the time left with one decimal place
  }
  // display level and lifes left
  text("Lives left: " + lives, 150, 60);
  text(`Level: ${level}`, 100, 90);
  if (died) {
    textSize(30);
    textFont(fontP);
    fill("rgb(255,0,0)");
    textAlign(CENTER, CENTER);
    if (lives > 1) {
      noFill();
      stroke("rgb(255,0,0)");
      strokeWeight(10);
      rect(0, 0, width, height);
      noStroke();
      fill("red")
      text("You have " + lives + " lives left.", width / 2, height / 2 - 100);
    } else {
      fill("red")
      text("You have " + lives + " life left.", width / 2, height / 2 - 100);
    }
    noFill();
    stroke("rgb(255,0,0)");
    strokeWeight(10);
    rect(0, 0, width, height);
    noStroke();
    fill("black");
    text("The level will now restart.", width / 2, height / 2);
  }
  if (timeLeft <= 0) {
    // Start a new level
    level += 1;
    if (bgi != 6) {
      bgImg = bgarray[bgi + 1];
      bgi += 1;
      scrollSpeed += 2;
    }
    if (level != 6) {
      sfxLvlup.play();
    }
    startTime = millis(); // reset the start time
    startTime2 = millis(); // reset the start time
    timeLeft = 30; // reset the time left to 30 seconds
    borderVisible = true; // set the border to be visible
  }
  if (borderVisible && millis() - startTime2 < 2000 && level != 6 && !gameOverC && died) {
    noFill();
    stroke("rgb(0,255,0)");
    strokeWeight(10);
    rect(0, 0, width, height);
    noStroke();
    fill("white");
    textSize(48);
    textAlign(CENTER, CENTER);
    textFont(fontP);
    text("Level Up!", width / 2, height / 2 - 100);
  }
}

function win() {
  if (level === 6 & !winC) {
    winC = true;
    sfxTheme.stop();
    sfxFinish.play();
    noStroke();
    fill("rgba(0,0,0,0.6)");
    rect(0, 0, width, height);
    textFont(fontP);
    textAlign(CENTER, CENTER);
    textSize(60);
    fill("rgb(20,251,0)");
    text("YOU WIN!", width / 2, height / 2);
    fill("white");
    textSize(30);
    text("To start endless mode, press 'E'", width / 2, height / 2 + 100);
    noLoop();
  }
}
function restartLevel() {
  // reset the level and restart the game
  isInvulnerable = true;
  died = true;
  x = 400;
  y = height - imgheight;
  obstakel1.x = 0;
  obstakel2.x = width / 2;
  startTime = millis(); // reset the start time
  timeLeft = 30; // reset the time left to 30 seconds
  level = level;
  lives = lives;
  setTimeout(function () {
    died = false;
  }, 3500); // 3.5 seconds
  setTimeout(function () {
    isInvulnerable = false;
  }, 3500); // 3.5 seconds
  setTimeout(function () {
    if (level <= 5){
    sfxTheme.setVolume(0.3);
    sfxTheme.play();
    }
    if (level > 5){
      sfxLvlX.play();
    }
  }, 200); // 0.2 seconds
}
function gameOver() {
  gameOverC = true;
  sfxDeath.play();
  noStroke();
  fill("rgba(0,0,0,0.6)");
  rect(0, 0, width, height);
  textFont(fontP);
  textAlign(CENTER, CENTER);
  textSize(60);
  fill("red");
  text("Game Over", width / 2, height / 2);
  fill("white");
  textSize(30);
  text(
    "To restart the game, press 'F5' or press 'Spacebar'",
    width / 2,
    height / 2 + 100
  );
  noLoop();
}

function scroll() {
  x1 -= scrollSpeed;
  x2 -= scrollSpeed;

  if (x1 < -width) {
    x1 = width;
  }
  if (x2 < -width) {
    x2 = width;
  }
}

function draw() {
  if (showTitleScreen) {
    // draw the title screen
    background("black");
    textSize(80);
    fill(255); // set the text color to white
    textAlign(CENTER, CENTER);
    textFont(fontP);
    text("IG-11: The Game", width / 2, height / 2 - 120); // draw the game title
    textSize(30);
    text("Select a difficulty to start the game:", width / 2, height / 2);
    textSize(40);
    text("Controls", width / 2, height / 2 + 200);
    image(arrows, width / 2 - 150, 800, arrows.width / 5, arrows.height / 5);
    image(fKey, width / 2 + 85, 800 + 80, fKey.width / 5, fKey.height / 5);
    textSize(20);
    textStyle(ITALIC);
    text("Movement:", width / 2 - 110, 985);
    text("Jump", width / 2 - 115, 1015);
    text("Crouch", width / 2 - 115, 1035);
    text("Fullscreen", width / 2 + 125, 985);
    text("mode", width / 2 + 125, 1005);
    // draw the start button
    normalButton.show();
    hardcoreButton.show();
    if (!titleScreenShown) {
      sfxTitle.setVolume(0.3);
      sfxTitle.play();
      titleScreenShown = true;
    }
  } else {
    if (gameOverC) {
      gameOver();
    } else {
      //a loop that updates the position of the character and the obstakels, checks for collisions, and draws them on the canvas.
      image(bgImg, x1, 0, width, height);
      image(bgImg, x2, 0, width, height);
      scroll();
      //Draws the hitbox of the character in alpha-phase of the game to check if the hitbox corresponds with the image drawn
      hitbox();
      // Updates and shows the character
      character.show();
      character.animation();
      character.updatePosition();
      //Updates and shows the obstacles
      obstakel1.move();
      obstakel1.show();
      obstakel1.collision();
      obstakel2.move();
      obstakel2.show();
      obstakel2.collision();
      anitime = anitime + 1;
      resw = round(anitime / wspeed);
      resc = round(anitime / cspeed);
      lopen();
      timeleft();
      win();
    }
  }
}

function startNormalGame() {
  // start the game with 3 lives
  showTitleScreen = false;
  lives = 3;
  // initialize the game
  normaldiff = true;
  startGame();
}

function startHardcoreGame() {
  // start the game with 1 life
  showTitleScreen = false;
  hardcorediff = true;
  lives = 1;
  // initialize the game
  startGame();
}

function startGame() {
  // hide the title screen and start the game
  showTitleScreen = false;
  normalButton.hide();
  hardcoreButton.hide();
  sfxTitle.stop();
  sfxTheme.setVolume(0.3);
  sfxTheme.play();
  startTime = millis(); // reset the start time for the level
  timeLeft = 30; // reset the time left for the level
}

function restartGame() {
  sfxTheme.setVolume(0.3);
  sfxTheme.play();
  //restartButton.hide();
  // Resets game variables, but only works if a restartButton is added in the user interface.
  gameOverC = false;
  x = 400;
  y = height - imgheight;
  obstakel1.x = 0;
  obstakel2.x = width / 2;
  startTime = millis(); // reset the start time
  timeLeft = 30; // reset the time left to 30 seconds
  level = 1;
  if (normaldiff) {
    lives = 3;
  }
  if (hardcorediff) {
    lives = 1;
  }
  x1 = 0;
  x2 = width;
  bgImg = bg1;
  loop();
}


function keyPressed() {
  if (gameOverC === true) {
    if (key == " ") {
      restartGame();
    }
  }
  if (key == "f") {
    let fs = fullscreen();
    fullscreen(!fs);
  }
  if (winC) {
    if (key === "e") {
      loop();
      sfxLvlX.play();
    }
  }
}
function mousePressed() {
  if (mousePressed) {
    sfxClick.play();
  }
}
