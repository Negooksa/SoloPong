const canvas = document.getElementById('pong');
const ctx = canvas.getContext('2d');
const startbtn = document.getElementById('start-reset');
const movement = document.querySelectorAll('movement');

let lgRaq = 100;
const raqX_base = canvas.clientWidth/2-(lgRaq/2);
const raqY_base = canvas.clientHeight-canvas.clientHeight/18;
let raqX = canvas.clientWidth/2-(lgRaq/2);
let raqY = canvas.clientHeight-canvas.clientHeight/18;
let vitesseRaq = 5;

const ballX_base = canvas.clientWidth/2;
const ballY_base = canvas.clientHeight-canvas.clientHeight/18-15;
let ballX = ballX_base;
let ballY = ballY_base;
let dirX = 5;
let dirY = -5;

let loopID;
let LeftLoopID;
let RightLoopID;
let en_cours;
let Compteur = 0;
let CompteurIntervalID;

function rectArrondiFilled(ctx, x, y, largeur, hauteur, rayon) {
    ctx.beginPath();
    ctx.fillStyle='#EB9D10';
    ctx.moveTo(x, y + rayon);
    ctx.lineTo(x, y + hauteur - rayon);
    ctx.quadraticCurveTo(x, y + hauteur, x + rayon, y + hauteur);
    ctx.lineTo(x + largeur - rayon, y + hauteur);
    ctx.quadraticCurveTo(
      x + largeur,
      y + hauteur,
      x + largeur,
      y + hauteur - rayon,
    );
    ctx.lineTo(x + largeur, y + rayon);
    ctx.quadraticCurveTo(x + largeur, y, x + largeur - rayon, y);
    ctx.lineTo(x + rayon, y);
    ctx.quadraticCurveTo(x, y, x, y + rayon);
    ctx.stroke();
    ctx.fill();
}

function drawBall() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  rectArrondiFilled(ctx, raqX, raqY, lgRaq, 15, 10);
  ctx.beginPath();
  ctx.arc(ballX, ballY, 12, 0, 2 * Math.PI);
  ctx.fillStyle = '#1AB6EB';
  ctx.fill();
}

function updateBall() {
  ballX += dirX;
  ballY += dirY;
  if (ballY < 12){ // Rebondi mur haut
    ballY=12;
    dirY=dirY*(-1);
  }
  if((ballY > raqY-15 && ballY < raqY+15) && (ballX >= raqX && ballX <= raqX+lgRaq )){ // Rebondi raquette
    ballY=raqY-15;
    dirY=dirY*(-1);
  }
  else if(ballY > canvas.height-12){ // Perdu
    perdu();
  }
  else if(ballX > canvas.width - 12){ // Rebondi mur droite
    ballX=canvas.width-12;
    dirX=dirX*(-1);
  }
  else if(ballX < 12){ // Rebondi mur gauche
    ballX=12;
    dirX=dirX*(-1);
  }
}

function CompteurLoop(){
  Compteur++;
  document.getElementById("score").textContent=Compteur;
}

function BallLoop() {
  updateBall();
  drawBall();
  loopID = requestAnimationFrame(BallLoop);
}

function perdu(){
  cancelAllAnimations();
  en_cours=false;
  ballX = ballX_base;
  ballY = ballY_base;
  raqX = raqX_base;
  raqY = raqY_base;
  dirX=0;
  dirY=0;
  document.getElementById("msg").textContent="Perdu ! Vous avez survécu "+Compteur+" secondes";
  clearInterval(CompteurIntervalID);
}


// Gestion d'événements

startbtn.addEventListener('click', ()=> {
  cancelAllAnimations();
  clearInterval(CompteurIntervalID);
  Compteur=0;
  document.getElementById("score").textContent=0;
  if(!en_cours) active_raquette();
  en_cours=true;
  ballX = ballX_base;
  ballY = ballY_base;
  raqX = raqX_base;
  raqY = raqY_base;
  dirX=5;
  dirY=-5;
  BallLoop();
  CompteurIntervalID = setInterval(CompteurLoop, 1000);
})

/*
movement.forEach(btn =>{
  btn.addEventListener("keydown", (e)=>{
    switch(e.key){
      case "ArrowLeft":
        if(raqX>0) raqX -= vitesseRaq;
        break;
      case "ArrowRight":
        if(raqX + lgRaq < canvas.width) x += vitesseRaq;
        break;
      default:
        break;
    }
    rectArrondiFilled(ctx, raqX, raqY, lgRaq, 15, 10);
    })
  })*/

function active_raquette(){
  document.addEventListener("keydown", (e)=>{
    switch(e.key){
      case "ArrowLeft":
        cancelAnimationFrame(RightLoopID);
        cancelAnimationFrame(LeftLoopID);
        LeftLoop()
        break;
      case "ArrowRight":
        cancelAnimationFrame(LeftLoopID);
        cancelAnimationFrame(RightLoopID);
        RightLoop();
        break;
      default:
        break;
    }
    rectArrondiFilled(ctx, raqX, raqY, lgRaq, 15, 10);
  })
  document.addEventListener("keyup", (e)=>{
    switch(e.key){
      case "ArrowLeft":
        cancelAnimationFrame(LeftLoopID);
      case "ArrowRight":
        cancelAnimationFrame(RightLoopID);
    }
  })
}

function LeftLoop(){
  if(raqX>0 && en_cours) raqX -= vitesseRaq;
  LeftLoopID=requestAnimationFrame(LeftLoop);
}

function RightLoop(){
  if(raqX+lgRaq<canvas.width && en_cours) raqX += vitesseRaq;
  RightLoopID=requestAnimationFrame(RightLoop);
}

function cancelAllAnimations(){
  cancelAnimationFrame(loopID);
  cancelAnimationFrame(LeftLoopID);
  cancelAnimationFrame(RightLoopID);
}

drawBall();
rectArrondiFilled(ctx, raqX, raqY, lgRaq, 15, 10);