
const io = require("socket.io-client");
const record = require("node-record-lpcm16");
const Speaker = require("speaker");
const axios = require("axios");
require("dotenv").config();

const socket = io(process.env.BACKEND_URL);

// 🎤 Capture mic and send to backend
record.start({ sampleRate: 16000, threshold: 0.5 })
  .on("data", data => {
    socket.emit("audio-data", data);
  });

// 🔊 Play Arin’s voice back
socket.on("voice-response", async (buffer) => {
  const speaker = new Speaker({ channels: 1, bitDepth: 16, sampleRate: 22050 });
  speaker.write(Buffer.from(buffer, "base64"));
});
