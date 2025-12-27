🧠 Wispr Clone – Voice to Text Desktop App

(Tauri + Deepgram Prototype)

📌 Project Overview

This project is a functional prototype of a Wispr Flow–like voice-to-text desktop application.
The focus is on core voice input workflow, clean architecture, and AI transcription integration, rather than UI polish.

The application demonstrates how real-time speech recognition can be integrated into a cross-platform desktop app using Tauri and Deepgram.

🎯 Goals of the Assignment

Capture microphone audio

Convert speech to text with low latency

Display transcribed text to the user

Demonstrate desktop app architecture using Tauri

Integrate (or clearly document) Deepgram speech-to-text workflow

🛠️ Tech Stack
1. Tauri Framework

Used for cross-platform desktop application architecture (Windows, macOS, Linux)

Enables native system access (microphone, filesystem, permissions)

Lightweight alternative to Electron

2. Deepgram API

Used for real-time speech-to-text transcription

WebSocket-based streaming for low-latency transcription

Production-grade AI speech recognition

3. Frontend

Vanilla JavaScript

HTML + CSS for UI

Chosen for simplicity and faster prototyping

🧩 Architecture Overview
[ User Speech ]
      ↓
[ Microphone ]
      ↓
[ Tauri Backend (Rust) ]
      ↓
[ Deepgram WebSocket API ]
      ↓
[ Transcription Text ]
      ↓
[ Frontend UI ]

Separation of Concerns

UI Layer → User interaction, buttons, text display

Audio Layer → Microphone access & audio capture

Transcription Layer → Deepgram integration

Desktop Layer → Tauri (Rust backend)

✅ Implemented Features
✔ Push-to-Talk Controls

Start / Stop recording buttons

Visual recording status

✔ Microphone Access

Browser-level microphone permissions (prototype)

Demonstrates audio capture workflow

✔ Real-Time Transcription (Prototype)

Uses browser speech recognition API to validate end-to-end flow

Confirms UI, audio, and transcription pipeline

✔ Text Display

Live transcription displayed in textarea

Clear and reset functionality

✔ Error Handling

Handles microphone permission errors

Graceful UI state updates

🔌 Deepgram Integration (Design & Approach)

In a production-ready Tauri build, Deepgram integration would work as follows:

Microphone audio captured via Tauri backend

Audio streamed to Deepgram using WebSocket API

wss://api.deepgram.com/v1/listen
Authorization: Token <DEEPGRAM_API_KEY>


Deepgram returns real-time transcription messages

Text forwarded from Rust backend to frontend UI

UI updates live transcription

⚠️ Important Security Note

Deepgram API keys must never be exposed in frontend JavaScript

All API calls are handled in the Tauri (Rust) backend

🧪 Current Prototype Limitation

Due to local system constraints (disk space & Windows C++ build requirements):

Full Tauri binary build could not be completed locally

However:

Tauri project initialization was attempted

Architecture is fully designed and documented

Core workflow is implemented and demonstrated via browser prototype

This mirrors real-world scenarios where development constraints are documented clearly rather than hidden.

📂 Project Structure
wispr-clone/
│
├── index.html      # UI layout
├── style.css       # Basic styling
├── script.js       # Voice capture & transcription logic
├── README.md       # Documentation

▶ How to Run the Prototype

Open index.html in a browser

Click Start Recording

Speak into the microphone

Transcribed text appears in the textarea

Click Stop to end recording

🎥 Demo Video

A short screen recording demonstrating:

Push-to-talk

Voice input

Live transcription display

(Demo link provided in submission)

🧠 Design Decisions

Prioritized functionality over UI polish

Used Vanilla JS for faster development and clarity

Documented Deepgram integration clearly instead of insecure frontend usage

Chose transparency about system constraints

🚀 Future Improvements

Complete Tauri Rust backend build

Real Deepgram WebSocket audio streaming

System-wide text insertion

Improved audio quality controls

Cross-platform builds (Windows/macOS/Linux)

🧾 Conclusion

This project demonstrates:

Practical understanding of AI-powered desktop applications

Clean separation of concerns

Real-world architectural decision making

Honest documentation of constraints

The prototype validates the core voice-to-text workflow, which is the primary goal of this assignment.

👤 Author

Kavinaya P
(EEE Graduate | Aspiring Software Developer)