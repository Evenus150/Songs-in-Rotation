const root = document.documentElement;

let cardindex = 1
const prev = document.getElementById("prev")
const next = document.getElementById("next")
const cards = document.querySelector(".cards")

function newCard() {
    cards.style.transform = `translateX(-${cardindex * 300}px)`;
    if (cardindex == 0) {
        root.style.setProperty('--r','117');
        root.style.setProperty('--g','188');
        root.style.setProperty('--b','230');
    }
    else if (cardindex == 1) {
        root.style.setProperty('--r','117');
        root.style.setProperty('--g','230');
        root.style.setProperty('--b','134');
    }
    else if (cardindex == 2) {
        root.style.setProperty('--r','230');
        root.style.setProperty('--g','156');
        root.style.setProperty('--b','117');
    }
    else if (cardindex == 3) {
        root.style.setProperty('--r','230');
        root.style.setProperty('--g','216');
        root.style.setProperty('--b','117');
    }
    else if (cardindex == 4) {
        root.style.setProperty('--r','117');
        root.style.setProperty('--g','117');
        root.style.setProperty('--b','117');
    }
    else if (cardindex == 5) {
        root.style.setProperty('--r','117');
        root.style.setProperty('--g','188');
        root.style.setProperty('--b','230');
    }
    else if (cardindex == 6) {
        root.style.setProperty('--r','117');
        root.style.setProperty('--g','230');
        root.style.setProperty('--b','134');
    }
}
newCard();

prev.addEventListener("click", () => {
  if (cardindex == 1) {
    cardindex = 0

  }
    else if (cardindex == 2) {
        cardindex = 1
        
    }
    else if (cardindex == 3) {
        cardindex = 2
  }
    else if (cardindex == 4) {
        cardindex = 3
  }
    else if (cardindex == 5) {
        cardindex = 4
  }
  newCard()

});

next.addEventListener("click", () => {
  if (cardindex == 5) {
    cardindex = 6
  }
    else if (cardindex == 1) {
        cardindex = 2
  }
    else if (cardindex == 2) {
        cardindex = 3
  }
    else if (cardindex == 3) {
        cardindex = 4
    
    }
    else if (cardindex == 4) {
        cardindex = 5
        
  }
  newCard()
});

cards.addEventListener("transitionend", (event) => {
  if (event.propertyName !== "transform" || cardindex !== 0) return;

  cards.style.transition = "none"; // turn off transition
  cardindex = 5;
  newCard();                      // go to real card with no transition
  cards.offsetHeight;            // idk what this does tbh
  cards.style.transition = "";  // reapply transition
});

cards.addEventListener("transitionend", (event) => {
  if (event.propertyName !== "transform" || cardindex !== 6) return;

  cards.style.transition = "none"; // turn off transition
  cardindex = 1;
  newCard();                      // go to real card with no transition
  cards.offsetHeight;            // idk what this does tbh
  cards.style.transition = "";  // reapply transition
});


