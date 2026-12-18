import React, { useEffect, useRef, useState } from "react";
import "./App.css";

const W = 1000;
const H = 1414;
const PALETTE = ["#ff5e78", "#ff9852", "#ffd34e", "#80c96b", "#48c7b6", "#55a8f5", "#8d7cf6", "#d77ce8", "#8b5e45", "#303747", "#ffffff", "#f4c7a1"];
const STICKERS = ["⭐", "❤️", "🌈", "🦋", "🌸", "🌞", "🐱", "🐰", "🦄", "🍓", "🍉", "🎈"];
const NUMBERS = ["1","2","3","4","5","6","7","8","9","10"];
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

function playSound(kind = "tap") {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const tones = kind === "surprise" ? [523, 659, 784, 1046] : kind === "success" ? [660, 880] : [520];
    tones.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + index * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + index * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + index * 0.09 + 0.16);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + index * 0.09);
      osc.stop(ctx.currentTime + index * 0.09 + 0.18);
    });
    window.setTimeout(() => ctx.close(), 900);
  } catch (_) {}
}

function speak(value) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(String(value));
  utterance.lang = "pt-BR";
  utterance.rate = 0.85;
  window.speechSynthesis.speak(utterance);
}

function ArtDrawing({ type, svgRef }) {
  const common = { fill: "none", stroke: "#25283a", strokeWidth: 12, strokeLinecap: "round", strokeLinejoin: "round" };
  const face = { fill: "none", stroke: "#25283a", strokeWidth: 10, strokeLinecap: "round" };
  return (
    <svg ref={svgRef} className="line-art" viewBox="0 0 1000 1414" xmlns="http://www.w3.org/2000/svg" aria-label="Desenho para colorir">
      <g {...common}>
        {type === "yellow" && <>
          <rect x="285" y="260" width="430" height="710" rx="205"/>
          <path d="M300 735 Q500 800 700 735 L700 900 Q500 1010 300 900 Z"/>
          <path d="M360 760 L360 910 M640 760 L640 910"/>
          <rect x="365" y="405" width="270" height="160" rx="78"/>
          <circle cx="435" cy="485" r="45"/><circle cx="565" cy="485" r="45"/>
          <path d="M430 670 Q500 735 575 670"/>
          <path d="M360 310 L310 225 M640 310 L690 225"/>
          <path d="M300 650 L210 745 M700 650 L790 745 M405 970 L370 1070 M595 970 L630 1070"/>
          <path d="M330 1030 L445 1030 M555 1030 L670 1030"/>
        </>}
        {type === "lion" && <>
          <path d="M500 255 C700 190 850 350 805 535 C900 685 790 880 635 895 C530 1030 330 980 290 850 C110 790 125 575 220 485 C205 310 360 205 500 255 Z"/>
          <circle cx="390" cy="570" r="85"/><circle cx="610" cy="570" r="85"/>
          <path d="M420 720 Q500 790 580 720 M500 700 L500 745"/>
          <path d="M330 900 Q500 1050 670 900 M360 430 Q500 350 640 430"/>
          <path d="M320 1030 L300 1150 M680 1030 L700 1150"/>
        </>}
        {type === "pig" && <>
          <path d="M270 430 Q500 220 730 430 L790 700 Q760 970 500 1010 Q240 970 210 700 Z"/>
          <path d="M300 440 L245 270 L420 380 M700 440 L755 270 L580 380"/>
          <circle cx="410" cy="570" r="26"/><circle cx="590" cy="570" r="26"/>
          <ellipse cx="500" cy="720" rx="115" ry="80"/>
          <ellipse cx="455" cy="720" rx="18" ry="28"/><ellipse cx="545" cy="720" rx="18" ry="28"/>
          <path d="M420 850 Q500 930 580 850"/>
          <path d="M360 980 L330 1090 M640 980 L670 1090"/>
        </>}
        {type === "koala" && <>
          <circle cx="500" cy="650" r="255"/>
          <circle cx="250" cy="470" r="135"/><circle cx="750" cy="470" r="135"/>
          <circle cx="410" cy="595" r="30"/><circle cx="590" cy="595" r="30"/>
          <ellipse cx="500" cy="720" rx="70" ry="100"/>
          <path d="M420 845 Q500 910 580 845 M360 930 Q500 1050 640 930"/>
          <path d="M365 880 L300 1040 M635 880 L700 1040"/>
        </>}
        {type === "bunny" && <>
          <path d="M350 520 Q280 130 410 190 Q500 300 465 510 M535 510 Q500 300 610 190 Q740 130 650 520"/>
          <circle cx="500" cy="710" r="250"/>
          <circle cx="410" cy="655" r="25"/><circle cx="590" cy="655" r="25"/>
          <path d="M470 735 Q500 765 530 735 M500 735 L500 785 M430 820 Q500 880 570 820"/>
          <path d="M365 920 L300 1030 M635 920 L700 1030"/>
        </>}
        {type === "unicorn" && <>
          <path d="M300 470 Q260 280 430 290 Q600 230 700 400 L750 630 Q700 900 500 930 Q300 900 250 660 Z"/>
          <path d="M450 300 L500 110 L550 305 M330 400 L250 280 M670 400 L750 280"/>
          <circle cx="405" cy="610" r="28"/><circle cx="595" cy="610" r="28"/>
          <path d="M430 750 Q500 810 570 750"/>
          <path d="M330 330 Q500 210 660 330 M300 980 Q500 1090 700 980"/>
        </>}
      </g>
    </svg>
  );
}

function BucketCursor() {
  return (
    <svg className="bucket-cursor" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M25 30 Q50 4 75 30" fill="none" stroke="#38405b" strokeWidth="7" strokeLinecap="round"/>
      <path d="M17 35 L82 35 L72 79 Q50 91 28 79 Z" fill="#59a9f5" stroke="#27304d" strokeWidth="5" strokeLinejoin="round"/>
      <path d="M25 47 L75 47 L69 73 Q50 82 31 73 Z" fill="#2e79dc"/>
      <path d="M38 42 L47 42" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
      <path d="M80 39 Q96 43 91 58 Q86 66 77 62" fill="#ffd34e" stroke="#27304d" strokeWidth="4"/>
      <path d="M12 8 Q3 18 12 25 Q21 18 12 8 M88 5 Q80 15 88 23 Q97 15 88 5" fill="#48c7b6" stroke="#27304d" strokeWidth="2"/>
    </svg>
  );
}

export default function App() {
  const [activeMenu, setActiveMenu] = useState(null);
  const [tool, setTool] = useState("brush");
  const [color, setColor] = useState("#ff5e78");
  const [brushSize, setBrushSize] = useState(11);
  const [art, setArt] = useState(null);
  const [marks, setMarks] = useState([]);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });
  const [zoom, setZoom] = useState(1);
  const paintRef = useRef(null);
  const fillRef = useRef(null);
  const artRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const paperRef = useRef(null);

  useEffect(() => {
    [paintRef, fillRef].forEach((ref) => {
      const canvas = ref.current;
      if (canvas) {
        canvas.width = W;
        canvas.height = H;
      }
    });
  }, []);

  const closeMenu = () => setActiveMenu(null);
  const openMenu = (name) => {
    playSound();
    setActiveMenu((current) => current === name ? null : name);
  };

  const pointFromEvent = (event) => {
    const rect = paintRef.current.getBoundingClientRect();
    return { x: Math.max(0, Math.min(W - 1, (event.clientX - rect.left) * W / rect.width)), y: Math.max(0, Math.min(H - 1, (event.clientY - rect.top) * H / rect.height)) };
  };

  const fillAt = (x, y) => {
    if (!art || !artRef.current || !fillRef.current || !paintRef.current) {
      playSound();
      return;
    }
    const off = document.createElement("canvas");
    off.width = W;
    off.height = H;
    const octx = off.getContext("2d", { willReadFrequently: true });
    octx.fillStyle = "#ffffff";
    octx.fillRect(0, 0, W, H);
    const svg = new XMLSerializer().serializeToString(artRef.current);
    const svgBlob = new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      octx.drawImage(img, 0, 0, W, H);
      octx.drawImage(fillRef.current, 0, 0);
      octx.drawImage(paintRef.current, 0, 0);
      URL.revokeObjectURL(url);
      const image = octx.getImageData(0, 0, W, H);
      const data = image.data;
      const start = (Math.floor(y) * W + Math.floor(x)) * 4;
      const startColor = [data[start], data[start + 1], data[start + 2]];
      const tolerance = 34;
      const visited = new Uint8Array(W * H);
      const queue = new Int32Array(W * H);
      let head = 0;
      let tail = 0;
      const matches = (idx) => {
        const p = idx * 4;
        return Math.abs(data[p] - startColor[0]) <= tolerance && Math.abs(data[p + 1] - startColor[1]) <= tolerance && Math.abs(data[p + 2] - startColor[2]) <= tolerance;
      };
      const startIndex = Math.floor(y) * W + Math.floor(x);
      if (startColor[0] < 70 && startColor[1] < 70 && startColor[2] < 70) return;
      queue[tail++] = startIndex;
      visited[startIndex] = 1;
      const pixels = [];
      let touchesEdge = false;
      while (head < tail) {
        const index = queue[head++];
        const px = index % W;
        const py = (index / W) | 0;
        if (px <= 1 || py <= 1 || px >= W - 2 || py >= H - 2) touchesEdge = true;
        pixels.push(index);
        const neighbors = [index - 1, index + 1, index - W, index + W];
        for (const next of neighbors) {
          if (next < 0 || next >= W * H || visited[next]) continue;
          visited[next] = 1;
          if (matches(next)) queue[tail++] = next;
        }
        if (pixels.length > W * H * 0.82) { touchesEdge = true; break; }
      }
      if (touchesEdge) {
        playSound();
        return;
      }
      const ctx = fillRef.current.getContext("2d");
      const fillData = ctx.createImageData(W, H);
      const rgb = color.match(/[a-f0-9]{2}/gi).map((part) => parseInt(part, 16));
      pixels.forEach((index) => {
        const p = index * 4;
        fillData.data[p] = rgb[0];
        fillData.data[p + 1] = rgb[1];
        fillData.data[p + 2] = rgb[2];
        fillData.data[p + 3] = 255;
      });
      ctx.putImageData(fillData, 0, 0);
      playSound("success");
    };
    img.onerror = () => URL.revokeObjectURL(url);
    img.src = url;
  };

  const startDrawing = (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    const point = pointFromEvent(event);
    setCursor({ ...point, visible: true });
    if (tool === "bucket") {
      fillAt(point.x, point.y);
      return;
    }
    if (tool === "sticker" || tool === "number" || tool === "letter") {
      if (tool === "sticker") setMarks((items) => [...items, { ...point, type: "sticker", value: window.selectedSticker || "⭐" }]);
      else if (tool === "number") setMarks((items) => [...items, { ...point, type: "number", value: window.selectedNumber || "1" }]);
      else setMarks((items) => [...items, { ...point, type: "letter", value: window.selectedLetter || "A" }]);
      playSound("success");
      return;
    }
    drawingRef.current = true;
    lastPointRef.current = point;
    const ctx = paintRef.current.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = tool === "eraser" ? brushSize * 3.3 : tool === "pencil" ? Math.max(2, brushSize * 0.48) : brushSize;
    ctx.strokeStyle = tool === "eraser" ? "#ffffff" : tool === "pencil" ? color : color;
    ctx.globalAlpha = tool === "pencil" ? 0.72 : 1;
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
    ctx.lineTo(point.x + 0.1, point.y + 0.1);
    ctx.stroke();
    ctx.globalAlpha = 1;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const moveDrawing = (event) => {
    const point = pointFromEvent(event);
    setCursor({ ...point, visible: true });
    if (!drawingRef.current) return;
    const ctx = paintRef.current.getContext("2d");
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = tool === "eraser" ? brushSize * 3.3 : tool === "pencil" ? Math.max(2, brushSize * 0.48) : brushSize;
    ctx.strokeStyle = tool === "eraser" ? "#ffffff" : color;
    ctx.globalAlpha = tool === "pencil" ? 0.72 : 1;
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(point.x, point.y);
    ctx.stroke();
    ctx.globalAlpha = 1;
    lastPointRef.current = point;
  };

  const stopDrawing = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const chooseTool = (nextTool) => {
    setTool(nextTool);
    closeMenu();
    playSound();
  };

  const surprise = () => {
    const choices = ["yellow", "lion", "pig", "koala", "bunny", "unicorn"];
    const next = choices[Math.floor(Math.random() * choices.length)];
    setArt(next);
    setMarks([]);
    [paintRef, fillRef].forEach((ref) => {
      const ctx = ref.current?.getContext("2d");
      ctx?.clearRect(0, 0, W, H);
    });
    setTool("brush");
    setActiveMenu("draw");
    playSound("surprise");
  };

  const clearPaper = () => {
    if (!window.confirm("Quer apagar todo o desenho?")) return;
    [paintRef, fillRef].forEach((ref) => {
      const ctx = ref.current?.getContext("2d");
      ctx?.clearRect(0, 0, W, H);
    });
    setMarks([]);
    setArt(null);
    closeMenu();
    playSound();
  };

  const renderFinal = async () => {
    const output = document.createElement("canvas");
    output.width = W;
    output.height = H;
    const ctx = output.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, W, H);
    if (artRef.current) {
      const svg = new XMLSerializer().serializeToString(artRef.current);
      const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
      await new Promise((resolve) => {
        const img = new Image();
        img.onload = () => { ctx.drawImage(img, 0, 0, W, H); URL.revokeObjectURL(url); resolve(); };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(); };
        img.src = url;
      });
    }
    if (fillRef.current) ctx.drawImage(fillRef.current, 0, 0);
    if (paintRef.current) ctx.drawImage(paintRef.current, 0, 0);
    marks.forEach((mark) => {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = mark.type === "sticker" ? "76px sans-serif" : "bold 100px Trebuchet MS, sans-serif";
      ctx.fillStyle = "#35334b";
      ctx.fillText(mark.value, mark.x, mark.y);
    });
    return output;
  };

  const saveImage = async () => {
    const output = await renderFinal();
    const link = document.createElement("a");
    link.download = "desenho-da-rebecca.png";
    link.href = output.toDataURL("image/png");
    link.click();
    closeMenu();
    playSound("success");
  };

  const printImage = async () => {
    const output = await renderFinal();
    const data = output.toDataURL("image/png");
    const win = window.open("", "_blank");
    if (!win) {
      alert("Permita janelas pop-up para imprimir.");
      return;
    }
    win.document.write("<html><head><title>Desenho da Rebecca</title><style>@page{size:A4 portrait;margin:0}html,body{margin:0;width:210mm;height:297mm}img{width:210mm;height:297mm;object-fit:contain}</style></head><body><img src='" + data + "' onload='window.print()'></body></html>");
    win.document.close();
    closeMenu();
  };

  const menuButton = (label, icon, menu) => (
    <button className={"side-button " + (activeMenu === menu ? "chosen" : "")} onClick={() => openMenu(menu)} title={label}>
      <span className="side-icon">{icon}</span><span>{label}</span>
    </button>
  );

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-mark">✦</div>
        <div className="brand-title">REBECCA <span>– 4 ANOS</span></div>
        <div className="top-note">Meu cantinho de criar <span>🌈</span></div>
      </header>

      <main className="studio">
        <aside className="sidebar">
          <div className="side-caption">MINHAS<br/>IDEIAS</div>
          {menuButton("Desenhar", "🖍️", "draw")}
          {menuButton("Adesivos", "🌟", "stickers")}
          {menuButton("Números", "🔢", "numbers")}
          {menuButton("Alfabeto", "🔤", "letters")}
          <div className="side-divider"/>
          <button className="side-button surprise-button" onClick={surprise}><span className="side-icon">🎁</span><span>Surpresa</span></button>
          <button className="side-button" onClick={clearPaper}><span className="side-icon">🧽</span><span>Limpar</span></button>
          <div className="side-spacer"/>
          <button className="side-button save-button" onClick={saveImage}><span className="side-icon">💾</span><span>Salvar</span></button>
          <button className="side-button print-button" onClick={printImage}><span className="side-icon">🖨️</span><span>Imprimir</span></button>
        </aside>

        <section className="work-area">
          <div className="work-heading">
            <div><div className="eyebrow">ESTÚDIO DE ARTE</div><h1>Vamos colorir e brincar!</h1></div>
            <div className="zoom-controls">
              <button onClick={() => setZoom((z) => Math.max(0.72, +(z - 0.08).toFixed(2)))} aria-label="Diminuir zoom">−</button>
              <span>{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom((z) => Math.min(1.16, +(z + 0.08).toFixed(2)))} aria-label="Aumentar zoom">+</button>
            </div>
          </div>

          {activeMenu && (
            <div className="floating-menu">
              <button className="menu-close" onClick={closeMenu} aria-label="Fechar">×</button>
              {activeMenu === "draw" && <>
                <h2>Escolha como desenhar</h2>
                <div className="tool-grid">
                  <button onClick={() => chooseTool("brush")} className={tool === "brush" ? "active" : ""}><span>🖌️</span>Pincel</button>
                  <button onClick={() => chooseTool("pencil")} className={tool === "pencil" ? "active" : ""}><span>✏️</span>Lápis</button>
                  <button onClick={() => chooseTool("eraser")} className={tool === "eraser" ? "active" : ""}><span>🧽</span>Borracha</button>
                  <button onClick={() => chooseTool("bucket")} className={tool === "bucket" ? "active" : ""}><span>🪣</span>Balde</button>
                </div>
                <div className="palette-title">Cores</div>
                <div className="palette">
                  {PALETTE.map((value) => <button key={value} className={"swatch " + (value === color ? "selected" : "")} style={{ background: value }} onClick={() => { setColor(value); closeMenu(); playSound(); }} aria-label={"Cor " + value}/>)}
                </div>
                <div className="size-control"><label htmlFor="brushSize">Tamanho do traço</label><input id="brushSize" type="range" min="4" max="30" value={brushSize} onChange={(e) => setBrushSize(Number(e.target.value))}/></div>
              </>}
              {activeMenu === "stickers" && <>
                <h2>Escolha um adesivo</h2>
                <div className="choice-grid sticker-grid">{STICKERS.map((item) => <button key={item} onClick={() => { window.selectedSticker = item; chooseTool("sticker"); }}>{item}</button>)}</div>
              </>}
              {activeMenu === "numbers" && <>
                <h2>Vamos aprender os números!</h2>
                <div className="choice-grid number-grid">{NUMBERS.map((item) => <button key={item} onMouseEnter={() => speak(item)} onClick={() => { window.selectedNumber = item; chooseTool("number"); }}>{item}</button>)}</div>
              </>}
              {activeMenu === "letters" && <>
                <h2>Vamos brincar com as letras!</h2>
                <div className="choice-grid letter-grid">{LETTERS.map((item) => <button key={item} onMouseEnter={() => speak(item)} onClick={() => { window.selectedLetter = item; chooseTool("letter"); }}>{item}</button>)}</div>
              </>}
            </div>
          )}

          <div className="canvas-stage">
            <div className="paper-wrap" ref={paperRef} style={{ transform: "scale(" + zoom + ")" }} onPointerLeave={() => setCursor((v) => ({ ...v, visible: false }))}>
              <div className="paper">
                {art && <div className="art-layer" ref={artRef}><ArtDrawing type={art} svgRef={artRef}/></div>}
                <canvas ref={fillRef} className="drawing-layer fill-layer" />
                <canvas
                  ref={paintRef}
                  className={"drawing-layer paint-layer " + (tool === "bucket" ? "bucket-active" : "")}
                  onPointerDown={startDrawing}
                  onPointerMove={moveDrawing}
                  onPointerUp={stopDrawing}
                  onPointerCancel={stopDrawing}
                  onPointerLeave={stopDrawing}
                />
                <div className="marks-layer">
                  {marks.map((mark, index) => <div key={index} className={"placed-mark " + mark.type} style={{ left: (mark.x / W * 100) + "%", top: (mark.y / H * 100) + "%" }}>{mark.value}</div>)}
                </div>
                {tool === "bucket" && cursor.visible && <div className="cursor-follow" style={{ left: (cursor.x / W * 100) + "%", top: (cursor.y / H * 100) + "%" }}><BucketCursor/></div>}
                {!art && marks.length === 0 && <div className="paper-hint"><span>✨</span><strong>Seu desenho começa aqui!</strong><small>Escolha uma ferramenta ou toque em Surpresa.</small></div>}
              </div>
            </div>
          </div>
          <div className="bottom-hint"><span>💡</span> Dica: escolha uma cor e toque no papel para criar!</div>
        </section>
      </main>
    </div>
  );
}
