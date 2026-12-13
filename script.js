"use strict";

const tontonGifs = [
  "https://media.tenor.com/ku208y5uFMUAAAAM/munch-face.gif",
  "https://media.tenor.com/pZk_U5JWzUAAAAi/tonton-friend-tonton.gif",
  "https://media.tenor.com/Jkha_Yjf0cAAAAi/sad-depression-.gif",
  "https://media.tenor.com/U0OPHZokzkUAAAAi/what-seriously.gif",
  "https://media.tenor.com/WKXMmSK3JJJsAAAAj/chubby-tonton.gif",
  "https://media.tenor.com/ZHWV13jliTAAAAi/chubby-tonton.gif",
];

const title = document.querySelector(".title");
const btnCContainer = document.querySelector(".buttons");
const yesBtn = document.querySelector(".btn-yes");
const noBtn = document.querySelector(".btn-no");
const img = document.querySelector(".img");

const MAX_IMAGES = 5;
let noCount = 0;
let noButtonSize = 1;

yesBtn.addEventListener("click", () => {
  title.innerHTML = "Yay I Love You !!";
  btnCContainer.classList.add("hidden");
  changeImage("yes");
});

noBtn.addEventListener("click", () => {
  noCount++;
  const imageIndex = Math.min(noCount - 1, MAX_IMAGES - 1);
  updateNoButtonText();
  growYesButton();
  shrinkNoButton();
  changeImage(imageIndex);
});

function growYesButton() {
  const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
  yesBtn.style.fontSize = `${currentSize * 1.15}px`;
}

function shrinkNoButton() {
  noButtonSize = Math.max(noButtonSize - 0.05, 0.5);
  noBtn.style.transform = `scale(${noButtonSize})`;
}

function generateMessage(count) {
  const messages = [
    "no!!!!",
    "Are you sure?",
    "Pookie Please",
    "Don't do this to me pls",
    "You're breaking my heart",
    "i'm gonna cry ToT"
  ];
  return messages[Math.min(count, messages.length - 1)];
}

function changeImage(image) {
  img.src =
    image === "yes"
      ? "https://media.tenor.com/_QwpusGKvEQAAAAm/love-you.webp"
      : tontonGifs[image];
}

function updateNoButtonText() {
  noBtn.innerHTML = generateMessage(noCount);
}
