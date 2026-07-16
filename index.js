let homeScore = document.getElementById('home-score');
let guestScore = document.getElementById('guest-score');

document.getElementById('hm-1').addEventListener('click', () => {
  let score = Number(homeScore.innerText);
  score += 1;
  homeScore.innerText = score;
});
document.getElementById('hm-2').addEventListener('click', () => {
  let score = Number(homeScore.innerText);
  score += 2;
  homeScore.innerText = score;
});
document.getElementById('hm-3').addEventListener('click', () => {
  let score = Number(homeScore.innerText);
  score += 3;
  homeScore.innerText = score;
});
document.getElementById('gst-1').addEventListener('click', () => {
  let score = Number(guestScore.innerText);
  score += 1;
  guestScore.innerText = score;
});
document.getElementById('gst-2').addEventListener('click', () => {
  let score = Number(guestScore.innerText);
  score += 2;
  guestScore.innerText = score;
});
document.getElementById('gst-3').addEventListener('click', () => {
  let score = Number(guestScore.innerText);
  score += 3;
  guestScore.innerText = score;
});
