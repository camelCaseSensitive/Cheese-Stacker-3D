let tower = [];  // Array to store each block
let fallers = [];

let areaLost = [];

let h = 25;   // Block height
let gameover = false;
let perfect = false;  // Boolean to control perfect animation
let t_perfect = 0;    // Timer for perfect animation
let t_cam = 1;        // Timer for camera easing
let reset_fade = -200;
let resetCamera = false;
let fakeTower = [];

let voice = true;
let music = true;
let sounds = true;

let startedmusic = false;

let firstPress = true;

function fallBlock(x, y, z, dx, dy){
  this.x = x;
  this.y = y;
  this.z = z;
  this.dx = dx;
  this.dy = dy;
  this.vz = 0;
  this.g = -0.1;
  this.direction = {x: 0, y: 0};
  this.t = 0;
  this.color = [random(0, 100), random(0, 100), random(60, 90)]
  
  this.fall = function() {
    this.vz += this.g;
    this.z += this.vz;
    
    this.x += abs(this.direction.x) > 0.1 ? 2 * abs(this.direction.x) / this.direction.x : 0;
    this.y += abs(this.direction.y) > 0.1 ? 2 * abs(this.direction.y) / this.direction.y : 0;
  }
  
  this.draw = function(){
    push()
      translate(this.x, this.y, this.z);
      rotateY((abs(this.direction.x) > 0.1 ? 2 * abs(this.direction.x) / this.direction.x : 0) * this.t)
      rotateX(-(abs(this.direction.y) > 0.1 ? 2 * abs(this.direction.y) / this.direction.y : 0) * this.t)
      fill(255, 255, 0)
      texture(cheese)
      stroke(255, 100, 0)
      box(this.dx, this.dy, h);
      this.t += 0.075;
    pop()
  }
}

function towerBlock(x, y, z, dx, dy){
  this.x = x;
  this.y = y;
  this.z = z;
  this.dx = dx;
  this.dy = dy;
  this.draw = function(){
    push()
      fill(255, 255, 0)
      texture(cheese)
      stroke(255, 100, 0)
    
      // noStroke()
      translate(this.x, this.y, this.z);
      box(this.dx, this.dy, h);
    pop()
  }
}

let slideBlock = {
  x: 0,
  y: 0, 
  z: h + h/2,
  dx: 100,
  dy: 100,
  th: 0,
  d: 0,
  direction: -1,
  startd: 0,
  reset: function() {
    this.x = tower[tower.length-1].x;
    this.y = tower[tower.length-1].y;
    this.z = h * tower.length + h/2;
    
    // Randomize start position
    if(tower.length % 2 === 0){
      if(random() > 0.5){
        this.x += -200;
      } else {
        this.x += 200;
      }
    } else {
      if(random() > 0.5){
        this.y += -200;
      } else {
        this.y += 200;
      }
    }
    
    // Calculate distance and motion direction
    this.d = dist(this.x, this.y, tower[tower.length-1].x, tower[tower.length-1].y);
    this.startd = dist(this.x, this.y, tower[tower.length-1].x, tower[tower.length-1].y);
    this.th = atan2(tower[tower.length-1].y - this.y, tower[tower.length-1].x - this.x);
  },
  slide: function() {
    this.d += 2 * this.direction;
    if(abs(this.d) > this.startd){
      this.direction *= -1;
    }
    this.x = tower[tower.length-1].x + this.d * cos(this.th)
    this.y = tower[tower.length-1].y + this.d * sin(this.th)
    this.dx = tower[tower.length-1].dx;
    this.dy = tower[tower.length-1].dy;
  },
  draw: function() {
    push()
      fill(255, 255, 0)
      texture(cheese)
      stroke(255, 100, 0)
    
      // noStroke()
      // rotateZ(this.th)
      translate(this.x, this.y, this.z);
      box(this.dx, this.dy, h);
    pop()
  }
}

let cam = {
  x: 300,
  y: 300,
  z: 200,
  th: Math.PI,
  phi: Math.PI - Math.PI/6,
  dist: Math.sqrt(300**2 + 300**2 + 300**2),
  lookAt: { x: 0, y:0, z: 0 }
}

function preload(){
  checker = loadShader('basic.vert', 'checker.frag');
  coiny = loadFont("Sigmar.ttf")
  cheese = loadImage("cheese2.png") // block texture

  music = new Audio("Techno Beats Loop.mp3")

  perfects = [1];
  perfects.push(new Audio("Cheesetasticc.mp3"))
  perfects.push(new Audio("Correct.mp3"))
  perfects.push(new Audio("Crispy.mp3"))
  perfects.push(new Audio("Frame Perfect.mp3"))
  perfects.push(new Audio("Genius.mp3"))
  perfects.push(new Audio("Teach Me Senpai.mp3"))
  perfects.push(new Audio("Godly.mp3"))
  perfects.push(new Audio("Le Epic.mp3"))
  perfects.push(new Audio("Love that for you.mp3"))
  perfects.push(new Audio("Your poppin off.mp3"))
  perfects.push(new Audio("Much skill.mp3"))
  perfects.push(new Audio("Noice.mp3"))
  perfects.push(new Audio("Pairfecto.mp3"))
  perfects.push(new Audio("Pog.mp3"))
  perfects.push(new Audio("Pro gamer.mp3"))
  perfects.push(new Audio("Seamlesss.mp3"))
  perfects.push(new Audio("That was art.mp3"))
  perfects.push(new Audio("Very goudaa.mp3"))
  perfects.push(new Audio("Yes Brotendo.mp3"))
  perfects.push(new Audio("Extra cheese.mp3"))
  perfects.push(new Audio("Cheesin.mp3"))
  perfects.push(new Audio("Yes king slay.mp3"))
  perfects.push(new Audio("Cheese overload.mp3"))
  perfects.push(new Audio("99 problems but a brick aint one.mp3"))

  // perfects = [perfects[0], ...perfects.slice(2,perfects.length).sort(() => Math.random() - 0.5)]

  start = [];
  start.push(new Audio("gls.mp3"))
  start.push(new Audio("GL.mp3"))
  start.push(new Audio("GL Gamer.mp3"))

  endGood = [1];
  endGood.push(new Audio("Death by cheese.mp3"))
  endGood.push(new Audio("Sadge.mp3"))
  endGood.push(new Audio("Tragic.mp3"))
  endGood.push(new Audio("Poopyy.mp3"))
  endGood.push(new Audio("fukk.mp3"))
  // endGood.push(new Audio("/Big Loss/.mp3"))
  endGood.push(new Audio("You are enough.mp3"))

  endBad = [1];
  endBad.push(new Audio("Terrible RNG.mp3"))
  endBad.push(new Audio("That was a practice run.mp3"))
  endBad.push(new Audio("Petit Fromage.mp3"))
  endBad.push(new Audio("Forever provolone.mp3"))


  randoms = [2, 0];  // Current sound byte index and counter
  randoms.push(new Audio("Stack that cheddar.mp3"))
  randoms.push(new Audio("Are ya winning son.mp3"))
  randoms.push(new Audio("Its raining cheese.mp3"))
  randoms.push(new Audio("No I in cheese.mp3"))
  randoms.push(new Audio("Feeding the mice today I see.mp3"))
  randoms.push(new Audio("Aim for the cheese.mp3"))
  randoms.push(new Audio("Sometimes cheese is the answer.mp3"))
  randoms.push(new Audio("Theyre gonna see this from space.mp3"))
  randoms.push(new Audio("Who cut the cheese.mp3"))
  randoms.push(new Audio("Sweet dreams are made of cheese.mp3"))
  randoms.push(new Audio("Were reaching cheese levels not previously thought possible.mp3"))
  randoms.push(new Audio("Cheese for days.mp3"))
  randoms.push(new Audio("Cheese parties.mp3"))
  randoms.push(new Audio("Addiction.mp3"))
  randoms.push(new Audio("Brielieve.mp3"))

  fail = [1];
  fail.push(new Audio("So close yet so far.mp3"))
  fail.push(new Audio("F.mp3"))
  fail.push(new Audio("Fug.mp3"))
  fail.push(new Audio("Epic fail.mp3"))
  fail.push(new Audio("RIP.mp3"))
  fail.push(new Audio("We kinda needed that.mp3"))

  cut = new Audio("Cut.mp3")

  // randoms = [randoms[0], randoms[1], ...randoms.slice(2,randoms.length).sort(() => Math.random() - 0.5)]
  
}

function setup() {
  createCanvas(400, 400, WEBGL);
  camera(cam.x, cam.y, cam.z, 
    cam.lookAt.x, cam.lookAt.y, cam.lookAt.z, 
    0, 0, -1)
  tower.push(new towerBlock(0, 0, h/2, 100, 100))
  slideBlock.reset()
  // frameRate(5)
  // faller = new fallBlock(1000, 0, 200, 100, 100)
}

function draw() {
  background(50);
  lights()
  pointLight(130, 130, 130, 300, cam.y, cam.z)
  // orbitControl()
  // orbitCamera()
  // cameraMoveUp(frameCount/10)
  cameraEaseUp(0.025)
  
  if(resetCamera) {
    cam.z -= ( (cam.z - 200) * 0.05 > 5 ? (cam.z - 200) * 0.05 : 5 )
    cam.lookAt.z -= ( (cam.lookAt.z - 0) * 0.05 > 5 ? (cam.lookAt.z - 0) * 0.05 : 5 )
    
    for(let i = 0; i < fakeTower.length; i++){
      fakeTower[i].draw()
      if(cam.lookAt.z < fakeTower[i].z) fakeTower.pop()
    }
    
    if(fakeTower.length <= 1) gameover = false;
    
    if(cam.z - 200 < 0.1 && cam.lookAt.z < 0.1){
      cam.z = 200;
      cam.lookAt.z = 0;
      resetCamera = false;
      fakeTower = [];
    }
  }
  
  // Checkerboard base 
  // push()
  //   shader(checker)
  //   noStroke()
  //   plane(500, 500)
  // pop()
  
  if(!gameover){
    slideBlock.slide();
    slideBlock.draw();
  } 
  
  // Draw each block in the tower
  for(let i = 0; i < tower.length; i++){
    tower[i].draw()
  }
  
  if(fallers.length > 3){
    fallers.shift()
  }

  for(let i = 0; i < fallers.length; i++){
    fallers[i].fall()
    fallers[i].draw()
  }
  
  if(perfect){
    let top = tower[tower.length-1]
    push()  
      translate(top.x, top.y, top.z - h/2)
      fill(100, 100, 255, 255 * (1-t_perfect/2))
      noStroke()
      plane(top.dx + t_perfect * 50, top.dy + t_perfect * 50)
      if(t_perfect < 2) { t_perfect += 0.05 } else {
        t_perfect = 0;
        perfect = false;
      }
    pop()
  }
  
  if(gameover && ! resetCamera){
    drawClickToReset(cam);
  }
}

function place() {
  let topBlock = tower[tower.length-1];
  
  if(abs(slideBlock.x - topBlock.x) > topBlock.dx || abs(slideBlock.y - topBlock.y) > topBlock.dy){
    fallers.push(new fallBlock(slideBlock.x, slideBlock.y, slideBlock.z, slideBlock.dx, slideBlock.dy))
    fallers[fallers.length-1].vz = 0;
    fallers[fallers.length-1].t = 0;
    fallers[fallers.length-1].direction = {
      x: 0,
      y: 0
    }

    if(tower.length == 1){
      fail[fail[0]].play()
      if(fail[0] < fail.length-1) {
        fail[0] ++
      } else {
        fail[0] = 1
      }
    } 

    if(randoms[0] != 2){
      randoms[randoms[0]-1].currentTime = 0;
      randoms[randoms[0]-1].pause()
    } else {
      randoms[randoms.length-1].currentTime = 0;
      randoms[randoms.length-1].pause()
    }

    if(tower.length < 15 && tower.length > 1){
      endBad[endBad[0]].play()
      if(endBad[0] < endBad.length-1) {
        endBad[0] ++
      } else {
        endBad[0] = 1
      }
    } else if(tower.length > 1){
      endGood[endGood[0]].play()
      if(endGood[0] < endGood.length-1) {
        endGood[0] ++
      } else {
        endGood[0] = 1
      }
    }
    
    gameover = true;
    
  } else if(abs(slideBlock.x - topBlock.x) > 0.1 || abs(slideBlock.y - topBlock.y) > 0.1) {
    let newOrigin = {
      x: topBlock.x + (slideBlock.x - topBlock.x) / 2,
      y: topBlock.y + (slideBlock.y - topBlock.y) / 2,
    }
    let newDimensions = {
      dx: topBlock.dx - abs(slideBlock.x - topBlock.x) >= 0.1 ? topBlock.dx - abs(slideBlock.x - topBlock.x) : 0.1,
      dy: topBlock.dy - abs(slideBlock.y - topBlock.y) >= 0.1 ? topBlock.dy - abs(slideBlock.y - topBlock.y) : 0.1
    }

    let fallOrigin = {
      x: abs(slideBlock.x - topBlock.x) > 0.1 ? topBlock.x + topBlock.dx / 2 * Math.sign(slideBlock.x - topBlock.x) + (slideBlock.x - topBlock.x) / 2 : topBlock.x,
      y: abs(slideBlock.y - topBlock.y) > 0.1 ? topBlock.y + topBlock.dy / 2 * Math.sign(slideBlock.y - topBlock.y) + (slideBlock.y - topBlock.y) / 2 : topBlock.y
    }
    let fallDimensions = {
      x: abs(slideBlock.x - topBlock.x) > 0.1 ? abs(slideBlock.x - topBlock.x) : topBlock.dx,
      y: abs(slideBlock.y - topBlock.y) > 0.1 ? abs(slideBlock.y - topBlock.y) : topBlock.dy
    }

    tower.push(new towerBlock(newOrigin.x, newOrigin.y, h * tower.length + h/2, newDimensions.dx, newDimensions.dy))

    fallers.push(new fallBlock(fallOrigin.x, fallOrigin.y, slideBlock.z, fallDimensions.x, fallDimensions.y))
    fallers[fallers.length-1].vz = 2;
    fallers[fallers.length-1].t = 0;
    fallers[fallers.length-1].direction = {
      x: abs(slideBlock.x - topBlock.x) > 0.1 ? (slideBlock.x - topBlock.x) : 0,
      y: abs(slideBlock.y - topBlock.y) > 0.1 ? (slideBlock.y - topBlock.y) : 0
    }

    if(randoms[1] % 3 == 0) {
      randoms[randoms[0]].play()
      if(randoms[0] < randoms.length-1) {
        randoms[0] ++
      } else {
        randoms = [randoms[0], randoms[1], ...randoms.slice(2,randoms.length).sort(() => Math.random() - 0.5)]
        randoms[0] = 2
      }
    }
    randoms[1] ++
    

    cut.play()


    // faller.x = fallOrigin.x;
    // faller.y = fallOrigin.y;
    // faller.z = h * tower.length + h/2;
    // faller.dx = fallDimensions.x;
    // faller.dy = fallDimensions.y;
    // faller.vz = 1;
    // faller.t = 0;
    // faller.direction = {
    //   x: abs(slideBlock.x - topBlock.x) > 0.1 ? (slideBlock.x - topBlock.x) : 0,
    //   y: abs(slideBlock.y - topBlock.y) > 0.1 ? (slideBlock.y - topBlock.y) : 0
    // }

    slideBlock.reset()
    t_cam = 0;
  } else {
    // Perfect placement!
    let newOrigin = {
      x: topBlock.x + (slideBlock.x - topBlock.x) / 2,
      y: topBlock.y + (slideBlock.y - topBlock.y) / 2,
    }
    let newDimensions = {
      dx: topBlock.dx - abs(slideBlock.x - topBlock.x),
      dy: topBlock.dy - abs(slideBlock.y - topBlock.y)
    }

    tower.push(new towerBlock(newOrigin.x, newOrigin.y, h * tower.length + h/2, newDimensions.dx, newDimensions.dy))

    if(randoms[0] != 2){
      randoms[randoms[0]-1].currentTime = 0;
      randoms[randoms[0]-1].pause()
    } else {
      randoms[randoms.length-1].currentTime = 0;
      randoms[randoms.length-1].pause()
    }
    
    perfects[perfects[0]].play()
    if(perfects[0] < perfects.length-1) {
      perfects[0] ++
    } else {
      perfects[0] = 1
      perfects = [perfects[0], ...perfects.slice(2,perfects.length).sort(() => Math.random() - 0.5)]
    }
    randoms[1] = 1

    slideBlock.reset()
    t_cam = 0;
    perfect = true;
  }
}

function keyPressed(e) {
  if(keyCode == 32) {
      if(keyCode == 32) {
        e.preventDefault();
      }
    if(!startedmusic) {
      music.loop = true;
      music.play()
      startedmusic = true;
    } 

    if(gameover){
      for(let i = 0; i < tower.length; i++){
        fakeTower.push(tower[i])
      }

      if(endGood[0] != 1){
        endGood[endGood[0]-1].currentTime = 0;
        endGood[endGood[0]-1].pause()
      } else {
        endGood[endGood.length-1].currentTime = 0;
        endGood[endGood.length-1].pause()
      }
      if(endBad[0] != 1){
        endBad[endBad[0]-1].currentTime = 0;
        endBad[endBad[0]-1].pause()
      } else {
        endBad[endBad.length-1].currentTime = 0;
        endBad[endBad.length-1].pause()
      }

      if(tower.length > 1) {
        resetCamera = true;
        start[round(random(0, start.length-1))].play()
      } else {
        gameover = false;
        start[round(random(0, start.length-1))].play()
      }
      tower = [tower[0]]
      // gameover = false;
      slideBlock.reset()
      reset_fade = -200;
      firstPress = false;
    } else {
      if(!resetCamera) place()
    }
  }
}

function mousePressed() {
  if(!startedmusic) {
    music.loop = true;
    music.play()
    startedmusic = true;
  } 

  if(gameover){
    for(let i = 0; i < tower.length; i++){
      fakeTower.push(tower[i])
    }

    if(endGood[0] != 1){
      endGood[endGood[0]-1].currentTime = 0;
      endGood[endGood[0]-1].pause()
    } else {
      endGood[endGood.length-1].currentTime = 0;
      endGood[endGood.length-1].pause()
    }
    if(endBad[0] != 1){
      endBad[endBad[0]-1].currentTime = 0;
      endBad[endBad[0]-1].pause()
    } else {
      endBad[endBad.length-1].currentTime = 0;
      endBad[endBad.length-1].pause()
    }

    if(tower.length > 1) {
      resetCamera = true;
      start[round(random(0, start.length-1))].play()
    } else {
      gameover = false;
      start[round(random(0, start.length-1))].play()
    }
    tower = [tower[0]]
    // gameover = false;
    slideBlock.reset()
    reset_fade = -200;
    firstPress = false;
  } else {
    if(!resetCamera) place()
  }
  // if(firstPress && !gameover){
  //   if(!perfect){
  //     start[3].play()
  //   } 
  //   firstPress = false;
  // }
}

function cameraMoveUp(dz){
  camera(cam.x, cam.y, cam.z + dz, 
      cam.lookAt.x, cam.lookAt.y, cam.lookAt.z + frameCount/10, 
      0, 0, -1)
}

function orbitCamera() {
  cam.th += 0.005;
  cam.x = cam.dist * Math.cos(cam.phi) * Math.cos(cam.th)
  cam.y = cam.dist * Math.cos(cam.phi) * Math.sin(cam.th)
}

function drawScore(camNow) {
  push()
    let pan = atan2(camNow.y - camNow.lookAt.y, camNow.x - camNow.lookAt.x)
    let tilt = atan2(camNow.z - camNow.lookAt.z, dist(camNow.x, camNow.y, camNow.lookAt.x, camNow.lookAt.y))
    translate(camNow.lookAt.x, camNow.lookAt.y, camNow.lookAt.z)
    rotateZ(pan)
    rotateY(-tilt)
    // drawCoordinates(3, 100)
    translate(dist(camNow.x, camNow.y, camNow.z, camNow.lookAt.x, camNow.lookAt.y, camNow.lookAt.z) - 96, 0, 0)
    push()
      // translate(-10, -80, 0)
      // translate(mouseX/width, 0, 0)
      textFont(coiny);
      textAlign(CENTER)
      fill(255)
      rotateY(PI/2)
      rotateZ(-PI/2)
      translate(0, -44, 0)
      text(tower.length, 0, 0)
    pop()
  pop()
}

function drawClickToReset(camNow) {
  push()
    let pan = atan2(camNow.y - camNow.lookAt.y, camNow.x - camNow.lookAt.x)
    let tilt = atan2(camNow.z - camNow.lookAt.z, dist(camNow.x, camNow.y, camNow.lookAt.x, camNow.lookAt.y))
    translate(camNow.lookAt.x, camNow.lookAt.y, camNow.lookAt.z)
    rotateZ(pan)
    rotateY(-tilt)
    // drawCoordinates(3, 100)
    translate(dist(camNow.x, camNow.y, camNow.z, camNow.lookAt.x, camNow.lookAt.y, camNow.lookAt.z) - 96, 0, 0)
    push()
      // translate(-10, -80, 0)
      // translate(mouseX/width, 0, 0)
      textFont(coiny);
      textAlign(CENTER)
      fill(255, 255, 255, reset_fade)
      rotateY(PI/2)
      rotateZ(-PI/2)
      translate(0, -20, 0)
      text("Play Again?", 0, 0)
    pop()
    reset_fade += 4
  pop()
}

function cameraEaseUp(dt) {
  // let ease = easeInOutCubic;
  // let ease = easeOutElastic;
  let ease = easeInOutSine;
  
  if(t_cam < 1){
    camera(cam.x, cam.y, cam.z + ease(t_cam) * h, 
      cam.lookAt.x, cam.lookAt.y, cam.lookAt.z + ease(t_cam) * h, 
      0, 0, -1)
    drawScore({x: cam.x, y: cam.y, z: cam.z + ease(t_cam) * h, lookAt: {x:cam.lookAt.x, y: cam.lookAt.y, z: cam.lookAt.z + ease(t_cam) * h}})
    t_cam += dt;
  } else if(t_cam != 5 ){
    // console.log("HI")
    cam.z += ease(t_cam) * h
    cam.lookAt.z += ease(t_cam) * h
    camera(cam.x, cam.y, cam.z, 
      cam.lookAt.x, cam.lookAt.y, cam.lookAt.z, 
      0, 0, -1)
    drawScore({x: cam.x, y: cam.y, z: cam.z, lookAt: {x:cam.lookAt.x, y: cam.lookAt.y, z: cam.lookAt.z}})
    t_cam = 5;
  }
  if(t_cam === 5){
    camera(cam.x, cam.y, cam.z, 
      cam.lookAt.x, cam.lookAt.y, cam.lookAt.z, 
      0, 0, -1)
    drawScore({x: cam.x, y: cam.y, z: cam.z, lookAt: {x:cam.lookAt.x, y: cam.lookAt.y, z: cam.lookAt.z}})
  }
}

function easeInOutCubic(x) {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}
function easeOutElastic(x){
  const c4 = (2 * Math.PI) / 3;
  return x === 0
    ? 0
    : x === 1
    ? 1
    : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * c4) + 1;
}

function easeInOutSine(x){
  // console.log(-(cos(PI * x) - 1) / 2)
  return -(cos(PI * x) - 1) / 2;
}

function drawCoordinates(thickness, len) {
  // 3D Coordinates
  push()
    noStroke()
    // X Axis
    push()
      fill(255, 0, 0)
      rotateZ(-Math.PI/2)
      translate(0, len/2, 0)
      cylinder(thickness, len)
      translate(0, len/2, 0)
      cone(5, 10)
    pop()

    // Y axis
    push()
      fill(0, 255, 0)
      translate(0, len/2, 0)
      cylinder(thickness, len)
      translate(0, len/2, 0)
      cone(5, 10)
    pop()

    // Z axis
    push()
      fill(0, 0, 255)
      rotateX(Math.PI/2)
      translate(0, len/2, 0)
      cylinder(thickness, len)
      translate(0, len/2, 0)
      cone(5, 10)
    pop()
  pop()
}
