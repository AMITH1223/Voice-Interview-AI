let recognition;
let transcriptBuffer = [];
let lastSpeechTime = Date.now();

const transcriptDiv = document.getElementById("transcript");
const summaryDiv = document.getElementById("summary");

document.getElementById("start").onclick = startSpeech;
document.getElementById("stop").onclick = stopSpeech;

function startSpeech() {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  if (!SpeechRecognition) {
    alert("Speech Recognition not supported. Use Chrome.");
    return;
  }

  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = "en-US";

  recognition.onstart = () => {
    console.log("🎤 Speech recognition started");
  };

  recognition.onresult = (event) => {
    let interim = "";
    let finalText = "";

    for (let i = event.resultIndex; i < event.results.length; i++) {
      if (event.results[i].isFinal) {
        finalText += event.results[i][0].transcript;
      } else {
        interim += event.results[i][0].transcript;
      }
    }

    if (finalText) {
      transcriptBuffer.push(finalText);
      lastSpeechTime = Date.now();
    }

    transcriptDiv.innerText =
      transcriptBuffer.join(" ") + " " + interim;

    // SIMPLE live summary (last 2 sentences)
    summaryDiv.innerText =
      transcriptBuffer.slice(-2).join(". ");
  };

  recognition.onerror = (e) => {
    console.error("Speech error:", e);
  };

  recognition.start();
}

function stopSpeech() {
  if (recognition) {
    recognition.stop();
    console.log("🛑 Speech recognition stopped");
  }
}
