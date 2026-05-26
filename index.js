let hScore = 0;
let aScore = 0;
let homeScore = document.getElementById("homeScore-el");
let awayScore = document.getElementById("awayScore-el");
let message = document.getElementById("message-el");

function leader() {
  
  if (hScore > aScore) {
    message.innerText =
      "Home team is leading by " + (hScore - aScore) + " points.";
  }
  else if (aScore > hScore) {
    message.innerText =
      "Away team is leading by " + (aScore - hScore) + " points.";
  }
  
  else if (hScore === aScore) {
   message.innerText = "Same Points Each"
  }
  
}

function home1Point() {
  hScore = hScore + 1;
  homeScore.textContent = hScore;
  leader()
}

function home2Point() {
  hScore = hScore + 2;
  homeScore.textContent = hScore;
  leader()
}

function home3Point() {
  hScore = hScore + 3;
  homeScore.textContent = hScore;
  leader()
}

function away1Point() {
  aScore = aScore + 1;
  awayScore.textContent = aScore;
  leader()
}

function away2Point() {
  aScore = aScore + 2;
  awayScore.textContent = aScore;
  leader()
}

function away3Point() {
  aScore = aScore + 3;
  awayScore.textContent = aScore;
  leader()
}




