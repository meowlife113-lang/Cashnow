let p = 0;
let bar = document.getElementById("bar");
let percent = document.getElementById("percent");
let btn = document.getElementById("btn");
let status = document.getElementById("status");
let desc = document.getElementById("desc");

let interval = setInterval(() => {
  p += 2;
  bar.style.width = p + "%";
  percent.innerText = p + "%";

  if (p >= 100) {
    clearInterval(interval);
    status.innerText = "Verified Successfully";
    desc.innerText = "You can now use our bot.";
    btn.style.display = "block";
  }
}, 80);

function finish() {
  if (window.Telegram) {
    Telegram.WebApp.close();
  }
}