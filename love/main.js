/* ============================
   🎠 CAROUSEL (UNCHANGED)
   ============================ */
var radius = 240;
var autoRotate = true;
var rotateSpeed = -60;
var imgWidth = 120;
var imgHeight = 170;

setTimeout(init, 1000);

var odrag = document.getElementById('drag-container');
var ospin = document.getElementById('spin-container');
var aImg = ospin.getElementsByTagName('img');
var aEle = [...aImg];

ospin.style.width = imgWidth + "px";
ospin.style.height = imgHeight + "px";

var ground = document.getElementById('ground');
ground.style.width = radius * 3 + "px";
ground.style.height = radius * 3 + "px";

function init(delayTime) {
  for (let i = 0; i < aEle.length; i++) {
    aEle[i].style.transform =
      `rotateY(${i * (360 / aEle.length)}deg) translateZ(${radius}px)`;
    aEle[i].style.transition = "transform 1s";
    aEle[i].style.transitionDelay =
      delayTime || (aEle.length - i) / 4 + "s";
  }
}

var tX = 0, tY = 10;
function applyTransform(obj) {
  if (tY > 180) tY = 180;
  if (tY < 0) tY = 0;
  obj.style.transform = `rotateX(${-tY}deg) rotateY(${tX}deg)`;
}

if (autoRotate) {
  var animationName = rotateSpeed > 0 ? 'spin' : 'spinRevert';
  ospin.style.animation = `${animationName} ${Math.abs(rotateSpeed)}s infinite linear`;
}

document.onpointerdown = function (e) {
  let sX = e.clientX, sY = e.clientY;
  document.onpointermove = function (e) {
    tX += (e.clientX - sX) * 0.1;
    tY += (e.clientY - sY) * 0.1;
    applyTransform(odrag);
    sX = e.clientX;
    sY = e.clientY;
  };
  document.onpointerup = function () {
    document.onpointermove = document.onpointerup = null;
  };
  return false;
};

/* ============================
   💖 HEART CATCH GAME (FIXED)
   ============================ */

let heartCount = 0;
const REQUIRED = 10;

/* Enable clicks on heart containers (CSS override) */
window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("side-hearts-left").style.pointerEvents = "auto";
  document.getElementById("side-hearts-right").style.pointerEvents = "auto";

});

/* Detect heart click */
document.addEventListener("click", function (e) {
  if (!e.target.classList.contains("side-heart")) return;

  heartCount++;
  e.target.remove();

  counter.innerText = `✨ ${heartCount} / ${REQUIRED}`;
  
  if (heartCount >= REQUIRED) {
    document.getElementById("catch-hint").innerText = "Magic Unlocked! ✨";
    triggerMagic();
  }
});

/* Counter UI */
const counter = document.createElement("div");
counter.style.position = "fixed";
counter.style.bottom = "20px";
counter.style.left = "50%";
counter.style.transform = "translateX(-50%)";
counter.style.padding = "10px 20px";
counter.style.background = "rgb(46, 0, 9)";
counter.style.color = "#fff";
counter.style.borderRadius = "25px";
counter.style.fontSize = "16px";
counter.style.zIndex = "9999";
counter.innerText = `✨ 0 / ${REQUIRED}`;
document.body.appendChild(counter);

/* Redirect to FINAL PAGE */
function triggerMagic() {
  document.body.style.transition = "opacity 1.2s ease";
  document.body.style.opacity = "0";

  setTimeout(() => {
    window.location.href = "../HeartBirthday/index.html";
  }, 1200);
}

