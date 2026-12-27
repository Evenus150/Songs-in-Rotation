let cardindex = 0
const prev = document.getElementById("prev")
const next = document.getElementById("next")
const cards = document.querySelector(".cards")

function newCard() {
    cards.style.transform = `translateX(-${cardindex * 300}px)`;
}
prev.addEventListener("click", () => {
  if (cardindex==0) {
    cardindex = 4
  }
    else if (cardindex==1) {
        cardindex = 0
  }
    else if (cardindex==2) {
        cardindex = 1
  }
    else if (cardindex==3) {
        cardindex = 2
  }
    else if (cardindex==4) {
        cardindex = 3
  }
  newCard()
});

next.addEventListener("click", () => {
  if (cardindex==0) {
    cardindex = 1

  }
    else if (cardindex==1) {
        cardindex = 2
  }
    else if (cardindex==2) {
        cardindex = 3
  }
    else if (cardindex==3) {
        cardindex = 4
  }
    else if (cardindex==4) {
        cardindex = 0
  }
  newCard()
});


