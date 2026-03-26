const images = [
  "https://picsum.photos/200?random=1",
  "https://picsum.photos/200?random=2",
  "https://picsum.photos/200?random=3",
  "https://picsum.photos/200?random=4",
  "https://picsum.photos/200?random=5"
];

window.onload = function () {
  changeImage();
};

function changeImage() {
  const randomIndex = Math.floor(Math.random() * images.length);
  document.getElementById("randomImage").src = images[randomIndex];
}

function spin() {
  let count = 0;

  let interval = setInterval(() => {
    document.getElementById("result").innerText =
      Math.floor(Math.random() * 100);
    count++;

    if (count > 20) {
      clearInterval(interval);

      let final = Math.floor(Math.random() * 100);
      document.getElementById("result").innerText = final;

      changeImage();

      if (final > 90) {
        alert("🎉 Jackpot!");
      }
    }
  }, 100);
}