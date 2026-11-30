
window.onload = function () {
  let arr = [];

  for (let i = 0; i < 6; i++) {
    let image = document.createElement("img");
    image.src = "images/" + i + ".jpg";
    arr.push(image);
  }

  let final = new Date(2027, 0, 1, 0, 0, 0);

  function getRandomImage() {
    let index = Math.floor(Math.random() * 6);
    return arr[index].src;
  }

  setInterval(function () {
    let currentDate = new Date();
    let countDown = final - currentDate;

    if (countDown <= 0) {
      document.querySelector(".days").innerHTML = 0;
      document.querySelector(".hours").innerHTML = 0;
      document.querySelector(".minutes").innerHTML = 0;
      document.querySelector(".seconds").innerHTML = 0;
      return;
    }

    let days = Math.floor(countDown / (1000 * 60 * 60 * 24));
    let hours = Math.floor((countDown / (1000 * 60 * 60)) % 24);
    let minutes = Math.floor((countDown / (1000 * 60)) % 60);
    let seconds = Math.floor((countDown / 1000) % 60);

    document.querySelector(".days").innerHTML = days;
    document.querySelector(".hours").innerHTML = hours;
    document.querySelector(".minutes").innerHTML = minutes;
    document.querySelector(".seconds").innerHTML = seconds;
  }, 1000);

  setInterval(function () {
    document.querySelector("body").style.backgroundImage =
      "url(" + getRandomImage() + ")";
  }, 6000);
};
