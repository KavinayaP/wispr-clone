/*
Deepgram Integration Plan:

In a production-ready version of this application,
microphone audio will be captured inside the Tauri desktop app
and streamed to Deepgram’s real-time speech-to-text API using WebSockets.

Flow:
1. Capture microphone audio
2. Stream audio to Deepgram
3. Receive real-time transcription
4. Update the UI live

Current implementation uses browser-based speech recognition
to validate the end-to-end workflow quickly.
*/

const startBtn = document.getElementById("start");
const stopBtn = document.getElementById("stop");
const clearBtn = document.getElementById("clear");
const textArea = document.getElementById("text");
const statusText = document.getElementById("status");

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.lang = "en-US";

startBtn.onclick = () => {
  recognition.start();
  statusText.textContent = "Status: Recording...";
  startBtn.disabled = true;
  stopBtn.disabled = false;
};

stopBtn.onclick = () => {
  recognition.stop();
  statusText.textContent = "Status: Stopped";
  startBtn.disabled = false;
  stopBtn.disabled = true;
};

clearBtn.onclick = () => {
  textArea.value = "";
};

recognition.onresult = (event) => {
  let transcript = "";
  for (let i = event.resultIndex; i < event.results.length; i++) {
    transcript += event.results[i][0].transcript;
  }
  textArea.value += transcript + " ";
};

recognition.onerror = () => {
  statusText.textContent = "Status: Error / Mic permission needed";
};
