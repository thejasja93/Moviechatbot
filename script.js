const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

// 🔑 Replace with your OMDb API key
const API_KEY = "58730c40";

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;
  appendMessage("user", message);
  userInput.value = "";

  fetchMovieReview(message);
}

function appendMessage(sender, text) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);
  msgDiv.innerText = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function fetchMovieReview(movieName) {
  appendMessage("bot", "Searching for movie details... 🎞️");

  try {
    const res = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(movieName)}&apikey=${API_KEY}`);
    const data = await res.json();

    if (data.Response === "True") {
      const reply = `${data.Title} (${data.Year})\n⭐ IMDb: ${data.imdbRating}/10\n🎬 ${data.Genre}\n🧠 ${data.Plot}`;
      appendMessage("bot", reply);
    } else {
      appendMessage("bot", "Sorry, I couldn't find that movie. Try another one!");
    }
  } catch (error) {
    appendMessage("bot", "Something went wrong. Please try again later.");
  }
}
