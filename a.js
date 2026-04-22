/**
 * Birthday Website Main Controller
 * Fully refactored with descriptive English naming.
 */

// --- Constants and State ---
const STICKER_ANIMATION_KEYFRAMES = "rto .8s infinite alternate";
const ACCESS_PASSWORD = "bday";

let hasAccessUnlocked = false;
let currentStickerIndex = 0;
let sequenceControlStage = 0; // Tracks the initialization stage
let interactionClickCount = 0; // Tracks clicks on the message box
let initialGreetingHeader = "";

// --- DOM Element Selectors ---
const backgroundWallpaper = document.getElementById("wallpaper");
const backgroundOverlay = document.getElementById("backgroundOverlay");
const contentContainer = document.getElementById("Content");
const giftButtonElement = document.getElementById("giftButton");
const giftBoxContainer = document.getElementById("giftBoxContainer");
const instructionTextLabel = document.getElementById("instructionText");
const primaryStickerImage = document.getElementById("mainStickerImage");
const greetingTitleHeader = document.getElementById("halo");
const messageBoxContainer = document.getElementById("messageBox");
const primaryMessageText = document.getElementById("primaryMessage");
const actionButtonWrapper = document.getElementById("actionButtonWrapper");
const nextStepButton = document.getElementById("nextStepButton");
const interactionInstructionLabel = document.getElementById("interactionInstruction");
const secondaryStickerImages = [
  document.getElementById("fotostiker1"),
  document.getElementById("fotostiker2"),
  document.getElementById("fotostiker3"),
  document.getElementById("fotostiker4"),
  document.getElementById("fotostiker5")
];
const rejectionOverlay = document.getElementById("skipRejectionOverlay");
const rejectionStickerImage = document.getElementById("stikerditolak");
const rejectionTextLabel = document.getElementById("kataditolak");
const backgroundMusicPlayer = document.getElementById("backgroundMusic");

// --- Component Inits ---

const FeedbackTimerAlert = Swal.mixin({
  timer: 5300,
  allowOutsideClick: false,
  showConfirmButton: false,
  timerProgressBar: true,
  imageHeight: 90,
});

const InteractiveDecisionAlert = Swal.mixin({
  allowOutsideClick: false,
  cancelButtonColor: "#FF0040",
  imageHeight: 80,
});

window.addEventListener("load", () => {
  requestSecretAccess();
  // Set initial content visibility immediately to match original behavior
  contentContainer.style.opacity = "1";
  contentContainer.style.marginTop = "16vh";
});

function requestSecretAccess() {
  Swal.fire({
    title: "🎂 Birthday Surprise",
    text: "Enter the secret password (Demo: bday)",
    input: "password",
    inputPlaceholder: "Enter the magic word…",
    confirmButtonText: "Celebrate! ✨",
    allowOutsideClick: false,
    allowEscapeKey: false,
    preConfirm: (value) => {
      if (value !== ACCESS_PASSWORD) {
        Swal.showValidationMessage("❌ Wrong password");
      }
      return value;
    }
  }).then((result) => {
    if (result.isConfirmed && result.value === ACCESS_PASSWORD) {
      hasAccessUnlocked = true;
      notifyAccessGranted();
    }
  });
}

function notifyAccessGranted() {
  Swal.fire({
    html: `
      <div style="font-size:60px; margin-bottom:12px;">🔓</div>
      <div style="font-size:22px; color:#ff9ecb; font-weight:600;">Unlocked! 🎉</div>
      <div style="margin-top:6px; color:#ddd;">Time for your birthday surprise!</div>
    `,
    background: "#0b0b0b",
    showConfirmButton: false,
    timer: 1600,
    allowOutsideClick: false
  });
}

// --- Sequence Control Logic ---

function transitionToMainView() {
  giftBoxContainer.style.display = "none";
  instructionTextLabel.style.display = "none";
  contentContainer.style.opacity = "1";
  contentContainer.style.marginTop = "0";
  backgroundOverlay.style.opacity = "0.7";
  backgroundWallpaper.style.transform = "scale(1.5)";
}

async function startCelebrationSequence() {
  backgroundOverlay.style.opacity = "0";
  backgroundWallpaper.style.transform = "scale(1)";
  primaryStickerImage.style.display = "inline-flex";
  
  setTimeout(updateStickerDisplay, 200);
  setTimeout(typeGreetingHeader, 500);
}

function updateStickerDisplay() {
  const stickerSourceList = [
    primaryStickerImage.src,
    secondaryStickerImages[0].src,
    secondaryStickerImages[1].src,
    secondaryStickerImages[2].src,
    secondaryStickerImages[3].src
  ];
  
  primaryStickerImage.src = stickerSourceList[currentStickerIndex];
  primaryStickerImage.style.display = "inline-flex";
  primaryStickerImage.style.opacity = "1";
  primaryStickerImage.style.transform = "scale(1)";
}

function minimizeActiveSticker() {
  primaryStickerImage.style.transition = "all .7s ease";
  primaryStickerImage.style.transform = "scale(.1)";
}

function applyStickerPulsation() {
  primaryStickerImage.style.animation = STICKER_ANIMATION_KEYFRAMES;
}

function revealMessageBox() {
  messageBoxContainer.style.position = "relative";
  messageBoxContainer.style.opacity = "1";
  messageBoxContainer.style.visibility = "visible";
  messageBoxContainer.style.transform = "scale(1)";
  messageBoxContainer.style.marginTop = "0";
  
  typePrimaryMessage();
  sequenceControlStage = 1;
}

function fadeMessageBoxEffect() {
  backgroundWallpaper.style.transform = "scale(2)";
  backgroundOverlay.style.opacity = "0.3";
  messageBoxContainer.style.position = "relative";
  messageBoxContainer.style.transition = "all .7s ease";
}

function typeGreetingHeader() {
  new TypeIt("#halo", {
    strings: [initialGreetingHeader],
    startDelay: 50,
    speed: 40,
    waitUntilVisible: true,
    afterComplete: function () {
      greetingTitleHeader.innerHTML = initialGreetingHeader;
      setTimeout(revealMessageBox, 200);
    },
  }).go();
}

function activateStepButton() {
  backgroundWallpaper.style.transform = "scale(1)";
  actionButtonWrapper.style.opacity = "1";
  actionButtonWrapper.style.transform = "scale(1)";
  sequenceControlStage = 1;
}

async function redirectToFinalPage() {
  document.body.style.transition = "opacity 1.2s ease";
  document.body.style.opacity = "0";
  setTimeout(() => {
    window.location = "./love/index.html";
  }, 1200);
}

const rawMessageContentStage1 = primaryMessageText.innerHTML;
primaryMessageText.innerHTML = "";

function typePrimaryMessage() {
  new TypeIt("#primaryMessage", {
    strings: [rawMessageContentStage1],
    startDelay: 400,
    speed: 50,
    cursor: false,
    deleteSpeed: 20,
    breakLines: false,
    waitUntilVisible: true,
    html: true,
    lifelike: true,
    afterComplete: function () {
      enableInteractionPrompt();
    },
  }).go();
}

let isInteractionActive = false;
const originalInteractionText = interactionInstructionLabel.innerHTML;

messageBoxContainer.onclick = function () {
  if (isInteractionActive) {
    if (interactionClickCount === 1) {
      setTimeout(advanceToNextMessageSet, 400);
    } else if (interactionClickCount === 2) {
      executeStorySequence();
    }
    interactionInstructionLabel.style.opacity = "0";
    isInteractionActive = false;
  }
};

function enableInteractionPrompt() {
  interactionInstructionLabel.innerHTML = originalInteractionText;
  interactionInstructionLabel.style.opacity = "0.8";
  isInteractionActive = true;
  interactionClickCount += 1;
}

function showIconTapPrompt() {
  interactionInstructionLabel.innerHTML = "[ Tap one of the birthday icons! ]";
  interactionInstructionLabel.style.opacity = "0.8";
}

function flashPrimaryMessage() {
  primaryMessageText.style.opacity = "0";
  setTimeout(() => {
    primaryMessageText.style.opacity = "1";
  }, 400);
}

function advanceToNextMessageSet() {
  setTimeout(executeStorySequence, 600);
}

const rawMessageContentStage2 = document.getElementById("secondMessageContent").innerHTML;
const rawMessageContentStage3 = document.getElementById("thirdMessageContent").innerHTML;

function typeDetailedMessages() {
  backgroundWallpaper.style.transform = "scale(1.5)";
  primaryMessageText.innerHTML = "";
  new TypeIt("#primaryMessage", {
    strings: [rawMessageContentStage2, rawMessageContentStage3],
    startDelay: 20,
    speed: 50,
    cursor: true,
    deleteSpeed: 30,
    breakLines: false,
    waitUntilVisible: true,
    html: true,
    lifelike: true,
    afterComplete: function () {
      primaryMessageText.innerHTML = rawMessageContentStage3;
      setTimeout(typeSpecialPersonMessage, 700);
    },
  }).go();
}

const rawMessageContentStage4 = document.getElementById("fourthMessageContent").innerHTML;
document.getElementById("fourthMessageContent").innerHTML = "";

function typeSpecialPersonMessage() {
  backgroundWallpaper.style.transform = "scale(1)";
  minimizeActiveSticker();
  currentStickerIndex = 2;
  setTimeout(updateStickerDisplay, 300);
  
  new TypeIt("#fourthMessageContent", {
    strings: [rawMessageContentStage4],
    startDelay: 1,
    speed: 52,
    cursor: true,
    waitUntilVisible: true,
    html: true,
    lifelike: true,
    afterComplete: function () {
      document.getElementById("fourthMessageContent").innerHTML = rawMessageContentStage4;
      setTimeout(typeHeartfeltMessage, 700);
    },
  }).go();
}

const rawMessageContentStage5 = document.getElementById("fifthMessageContent").innerHTML;
document.getElementById("fifthMessageContent").innerHTML = "";

function typeHeartfeltMessage() {
  backgroundWallpaper.style.transform = "scale(1.5)";
  minimizeActiveSticker();
  currentStickerIndex = 3;
  setTimeout(updateStickerDisplay, 300);
  
  new TypeIt("#fifthMessageContent", {
    strings: [rawMessageContentStage5],
    startDelay: 1,
    speed: 52,
    cursor: true,
    waitUntilVisible: true,
    html: true,
    lifelike: true,
    afterComplete: function () {
      document.getElementById("fifthMessageContent").innerHTML = rawMessageContentStage5 + " 😊";
      setTimeout(typeFuturePlanningMessage, 700);
    },
  }).go();
}

const rawMessageContentStage6 = document.getElementById("sixthMessageContent").innerHTML;
document.getElementById("sixthMessageContent").innerHTML = "";

function typeFuturePlanningMessage() {
  backgroundWallpaper.style.transform = "scale(1)";
  minimizeActiveSticker();
  currentStickerIndex = 4;
  setTimeout(updateStickerDisplay, 300);
  
  new TypeIt("#sixthMessageContent", {
    strings: [rawMessageContentStage6],
    startDelay: 1,
    speed: 52,
    cursor: true,
    waitUntilVisible: true,
    html: true,
    lifelike: true,
    afterComplete: function () {
      document.getElementById("sixthMessageContent").innerHTML = rawMessageContentStage6;
      setTimeout(activateStepButton, 400);
    },
  }).go();
}

function executeStorySequence() {
  minimizeActiveSticker();
  currentStickerIndex = 1;
  setTimeout(updateStickerDisplay, 300);
  flashPrimaryMessage();
  setTimeout(typeDetailedMessages, 400);
}

// --- Interaction Handlers ---

giftBoxContainer.onclick = function () {
  if (sequenceControlStage === 0) {
    backgroundMusicPlayer.play();
    sequenceControlStage = 1;
    
    giftBoxContainer.style.transition = "all .8s ease";
    giftBoxContainer.style.transform = "scale(10)";
    giftBoxContainer.style.opacity = "0";
    
    backgroundWallpaper.style.transform = "scale(1.5)";
    instructionTextLabel.style.display = "none";
    
    setTimeout(transitionToMainView, 300);
    setTimeout(setupGreetingEnvironment, 500);
  }
};

function setupGreetingEnvironment() {
  window.userNameGlobal = "My Friend";
  initialGreetingHeader = "Happy Birthday! 🎉";
  startCelebrationSequence();
}

nextStepButton.onclick = function () {
  if (sequenceControlStage === 1) {
    showBirthdayCelebrationPrompt();
  }
};

async function showBirthdayCelebrationPrompt() {
  const promptTitleSubject = "How about we celebrate your birthday in style?";
  const actionDescription = "Your choice is:";
  const confirmTextLabel = "Absolutely, let’s celebrate! 🎉";
  const cancelTextLabel = "Maybe another time";

  const { isConfirmed: userAgreesToCelebrate } = await InteractiveDecisionAlert.fire({
    title: `${window.userNameGlobal}, ${promptTitleSubject}`,
    text: actionDescription,
    imageUrl: secondaryStickerImages[4].src,
    showCancelButton: true,
    confirmButtonText: confirmTextLabel,
    cancelButtonText: cancelTextLabel,
  });

  if (userAgreesToCelebrate) {
    redirectToFinalPage();
  } else {
    await FeedbackTimerAlert.fire({
      title: rejectionTextLabel.innerHTML,
      timer: 5000,
      imageUrl: document.getElementById("stikerditolak").src,
    });
    redirectToFinalPage();
  }
}
