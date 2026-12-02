

const CONFIG = {
  hisName: "Jushwin Joy",

  letter: `Happy Birthday My Dear Mia Cara, My Bangaram, My Amul Babyyy, My Jessiluu and My Dear Bavaaaa! 🥹💙🎂

You're the best person I met in my life. ❤️

Almost one year oka person naatho ela online asalu anukole. Nannu ela bharinchavo teliyadhu 😂 kani neetho prati moment chala bagundhi, Jessiluu. 💙 Neetho matladinappudu time teliyadhu, Jessy! 🥹✨

Nuvvu naatho enni godavalu padina, I still choose you. ❤️ Nee kopam tagge varaku wait chesta, neeku reassurance ista. Kani naaku neetho friendship or ee bond break chesukovalani asalu ledhu. Aa thought eh bhayankaram ga untadhi. 🥺🫂

At least nee next birthday ki just nuvvu nenu manchi time spend cheddham, adi neeku nachinattu. I really want to be beside you at least on your birthday, Bangaram. 🥹💙

Neetho endhuku intha close ayyaano teliyadhu, but malli chepthunna...

YOU'RE THE MOST IMPORTANT PERSON. YOU'RE MY FIRST PRIORITY, BAVA. ❤️🫶

Eppudu ala anukoku nenu neeku value ivvatledhu ani. Adhi jaragadhu. 🥺💗

I want you to be the most successful person. I wanna see you be successful in your life, and nenu eppudu neethone unta. Edi aina, nee hard times lo, nee happiness lo. I wanna be a pillar of support to you. Neku nenu unaa Bava, nee hard times or sad times lo nannu marchipoku. 🫂❤️

So, I wish you get a wonderful life ahead. Always be happy, nenu nee pakkana unna lekapoyina. 💙

And hope nenu nee prime era lo unna Jessiluu ni chustha ani! ✨🥹

But HAPPY BIRTHDAY BAVAAAAA!!! 🎂🎉🥳🎈

Be happy, stay safe and always be happy. Nuvvu badhapadadam nenu asalu chudalenu. Nenu ninnu eppudu aa smile thone chudali. Abhaa, nee smile untadhi chudu… CRAZYYYY! 😭❤️

Alaane navvuthu undhu, Bava. Naa Bangaram kadaaa! 🥹💙🫂

Always cheering for you,
Your juicyyluuu (maradal). ♡

Loveeee youuuuu sooooo muchhhhh Bavaaaaaa! 🥹❤️❤️❤️❤️❤️🫂🫂🫂🫂🫂😘😘😘😘❤️❤️❤️❤️🫂🫂🫂🫂`,

  finalMessage: "Happy Birthday, Jushwin! Keep smiling, keep growing and keep being the wonderful person you are. Your juicyyluuu is always cheering for you. 💙🫂🎂"
};



/* =================================
   SCREEN NAVIGATION
================================= */

const screenNames = [
  "welcome",
  "reveal",
  "memories",
  "letter",
  "music",
  "final"
];

let typingStarted = false;
let typingTimer = null;
let countdownTimer = null;

function showScreen(id) {
  const nextScreen = document.getElementById(id);

  if (!nextScreen) {
    console.error("Screen not found:", id);
    return;
  }

  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  nextScreen.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  const progress = document.querySelector("#progress span");
  const index = screenNames.indexOf(id);

  if (progress && index !== -1) {
    progress.style.width =
      ((index + 1) / screenNames.length * 100) + "%";
  }

  if (id === "letter") {
    typeLetter();
  }

  if (id === "final") {
    startBirthdayCountdown();
  } else {
    clearTimeout(countdownTimer);
  }
}


/* =================================
   ENVELOPE
================================= */

const envelope = document.getElementById("openEnvelope");

if (envelope) {
  envelope.addEventListener("click", function() {
    this.classList.add("open");

    setTimeout(() => {
      showScreen("reveal");
    }, 800);
  });
}


/* =================================
   BEGIN BUTTON
================================= */

const beginButton = document.getElementById("begin");

if (beginButton) {
  beginButton.addEventListener("click", () => {
    showScreen("reveal");
  });
}


/* =================================
   UPDATE BIRTHDAY NAME
================================= */

const hisNameElement = document.getElementById("hisName");

if (hisNameElement) {
  hisNameElement.textContent = CONFIG.hisName;
}


/* =================================
   NEXT BUTTON NAVIGATION
================================= */

function setupNextButtons() {
  document.querySelectorAll(".next").forEach(button => {

    button.addEventListener("click", function() {
      const destination = this.dataset.next;

      if (destination) {
        showScreen(destination);
      }
    });

  });
}


/* =================================
   ENSURE MUSIC NEXT BUTTON EXISTS
================================= */

const musicScreen = document.getElementById("music");

if (musicScreen) {

  let musicNextButton = musicScreen.querySelector(
    '[data-next="final"]'
  );

  if (!musicNextButton) {

    musicNextButton = document.createElement("button");

    musicNextButton.className = "primary next";
    musicNextButton.dataset.next = "final";

    musicNextButton.innerHTML =
      'One last surprise… <span>↓</span>';

    musicScreen.appendChild(musicNextButton);
  }
}

setupNextButtons();


/* =================================
   RESTART
================================= */

const restartButton = document.getElementById("restart");

if (restartButton) {

  restartButton.addEventListener("click", function() {

    clearInterval(typingTimer);
    clearTimeout(countdownTimer);

    typingStarted = false;

    const typedLetter = document.getElementById("typedLetter");

    if (typedLetter) {
      typedLetter.textContent = "";
    }

    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }

    if (playButton) {
      playButton.textContent = "▶";
    }

    if (seekBar) {
      seekBar.value = 0;
    }

    if (currentTimeDisplay) {
      currentTimeDisplay.textContent = "0:00";
    }

    if (musicStatus) {
      musicStatus.textContent = "A little melody, just for you ♡";
    }

    if (envelope) {
      envelope.classList.remove("open");
    }

    showScreen("welcome");

  });

}


/* =================================
   LETTER TYPING ANIMATION
================================= */

function typeLetter() {

  if (typingStarted) return;

  typingStarted = true;

  const element = document.getElementById("typedLetter");

  if (!element) return;

  let i = 0;

  element.textContent = "";

  clearInterval(typingTimer);

  typingTimer = setInterval(() => {

    element.textContent += CONFIG.letter.charAt(i);

    i++;

    if (i >= CONFIG.letter.length) {
      clearInterval(typingTimer);
    }

  }, 22);

}


/* =================================
   MUSIC PLAYER
================================= */

const audio = document.getElementById("song");
const playButton = document.getElementById("playMusic");
const seekBar = document.getElementById("seekBar");

const currentTimeDisplay =
  document.getElementById("currentTime");

const durationDisplay =
  document.getElementById("duration");

const musicStatus =
  document.getElementById("musicStatus");


function formatTime(seconds) {

  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);

  const remainingSeconds =
    Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}


if (audio && playButton && seekBar) {

  audio.addEventListener("loadedmetadata", () => {

    durationDisplay.textContent =
      formatTime(audio.duration);

  });


  audio.addEventListener("timeupdate", () => {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

      seekBar.value =
        (audio.currentTime / audio.duration) * 100;

    }

    currentTimeDisplay.textContent =
      formatTime(audio.currentTime);

  });


  playButton.addEventListener("click", async () => {

    if (audio.paused) {

      try {

        await audio.play();

        playButton.textContent = "Ⅱ";

        musicStatus.textContent = "Now playing ♫";

      } catch (error) {

        console.error("Audio playback error:", error);

        musicStatus.textContent =
          "Couldn't play the audio. Please check the music file.";

      }

    } else {

      audio.pause();

      playButton.textContent = "▶";

      musicStatus.textContent = "Music paused.";

    }

  });


  seekBar.addEventListener("input", () => {

    if (Number.isFinite(audio.duration) && audio.duration > 0) {

      audio.currentTime =
        (Number(seekBar.value) / 100) * audio.duration;

    }

  });


  audio.addEventListener("ended", () => {

    playButton.textContent = "▶";

    seekBar.value = 0;

    currentTimeDisplay.textContent = "0:00";

    musicStatus.textContent =
      "Music finished. Replay whenever you like.";

  });


  audio.addEventListener("error", () => {

    musicStatus.textContent =
      "Audio file could not be loaded. Check its location.";

    console.error("Check the music file path.");

  });

}


/* =================================
   SAVE BIRTHDAY CARD
================================= */

function escapeXml(value) {

  return String(value).replace(/[<>&'"]/g, character => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '"': "&quot;"
  }[character]));

}


const saveButton = document.getElementById("saveCard");

if (saveButton) {

  saveButton.addEventListener("click", function() {

    const name = escapeXml(CONFIG.hisName);

    const message = escapeXml(CONFIG.finalMessage);

    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="1200" height="1500">

      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="100%" stop-color="#c9e1f8"/>
        </linearGradient>
      </defs>

      <rect width="1200" height="1500" fill="url(#bg)"/>

      <text x="600" y="350"
            text-anchor="middle"
            font-family="Georgia"
            font-size="65"
            fill="#315d89">
        Happy Birthday
      </text>

      <text x="600" y="500"
            text-anchor="middle"
            font-family="Georgia"
            font-size="85"
            fill="#172638">
        ${name}
      </text>

      <foreignObject x="150" y="620" width="900" height="350">
        <div xmlns="http://www.w3.org/1999/xhtml"
             style="font-family:Arial,sans-serif;
                    font-size:30px;
                    line-height:1.7;
                    color:#26394d;
                    text-align:center;">
          ${message}
        </div>
      </foreignObject>

      <text x="600" y="1200"
            text-anchor="middle"
            font-family="Georgia"
            font-size="45"
            fill="#477eae">
        Made with love ♡
      </text>

    </svg>`;

    const blob = new Blob(
      [svg],
      { type: "image/svg+xml;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);

    const image = new Image();

    image.onload = () => {

      const canvas = document.createElement("canvas");

      canvas.width = 1200;
      canvas.height = 1500;

      const context = canvas.getContext("2d");

      context.drawImage(image, 0, 0);

      URL.revokeObjectURL(url);

      canvas.toBlob(blobFile => {

        if (!blobFile) {
          alert("Could not create the birthday card.");
          return;
        }

        const downloadUrl =
          URL.createObjectURL(blobFile);

        const link = document.createElement("a");

        link.href = downloadUrl;
        link.download = "birthday-card.png";

        link.click();

        setTimeout(() => {
          URL.revokeObjectURL(downloadUrl);
        }, 1000);

      }, "image/png");

    };

    image.onerror = () => {

      URL.revokeObjectURL(url);

      alert("Could not create the birthday card.");

    };

    image.src = url;

  });

}


/* =================================
   FLOATING HEARTS AND PETALS
================================= */

const petalLayer = document.getElementById("petalLayer");

if (petalLayer) {

  const petalSymbols = ["♥", "♡", "❤", "♥", "♡"];

  for (let i = 0; i < 24; i++) {

    const petal = document.createElement("span");

    petal.className = "petal";

    petal.textContent =
      petalSymbols[i % petalSymbols.length];

    petal.style.left =
      Math.random() * 100 + "%";

    petal.style.fontSize =
      (12 + Math.random() * 15) + "px";

    petal.style.animationDuration =
      (7 + Math.random() * 9) + "s";

    petal.style.animationDelay =
      (-Math.random() * 15) + "s";

    petalLayer.appendChild(petal);

  }

}


/* =================================
   CAKE COUNTDOWN AND BLOW CANDLE
================================= */

function startBirthdayCountdown() {

  clearTimeout(countdownTimer);

  const number =
    document.getElementById("countdownNumber");

  const flame =
    document.getElementById("candleFlame");

  const smoke =
    document.getElementById("candleSmoke");

  const cakeStage =
    document.querySelector(".cake-stage");

  const wish =
    document.getElementById("wishText");


  if (!number || !flame || !smoke || !cakeStage || !wish) {
    return;
  }


  number.classList.remove("finished");

  cakeStage.classList.remove("blown");

  number.style.display = "block";

  smoke.style.display = "none";

  flame.style.display = "block";


  wish.textContent =
    "Get ready to make a wish, Bava! 💙";


  const countdown = [
    "3",
    "2",
    "1",
    "MAKE A WISH!"
  ];

  let index = 0;


  function nextCount() {

    // Stop if the user has already left the cake screen.
    if (!document.getElementById("final").classList.contains("active")) {
      return;
    }

    if (index < countdown.length) {

      number.textContent = countdown[index];

      index++;

      countdownTimer = setTimeout(nextCount, 1000);

    } else {

      number.textContent = "💙";

      number.classList.add("finished");

      wish.textContent =
        "Whoooosh! Happy Birthday, Jessiluuuuu (My Bava)! 🎉";

      flame.style.display = "none";

      cakeStage.classList.add("blown");

      smoke.style.display = "block";


      countdownTimer = setTimeout(() => {

        number.style.display = "none";

        wish.textContent =
          "May all your wishes come true, Bava! 🌸";

      }, 2500);

    }

  }

  nextCount();

}
