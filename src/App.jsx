import React, { useRef, useState } from "react";
import "./App.css";

const W = 1000;
const H = 1414;
const FILL_TOLERANCE = 18;

const COLORS = [
  "#171717", "#ef4444", "#f97316", "#facc15",
  "#22c55e", "#14b8a6", "#3b82f6", "#8b5cf6",
  "#ec4899", "#a16207", "#ffffff", "#9ca3af",
  "#fb7185", "#84cc16", "#38bdf8", "#c084fc"
];

const SURPRISES = [
  { id: "minion", name: "Amigo amarelo", type: "minion" },
  { id: "minion2", name: "Amigo amarelo divertido", type: "minion2" },
  { id: "lion", name: "Leão cantor", type: "lion" },
  { id: "pig", name: "Porquinho cantor", type: "pig" },
  { id: "koala", name: "Coala cantor", type: "koala" },
  { id: "rabbit", name: "Coelhinho", type: "rabbit" },
  { id: "cat", name: "Gatinho", type: "cat" },
  { id: "unicorn", name: "Unicórnio", type: "unicorn" }
];

const STICKERS = [
  "🐱", "🐶", "🦄", "🦋", "🐰", "🐸",
  "🦁", "🐼", "🐻", "🐵", "🌸", "🌈",
  "⭐", "💖", "🍓", "🍉", "🚀", "🎈",
  "🐨", "🐷", "🍭", "🧁", "☀️", "🌺"
];

const NUMBERS = [
  { value: "1", spoken: "um" }, { value: "2", spoken: "dois" },
  { value: "3", spoken: "três" }, { value: "4", spoken: "quatro" },
  { value: "5", spoken: "cinco" }, { value: "6", spoken: "seis" },
  { value: "7", spoken: "sete" }, { value: "8", spoken: "oito" },
  { value: "9", spoken: "nove" }, { value: "10", spoken: "dez" }
];

const ALPHABET = [
  { value: "A", spoken: "á" }, { value: "B", spoken: "bê" },
  { value: "C", spoken: "cê" }, { value: "D", spoken: "dê" },
  { value: "E", spoken: "é" }, { value: "F", spoken: "éfe" },
  { value: "G", spoken: "gê" }, { value: "H", spoken: "agá" },
  { value: "I", spoken: "i" }, { value: "J", spoken: "jóta" },
  { value: "K", spoken: "cá" }, { value: "L", spoken: "éle" },
  { value: "M", spoken: "ême" }, { value: "N", spoken: "êne" },
  { value: "O", spoken: "ó" }, { value: "P", spoken: "pê" },
  { value: "Q", spoken: "quê" }, { value: "R", spoken: "érre" },
  { value: "S", spoken: "ésse" }, { value: "T", spoken: "tê" },
  { value: "U", spoken: "u" }, { value: "V", spoken: "vê" },
  { value: "W", spoken: "dáblio" }, { value: "X", spoken: "xis" },
  { value: "Y", spoken: "ípsilon" }, { value: "Z", spoken: "zê" }
];

function ColoringArt({ type }) {
  const part = (id, d) => (
    <path key={id} d={d} fill="#fff" stroke="#252525" strokeWidth="6"
      strokeLinejoin="round" strokeLinecap="round" />
  );
  const ellipse = (id, cx, cy, rx, ry) => (
    <ellipse key={id} cx={cx} cy={cy} rx={rx} ry={ry}
      fill="#fff" stroke="#252525" strokeWidth="6" />
  );
  const circle = (id, cx, cy, r) => (
    <circle key={id} cx={cx} cy={cy} r={r}
      fill="#fff" stroke="#252525" strokeWidth="6" />
  );
  const line = (x1, y1, x2, y2, width = 6) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#252525"
      strokeWidth={width} strokeLinecap="round" pointerEvents="none" />
  );

  let drawing;

  if (type === "minion" || type === "minion2") {
    drawing = <>
      {ellipse("body", 250, 315, 125, 205)}
      {part("leftArm", "M130 300 Q75 315 66 390 Q65 416 92 417 L150 345 Z")}
      {part("rightArm", "M370 300 Q425 315 434 390 Q435 416 408 417 L350 345 Z")}
      {part("overall", "M135 365 Q250 340 365 365 L350 510 Q250 550 150 510 Z")}
      {part("strapL", "M150 350 L190 360 L180 415 L140 405 Z")}
      {part("strapR", "M310 360 L350 350 L360 405 L320 415 Z")}
      {part("pocket", "M205 410 Q250 390 295 410 L290 465 L210 465 Z")}
      {ellipse("shoeL", 185, 535, 48, 19)}
      {ellipse("shoeR", 315, 535, 48, 19)}
      {ellipse("gloveL", 82, 420, 23, 24)}
      {ellipse("gloveR", 418, 420, 23, 24)}
      {ellipse("goggle", 250, 205, 88, 65)}
      {ellipse("eye", 250, 205, 48, 48)}
      {circle("iris", 250, 205, 21)}
      <circle cx="250" cy="205" r="9" fill="#252525" pointerEvents="none" />
      {line(165, 205, 80, 180, 10)}
      {line(335, 205, 420, 180, 10)}
      {part("mouth", "M210 275 Q250 315 290 275 Q280 325 250 325 Q220 315 210 275 Z")}
      {line(190, 540, 175, 590, 10)}
      {line(310, 540, 325, 590, 10)}
      {part("bootL", "M135 585 Q175 570 205 590 L205 620 L125 620 Q115 605 135 585 Z")}
      {part("bootR", "M295 590 Q325 570 365 585 Q385 605 375 620 L295 620 Z")}
      {type === "minion2" && <>
        {part("hat", "M165 120 Q250 35 335 120 L315 145 L185 145 Z")}
        {line(250, 62, 250, 25, 5)}
      </>}
    </>;
  } else if (type === "lion") {
    drawing = <>
      {part("mane", "M250 65 Q300 40 330 90 Q390 75 405 140 Q465 170 430 225 Q470 280 420 315 Q445 380 380 395 Q370 455 310 445 Q270 495 225 450 Q160 475 145 415 Q75 405 90 345 Q35 300 80 250 Q40 185 100 150 Q105 90 165 100 Q195 50 250 65 Z")}
      {ellipse("face", 250, 260, 115, 125)}
      {ellipse("earL", 145, 160, 40, 45)}
      {ellipse("earR", 355, 160, 40, 45)}
      {ellipse("muzzleL", 215, 310, 48, 37)}
      {ellipse("muzzleR", 285, 310, 48, 37)}
      {circle("nose", 250, 282, 20)}
      {ellipse("eyeL", 205, 235, 13, 20)}
      {ellipse("eyeR", 295, 235, 13, 20)}
      <circle cx="205" cy="238" r="6" fill="#252525" />
      <circle cx="295" cy="238" r="6" fill="#252525" />
      {part("mouth", "M225 335 Q250 365 275 335 Q270 395 250 395 Q230 395 225 335 Z")}
      {line(250, 300, 250, 330, 5)}
      {part("body", "M150 440 Q250 400 350 440 L385 590 L115 590 Z")}
      {part("mic", "M355 385 Q390 370 405 400 L390 430 L365 418 Z")}
      {line(385, 420, 395, 535, 8)}
    </>;
  } else if (type === "pig") {
    drawing = <>
      {part("earL", "M145 160 Q75 50 110 80 Q175 90 185 180 Z")}
      {part("earR", "M315 160 Q385 50 350 80 Q285 90 275 180 Z")}
      {ellipse("head", 250, 270, 145, 145)}
      {ellipse("snout", 250, 315, 75, 53)}
      {ellipse("nostrilL", 225, 315, 9, 15)}
      {ellipse("nostrilR", 275, 315, 9, 15)}
      {ellipse("eyeL", 195, 235, 13, 19)}
      {ellipse("eyeR", 305, 235, 13, 19)}
      <circle cx="195" cy="240" r="6" fill="#252525" />
      <circle cx="305" cy="240" r="6" fill="#252525" />
      {part("mouth", "M220 365 Q250 400 280 365 Q275 420 250 420 Q225 420 220 365 Z")}
      {part("body", "M145 410 Q250 380 355 410 L390 590 L110 590 Z")}
      {part("shirt", "M155 450 Q250 425 345 450 L325 565 L175 565 Z")}
      {line(170, 585, 160, 620, 9)}
      {line(330, 585, 340, 620, 9)}
    </>;
  } else if (type === "koala") {
    drawing = <>
      {ellipse("earL", 115, 190, 72, 85)}
      {ellipse("earR", 385, 190, 72, 85)}
      {ellipse("earInsideL", 115, 190, 42, 55)}
      {ellipse("earInsideR", 385, 190, 42, 55)}
      {ellipse("head", 250, 270, 145, 135)}
      {ellipse("body", 250, 490, 110, 125)}
      {ellipse("belly", 250, 500, 65, 80)}
      {ellipse("eyeL", 195, 245, 12, 18)}
      {ellipse("eyeR", 305, 245, 12, 18)}
      {ellipse("nose", 250, 285, 32, 45)}
      {part("mouth", "M230 340 Q250 365 270 340")}
      {part("armL", "M155 430 Q80 450 120 535 L170 515 Z")}
      {part("armR", "M345 430 Q420 450 380 535 L330 515 Z")}
      {line(190, 600, 180, 635, 9)}
      {line(310, 600, 320, 635, 9)}
    </>;
  } else if (type === "rabbit") {
    drawing = <>
      {ellipse("earL", 180, 115, 42, 105)}
      {ellipse("earR", 320, 115, 42, 105)}
      {ellipse("earInsideL", 180, 115, 20, 75)}
      {ellipse("earInsideR", 320, 115, 20, 75)}
      {ellipse("head", 250, 320, 125, 120)}
      {ellipse("body", 250, 515, 100, 110)}
      {ellipse("armL", 150, 470, 35, 65)}
      {ellipse("armR", 350, 470, 35, 65)}
      {ellipse("eyeL", 210, 300, 12, 17)}
      {ellipse("eyeR", 290, 300, 12, 17)}
      {circle("nose", 250, 340, 13)}
      {part("mouth", "M230 360 Q250 380 270 360")}
      {ellipse("cheekL", 190, 355, 24, 15)}
      {ellipse("cheekR", 310, 355, 24, 15)}
      {circle("tail", 350, 570, 28)}
      {line(210, 610, 190, 640, 9)}
      {line(290, 610, 310, 640, 9)}
    </>;
  } else if (type === "unicorn") {
    drawing = <>
      {part("horn", "M250 25 L215 150 L285 150 Z")}
      {part("hair", "M150 155 Q95 80 125 70 Q170 60 185 145 Q250 65 300 140 Q370 70 380 135 L350 205 L150 205 Z")}
      {ellipse("head", 250, 310, 125, 135)}
      {part("earL", "M155 225 L120 145 L205 195 Z")}
      {part("earR", "M345 225 L380 145 L295 195 Z")}
      {ellipse("eyeL", 210, 295, 12, 20)}
      {ellipse("eyeR", 290, 295, 12, 20)}
      {part("muzzle", "M205 345 Q250 390 295 345 Q285 410 250 410 Q215 410 205 345 Z")}
      {circle("nose", 250, 360, 11)}
      {part("body", "M150 430 Q250 395 350 430 L385 610 L115 610 Z")}
      {line(190, 600, 180, 640, 9)}
      {line(310, 600, 320, 640, 9)}
    </>;
  } else {
    drawing = <>
      {part("earL", "M135 225 L95 95 L220 175 Z")}
      {part("earR", "M365 225 L405 95 L280 175 Z")}
      {ellipse("head", 250, 295, 140, 125)}
      {ellipse("body", 250, 510, 100, 115)}
      {ellipse("eyeL", 205, 280, 12, 19)}
      {ellipse("eyeR", 295, 280, 12, 19)}
      {part("nose", "M235 325 L265 325 L250 345 Z")}
      {part("mouth", "M225 350 Q250 375 275 350")}
      {ellipse("cheekL", 185, 340, 27, 16)}
      {ellipse("cheekR", 315, 340, 27, 16)}
      {line(160, 335, 85, 320, 5)}
      {line(160, 355, 85, 365, 5)}
      {line(340, 335, 415, 320, 5)}
      {line(340, 355, 415, 365, 5)}
      {part("tail", "M340 530 Q445 500 420 410 Q480 455 450 535 Q420 600 355 570 Z")}
      {line(190, 600, 180, 640, 9)}
      {line(310, 600, 320, 640, 9)}
    </>;
  }

  return (
    <svg className="coloring-art" viewBox="0 0 500 650" xmlns="http://www.w3.org/2000/svg" aria-label="Desenho para colorir">
      {drawing}
    </svg>
  );
}

function EraserIcon() {
  return (
    <svg viewBox="0 0 64 64" className="tool-svg" aria-hidden="true">
      <g transform="rotate(-35 32 32)">
        <rect x="8" y="17" width="48" height="30" rx="7" fill="#f59ac4" stroke="#783e65" strokeWidth="3" />
        <path d="M32 17 V47" stroke="#fff0f7" strokeWidth="4" />
        <path d="M8 32 H32" stroke="#d86e9c" strokeWidth="2" />
      </g>
    </svg>
  );
}

function BucketIcon() {
  return (
    <svg viewBox="0 0 90 90" className="tool-svg bucket-menu-icon" aria-hidden="true">
      <defs>
        <linearGradient id="paintBucketMenu" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c4f3ff" />
          <stop offset="45%" stopColor="#39a9ec" />
          <stop offset="100%" stopColor="#1765ad" />
        </linearGradient>
      </defs>
      <path d="M35 35 C20 -2 78 -7 75 25" fill="none" stroke="#40556d" strokeWidth="5" strokeLinecap="round" />
      <path d="M28 25 L68 12 L83 52 Q83 69 62 78 Q40 80 34 62 Z" fill="url(#paintBucketMenu)" stroke="#244b70" strokeWidth="4" strokeLinejoin="round" />
      <path d="M26 25 Q46 8 70 13" fill="none" stroke="#244b70" strokeWidth="6" strokeLinecap="round" />
      <path d="M42 34 Q46 26 55 25" fill="none" stroke="#e2f8ff" strokeWidth="5" strokeLinecap="round" />
      <path d="M37 52 Q54 61 75 45" fill="none" stroke="#a6eaff" strokeWidth="4" opacity=".8" />
      <path d="M29 29 Q19 45 12 58" fill="none" stroke="#35a9ed" strokeWidth="7" strokeLinecap="round" />
      <path d="M11 63 Q19 70 11 79 Q3 70 11 63Z" fill="#26a6ec" />
      <path d="M24 55 Q30 60 24 67 Q18 60 24 55Z" fill="#60d3ff" />
      <path d="M77 5 L80 11 L86 14 L80 17 L77 23 L74 17 L68 14 L74 11Z" fill="#ffd75e" />
      <circle cx="19" cy="17" r="3" fill="#ffcf58" />
    </svg>
  );
}

function BucketCursor() {
  return (
    <svg viewBox="0 0 100 100" className="bucket-cursor-svg" aria-hidden="true">
      <defs>
        <linearGradient id="cursorBucketBlue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c8f1ff" />
          <stop offset="48%" stopColor="#4dbcf4" />
          <stop offset="100%" stopColor="#176aa7" />
        </linearGradient>
      </defs>
      <g transform="rotate(42 57 35)">
        <path d="M30 16 L77 16 L70 58 Q53 67 37 58 Z" fill="url(#cursorBucketBlue)" stroke="#24516f" strokeWidth="4" />
        <path d="M30 16 Q54 5 77 16" fill="none" stroke="#24516f" strokeWidth="5" strokeLinecap="round" />
        <path d="M36 16 Q54 -8 72 16" fill="none" stroke="#24516f" strokeWidth="4" />
        <path d="M38 32 Q53 38 69 32" stroke="#d8f5ff" strokeWidth="4" fill="none" />
      </g>
      <path d="M37 60 Q29 68 21 78" fill="none" stroke="#27a9ed" strokeWidth="5" strokeLinecap="round" />
      <path d="M18 78 Q24 84 17 91 Q10 85 18 78Z" fill="#168fe0" />
      <circle cx="30" cy="72" r="4" fill="#27a9ed" />
      <circle cx="7" cy="94" r="4.5" fill="#e54848" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function CursorArt({ tool, sticker, stamp }) {
  if (tool === "bucket") return <BucketCursor />;
  if (tool === "eraser") return <EraserIcon />;
  if (tool === "pencil") return <span className="cursor-emoji">✏️</span>;
  if (tool === "sticker") return <span className="cursor-emoji">{sticker}</span>;
  if (tool === "stamp") return <span className="cursor-stamp">{stamp?.value || "A"}</span>;
  return <span className="cursor-emoji">🖌️</span>;
}

export default function App() {
  const paperRef = useRef(null);
  const drawCanvasRef = useRef(null);
  const eraseCanvasRef = useRef(null);
  const fillCanvasRef = useRef(null);
  const audioRef = useRef(null);
  const strokeSoundRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const fillingRef = useRef(false);

  const [tool, setTool] = useState("brush");
  const [color, setColor] = useState("#171717");
  const [brushSize, setBrushSize] = useState(8);
  const [stickerSize, setStickerSize] = useState(56);
  const [sticker, setSticker] = useState("🐱");
  const [stampSize, setStampSize] = useState(78);
  const [stamp, setStamp] = useState(null);
  const [panel, setPanel] = useState("");
  const [picture, setPicture] = useState(null);
  const [pictureKey, setPictureKey] = useState(0);
  const [placedStickers, setPlacedStickers] = useState([]);
  const [placedStamps, setPlacedStamps] = useState([]);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  function getAudio() {
    if (typeof window === "undefined") return null;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    if (!audioRef.current) audioRef.current = new AudioContextClass();
    const ctx = audioRef.current;
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(ctx, frequency, startDelay, duration, volume = 0.28, wave = "sine") {
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    const start = ctx.currentTime + startDelay;
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, start);
    gainNode.gain.setValueAtTime(0.0001, start);
    gainNode.gain.exponentialRampToValueAtTime(volume, start + 0.025);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }

  function playSound(type = "click") {
    const ctx = getAudio();
    if (!ctx) return;
    if (type === "surprise") {
      [523, 659, 784, 988, 1175].forEach((note, index) => tone(ctx, note, index * 0.12, 0.3, 0.34));
      tone(ctx, 1568, 0.62, 0.48, 0.2, "triangle");
      return;
    }
    if (type === "bucket") {
      tone(ctx, 660, 0, 0.16, 0.26);
      tone(ctx, 880, 0.08, 0.2, 0.3);
      tone(ctx, 1175, 0.17, 0.28, 0.24, "triangle");
      return;
    }
    if (type === "save") {
      tone(ctx, 784, 0, 0.16, 0.28);
      tone(ctx, 988, 0.12, 0.25, 0.28);
      return;
    }
    tone(ctx, 620, 0, 0.09, 0.17, "triangle");
  }

  function speak(text) {
    if (!("speechSynthesis" in window) || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "pt-BR";
    utterance.rate = 0.82;
    utterance.pitch = 1.06;
    utterance.volume = 1;
    const voices = window.speechSynthesis.getVoices();
    const brazilianVoice = voices.find(voice => voice.lang?.toLowerCase() === "pt-br");
    if (brazilianVoice) utterance.voice = brazilianVoice;
    window.speechSynthesis.speak(utterance);
  }

  function startStrokeSound(activeTool) {
    const ctx = getAudio();
    if (!ctx || strokeSoundRef.current) return;
    const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.7;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gainNode = ctx.createGain();
    source.buffer = buffer;
    source.loop = true;
    filter.type = "lowpass";
    filter.frequency.value = activeTool === "pencil" ? 950 : 580;
    gainNode.gain.setValueAtTime(0.0001, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(activeTool === "pencil" ? 0.025 : 0.035, ctx.currentTime + 0.12);
    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    source.start();
    strokeSoundRef.current = { source, gainNode };
  }

  function stopStrokeSound() {
    const active = strokeSoundRef.current;
    if (!active) return;
    try {
      const ctx = audioRef.current;
      active.gainNode.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.045);
      active.source.stop(ctx.currentTime + 0.18);
    } catch {
      // O som pode já ter sido encerrado.
    }
    strokeSoundRef.current = null;
  }

  function closePanel() {
    setPanel("");
  }

  function openDrawingMenu() {
    setTool("brush");
    setStamp(null);
    setPanel("draw");
    playSound("click");
  }

  function selectTool(nextTool) {
    setTool(nextTool);
    setStamp(null);
    closePanel();
    playSound("click");
  }

  function selectColor(nextColor) {
    setColor(nextColor);
    closePanel();
    playSound("click");
  }

  function openPanel(name) {
    setPanel(current => current === name ? "" : name);
    playSound("click");
  }

  function selectStamp(kind, item) {
    setStamp({ kind, value: item.value });
    setTool("stamp");
    closePanel();
    speak(item.spoken);
    playSound("click");
  }

  function paperPosition(event) {
    const rect = paperRef.current.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
      pixelX: ((event.clientX - rect.left) / rect.width) * W,
      pixelY: ((event.clientY - rect.top) / rect.height) * H
    };
  }

  function placeSticker(event) {
    const point = paperPosition(event);
    setPlacedStickers(previous => [...previous, {
      id: `${Date.now()}-${Math.random()}`,
      x: point.x, y: point.y, emoji: sticker, size: stickerSize
    }]);
    playSound("click");
  }

  function placeStamp(event) {
    if (!stamp) return;
    const point = paperPosition(event);
    setPlacedStamps(previous => [...previous, {
      id: `${Date.now()}-${Math.random()}`,
      x: point.x, y: point.y, value: stamp.value,
      kind: stamp.kind, size: stampSize, color
    }]);
    playSound("click");
  }

  function drawSegment(from, to, activeTool) {
    const drawCanvas = drawCanvasRef.current;
    const eraseCanvas = eraseCanvasRef.current;
    const fillCanvas = fillCanvasRef.current;
    if (!drawCanvas || !eraseCanvas || !fillCanvas) return;

    const lineWidth = activeTool === "pencil" ? brushSize * 0.55 : activeTool === "eraser" ? brushSize * 3 : brushSize;

    if (activeTool === "eraser") {
      [drawCanvas, fillCanvas].forEach(canvas => {
        const ctx = canvas.getContext("2d");
        ctx.save();
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = lineWidth * 2.8;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.stroke();
        ctx.restore();
      });

      const eraseCtx = eraseCanvas.getContext("2d");
      eraseCtx.save();
      eraseCtx.globalCompositeOperation = "source-over";
      eraseCtx.strokeStyle = "#ffffff";
      eraseCtx.lineWidth = lineWidth * 2.8;
      eraseCtx.lineCap = "round";
      eraseCtx.lineJoin = "round";
      eraseCtx.beginPath();
      eraseCtx.moveTo(from.x, from.y);
      eraseCtx.lineTo(to.x, to.y);
      eraseCtx.stroke();
      eraseCtx.restore();
      return;
    }

    const ctx = drawCanvas.getContext("2d");
    ctx.save();
    ctx.globalCompositeOperation = "source-over";
    ctx.strokeStyle = color;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
    ctx.restore();
  }

  function handlePointerDown(event) {
    if (tool === "sticker") {
      placeSticker(event);
      return;
    }
    if (tool === "stamp") {
      placeStamp(event);
      return;
    }
    if (tool === "bucket") {
      event.preventDefault();
      fillAtPoint(event);
      return;
    }

    const point = paperPosition(event);
    const start = { x: point.pixelX, y: point.pixelY };
    drawingRef.current = true;
    lastPointRef.current = start;
    try {
      paperRef.current.setPointerCapture(event.pointerId);
    } catch {
      // Compatibilidade com navegadores sem captura do ponteiro.
    }
    drawSegment(start, { x: start.x + 0.1, y: start.y + 0.1 }, tool);
    if (tool === "brush" || tool === "pencil") startStrokeSound(tool);
  }

  function handlePointerMove(event) {
    const rect = paperRef.current.getBoundingClientRect();
    if (event.pointerType === "mouse" || event.pointerType === "pen") {
      setCursor({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
        visible: true
      });
    }
    if (!drawingRef.current) return;
    const point = paperPosition(event);
    const next = { x: point.pixelX, y: point.pixelY };
    drawSegment(lastPointRef.current, next, tool);
    lastPointRef.current = next;
  }

  function stopDrawing() {
    drawingRef.current = false;
    lastPointRef.current = null;
    stopStrokeSound();
  }

  function parseHexColor(hex) {
    const value = hex.replace("#", "");
    return [
      parseInt(value.slice(0, 2), 16),
      parseInt(value.slice(2, 4), 16),
      parseInt(value.slice(4, 6), 16)
    ];
  }

  async function drawSurpriseIntoContext(ctx, targetWidth, targetHeight) {
    const svg = paperRef.current?.querySelector(".coloring-art");
    if (!svg) return;

    const paperRect = paperRef.current.getBoundingClientRect();
    const svgRect = svg.getBoundingClientRect();
    const clone = svg.cloneNode(true);
    clone.removeAttribute("class");
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", String(Math.max(1, svgRect.width)));
    clone.setAttribute("height", String(Math.max(1, svgRect.height)));

    const svgText = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([svgText], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    try {
      const image = new Image();
      image.src = url;
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = reject;
      });
      const x = ((svgRect.left - paperRect.left) / paperRect.width) * targetWidth;
      const y = ((svgRect.top - paperRect.top) / paperRect.height) * targetHeight;
      const width = (svgRect.width / paperRect.width) * targetWidth;
      const height = (svgRect.height / paperRect.height) * targetHeight;
      ctx.drawImage(image, x, y, width, height);
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  async function createCompositeImageData() {
    const composite = document.createElement("canvas");
    composite.width = W;
    composite.height = H;
    const ctx = composite.getContext("2d", { willReadFrequently: true });

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    await drawSurpriseIntoContext(ctx, W, H);

    if (eraseCanvasRef.current) ctx.drawImage(eraseCanvasRef.current, 0, 0);
    if (fillCanvasRef.current) ctx.drawImage(fillCanvasRef.current, 0, 0);
    if (drawCanvasRef.current) ctx.drawImage(drawCanvasRef.current, 0, 0);

    return ctx.getImageData(0, 0, W, H);
  }

  function floodFill(imageData, startX, startY, fillCanvas) {
    const total = W * H;
    const pixels = imageData.data;
    const start = startY * W + startX;
    const startOffset = start * 4;

    const oldR = pixels[startOffset];
    const oldG = pixels[startOffset + 1];
    const oldB = pixels[startOffset + 2];
    const brightness = (oldR + oldG + oldB) / 3;

    // Evita pintar sobre a própria linha escura do contorno.
    if (brightness < 85) return { ok: false, reason: "line" };

    const visited = new Uint8Array(total);
    const queue = new Int32Array(total);
    const fillCtx = fillCanvas.getContext("2d", { willReadFrequently: true });
    const fillImage = fillCtx.getImageData(0, 0, W, H);
    const fillPixels = fillImage.data;

    const [r, g, b] = parseHexColor(color);

    const matches = index => {
      const offset = index * 4;
      return (
        Math.abs(pixels[offset] - oldR) <= FILL_TOLERANCE &&
        Math.abs(pixels[offset + 1] - oldG) <= FILL_TOLERANCE &&
        Math.abs(pixels[offset + 2] - oldB) <= FILL_TOLERANCE
      );
    };

    let head = 0;
    let tail = 0;
    visited[start] = 1;
    queue[tail++] = start;

    while (head < tail) {
      const index = queue[head++];
      const x = index % W;
      const y = Math.floor(index / W);

      // Se a região alcançou a borda do papel, o contorno está aberto.
      if (x === 0 || x === W - 1 || y === 0 || y === H - 1) {
        return { ok: false, reason: "open" };
      }

      const neighbors = [index - 1, index + 1, index - W, index + W];
      for (const next of neighbors) {
        if (visited[next]) continue;
        visited[next] = 1;
        if (matches(next)) queue[tail++] = next;
      }
    }

    // Grava a região encontrada somente depois de confirmar que está fechada.
    for (let i = 0; i < tail; i++) {
      const offset = queue[i] * 4;
      fillPixels[offset] = r;
      fillPixels[offset + 1] = g;
      fillPixels[offset + 2] = b;
      fillPixels[offset + 3] = 255;
    }

    fillCtx.putImageData(fillImage, 0, 0);
    return { ok: true, pixels: tail };
  }

  async function fillAtPoint(event) {
    if (fillingRef.current) return;
    fillingRef.current = true;

    try {
      const point = paperPosition(event);
      const x = Math.max(0, Math.min(W - 1, Math.floor(point.pixelX)));
      const y = Math.max(0, Math.min(H - 1, Math.floor(point.pixelY)));
      const composite = await createCompositeImageData();
      const result = floodFill(composite, x, y, fillCanvasRef.current);
      playSound(result.ok ? "bucket" : "click");
    } catch (error) {
      console.error("Erro ao preencher com o balde:", error);
      playSound("click");
    } finally {
      fillingRef.current = false;
    }
  }

  function clearCanvasLayers() {
    [drawCanvasRef.current, eraseCanvasRef.current, fillCanvasRef.current].forEach(canvas => {
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, W, H);
    });
  }

  function newSurprise() {
    const choices = SURPRISES.filter(item => item.id !== picture?.id);
    const next = choices[Math.floor(Math.random() * choices.length)];
    clearCanvasLayers();
    stopDrawing();
    setPlacedStickers([]);
    setPlacedStamps([]);
    setPicture(next);
    setPictureKey(value => value + 1);
    setTool("brush");
    setStamp(null);
    setPanel("draw");
    setCursor(current => ({ ...current, visible: false }));
    playSound("surprise");
  }

  function clearEverything() {
    clearCanvasLayers();
    stopDrawing();
    setPicture(null);
    setPlacedStickers([]);
    setPlacedStamps([]);
    setTool("brush");
    setStamp(null);
    setPanel("");
    playSound("click");
  }

  async function saveDrawing() {
    const output = document.createElement("canvas");
    output.width = 1800;
    output.height = Math.round(1800 * H / W);
    const ctx = output.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, output.width, output.height);

    await drawSurpriseIntoContext(ctx, output.width, output.height);
    const scale = output.width / W;

    [eraseCanvasRef.current, fillCanvasRef.current, drawCanvasRef.current].forEach(canvas => {
      if (canvas) ctx.drawImage(canvas, 0, 0, W, H, 0, 0, output.width, output.height);
    });

    placedStickers.forEach(item => {
      ctx.font = `${item.size * scale}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(item.emoji, item.x * output.width, item.y * output.height);
    });

    placedStamps.forEach(item => {
      const x = item.x * output.width;
      const y = item.y * output.height;
      const size = item.size * scale;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `900 ${size}px Nunito, Arial, sans-serif`;
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(3, size * 0.07);
      ctx.strokeStyle = "#ffffff";
      ctx.strokeText(item.value, x, y);
      ctx.fillStyle = item.color;
      ctx.fillText(item.value, x, y);
      ctx.restore();
    });

    const link = document.createElement("a");
    link.download = "desenho-da-rebecca.png";
    link.href = output.toDataURL("image/png");
    link.click();
    playSound("save");
  }

  return (
    <main className="app-shell">
      <header className="top-header">
        <div className="brand-title">
          <span>🌈</span>
          <h1>REBECCA – 4 ANOS</h1>
          <span>⭐</span>
        </div>
      </header>

      <section className="studio">
        <aside className="sidebar">
          <button className={panel === "draw" ? "active" : ""} onClick={openDrawingMenu}>
            <span className="side-icon">🎨</span><small>Desenhar</small>
          </button>
          <button className={panel === "stickers" ? "active" : ""} onClick={() => openPanel("stickers")}>
            <span className="side-icon">🌟</span><small>Adesivos</small>
          </button>
          <button className={panel === "numbers" ? "active" : ""} onClick={() => openPanel("numbers")}>
            <span className="side-icon">🔢</span><small>Números</small>
          </button>
          <button className={panel === "alphabet" ? "active" : ""} onClick={() => openPanel("alphabet")}>
            <span className="side-icon">🔤</span><small>Alfabeto</small>
          </button>
          <button onClick={newSurprise}>
            <span className="side-icon">🎁</span><small>Surpresa</small>
          </button>
          <div className="sidebar-spacer" />
          <button onClick={clearEverything}>
            <span className="side-icon">🗑️</span><small>Limpar</small>
          </button>
          <button onClick={saveDrawing}>
            <span className="side-icon">💾</span><small>Salvar</small>
          </button>
          <button onClick={() => window.print()}>
            <span className="side-icon">🖨️</span><small>Imprimir</small>
          </button>
        </aside>

        <div className="work-area">
          {panel && <div className="floating-panel">
            {panel === "draw" && <>
              <h2>🎨 Escolha como desenhar</h2>
              <div className="tool-options">
                <button onClick={() => selectTool("brush")}><span>🖌️</span>Pincel</button>
                <button onClick={() => selectTool("pencil")}><span>✏️</span>Lápis</button>
                <button onClick={() => selectTool("eraser")}><EraserIcon />Borracha</button>
                <button onClick={() => selectTool("bucket")}><BucketIcon />Balde</button>
              </div>
              <h3>🎨 Cores</h3>
              <div className="color-grid">
                {COLORS.map(item => <button key={item}
                  className={`color-dot ${color === item ? "selected" : ""}`}
                  style={{ background: item }} onClick={() => selectColor(item)}
                  aria-label={`Selecionar cor ${item}`} />)}
              </div>
              <label className="size-control">
                Tamanho do traço
                <input type="range" min="2" max="30" value={brushSize}
                  onChange={event => setBrushSize(Number(event.target.value))} />
              </label>
            </>}

            {panel === "stickers" && <>
              <h2>🌟 Adesivos</h2>
              <div className="sticker-grid">
                {STICKERS.map(item => <button key={item} onClick={() => {
                  setSticker(item);
                  setTool("sticker");
                  setStamp(null);
                  closePanel();
                  playSound("click");
                }}>{item}</button>)}
              </div>
              <label className="size-control sticker-size-control">
                Tamanho do adesivo
                <input type="range" min="32" max="100" value={stickerSize}
                  onChange={event => setStickerSize(Number(event.target.value))} />
              </label>
            </>}

            {panel === "numbers" && <>
              <h2>🔢 Números de 1 a 10</h2>
              <p className="panel-hint">Passe o mouse para ouvir. Clique para carimbar.</p>
              <div className="number-grid">
                {NUMBERS.map(item => <button key={item.value} className="number-stamp"
                  onMouseEnter={() => speak(item.spoken)} onFocus={() => speak(item.spoken)}
                  onClick={() => selectStamp("number", item)}>{item.value}</button>)}
              </div>
              <label className="size-control">
                Tamanho do carimbo
                <input type="range" min="42" max="120" value={stampSize}
                  onChange={event => setStampSize(Number(event.target.value))} />
              </label>
            </>}

            {panel === "alphabet" && <>
              <h2>🔤 Alfabeto brasileiro</h2>
              <p className="panel-hint">Passe o mouse para ouvir. Clique para carimbar.</p>
              <div className="alphabet-grid">
                {ALPHABET.map(item => <button key={item.value} className="letter-stamp"
                  onMouseEnter={() => speak(item.spoken)} onFocus={() => speak(item.spoken)}
                  onClick={() => selectStamp("letter", item)}>{item.value}</button>)}
              </div>
              <label className="size-control">
                Tamanho do carimbo
                <input type="range" min="42" max="120" value={stampSize}
                  onChange={event => setStampSize(Number(event.target.value))} />
              </label>
            </>}
          </div>}

          <div className="paper-frame">
            <div ref={paperRef}
              className={`paper ${tool === "bucket" ? "bucket-mode" : ""} ${tool === "eraser" ? "eraser-mode" : ""}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={stopDrawing}
              onPointerCancel={stopDrawing}
              onPointerLeave={() => {
                setCursor(current => ({ ...current, visible: false }));
                stopDrawing();
              }}
            >
              {picture && <ColoringArt key={`${pictureKey}-${picture.id}`} type={picture.type} />}

              <canvas ref={eraseCanvasRef} width={W} height={H} className="erase-canvas" />
              <canvas ref={fillCanvasRef} width={W} height={H} className="fill-canvas" />
              <canvas ref={drawCanvasRef} width={W} height={H} className="drawing-canvas" />

              {placedStickers.map(item => <div key={item.id} className="placed-sticker"
                style={{ left: `${item.x * 100}%`, top: `${item.y * 100}%`, fontSize: `${item.size}px` }}>
                {item.emoji}
              </div>)}

              {placedStamps.map(item => <div key={item.id} className="placed-stamp"
                style={{ left: `${item.x * 100}%`, top: `${item.y * 100}%`, fontSize: `${item.size}px`, color: item.color }}>
                {item.value}
              </div>)}

              {cursor.visible && <div className={`custom-cursor cursor-${tool}`}
                style={{ left: `${cursor.x}px`, top: `${cursor.y}px` }}>
                <CursorArt tool={tool} sticker={sticker} stamp={stamp} />
              </div>}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}