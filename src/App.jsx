import { useState } from "react";
import jsPDF from "jspdf";
import "./App.css";

function App() {
  const [startNum, setStartNum] = useState(1);
  const [endNum, setEndNum] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedAnimal, setSelectedAnimal] = useState("frog");

  // Helper untuk triangle
  if (!jsPDF.API.triangle) {
    jsPDF.API.triangle = function (x1, y1, x2, y2, x3, y3) {
      this.lines(
        [
          [x2 - x1, y2 - y1],
          [x3 - x2, y3 - y2],
          [x1 - x3, y1 - y3],
        ],
        x1,
        y1,
        [1, 1],
        "F"
      );
      return this;
    };
  }

  // Fungsi helper untuk draw nomor
  const drawNumber = (
    pdf,
    centerX,
    circleY,
    number,
    bgColor = [255, 255, 255],
    borderColor = [100, 100, 100]
  ) => {
    const circleRadius = 1.3;
    const numStr = number.toString();
    const digitCount = numStr.length;

    let fontSize, yOffset;
    if (digitCount <= 2) {
      fontSize = 48;
      yOffset = 0.3;
    } else if (digitCount === 3) {
      fontSize = 36;
      yOffset = 0.25;
    } else if (digitCount === 4) {
      fontSize = 28;
      yOffset = 0.2;
    } else {
      fontSize = 22;
      yOffset = 0.15;
    }

    pdf.setFillColor(...bgColor);
    pdf.circle(centerX, circleY, circleRadius, "F");
    pdf.setDrawColor(...borderColor);
    pdf.setLineWidth(0.15);
    pdf.circle(centerX, circleY, circleRadius, "S");

    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(fontSize);
    pdf.setFont("helvetica", "bold");
    pdf.text(numStr, centerX, circleY + yOffset, { align: "center" });
  };

  // 1. KODOK 🐸
  const drawFrog = (pdf, x, y, width, height, number) => {
    const centerX = x + width / 2;
    const bodyY = y + 1;
    const bodyHeight = height * 0.4;
    const circleY = bodyY + bodyHeight + 0.3;

    pdf.setFillColor(139, 195, 74);
    pdf.ellipse(
      centerX,
      bodyY + bodyHeight / 2,
      width / 2,
      bodyHeight / 2,
      "F"
    );

    pdf.setFillColor(139, 195, 74);
    pdf.circle(centerX - 0.8, bodyY - 0.2, 0.4, "F");
    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX - 0.8, bodyY - 0.2, 0.2, "F");
    pdf.setFillColor(139, 195, 74);
    pdf.circle(centerX + 0.8, bodyY - 0.2, 0.4, "F");
    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX + 0.8, bodyY - 0.2, 0.2, "F");

    pdf.setFillColor(255, 192, 203);
    pdf.circle(centerX - 1, bodyY + 0.4, 0.25, "F");
    pdf.circle(centerX + 1, bodyY + 0.4, 0.25, "F");

    pdf.setLineWidth(0.02);
    pdf.line(centerX - 0.2, bodyY + 0.6, centerX + 0.2, bodyY + 0.6);

    pdf.setFillColor(169, 220, 118);
    pdf.ellipse(
      centerX,
      bodyY + bodyHeight / 2 + 0.3,
      width / 3,
      bodyHeight / 3,
      "F"
    );

    pdf.setFillColor(169, 220, 118);
    pdf.ellipse(centerX - 1.3, circleY - 0.5, 0.3, 0.5, "F");
    pdf.ellipse(centerX + 1.3, circleY - 0.5, 0.3, 0.5, "F");

    drawNumber(pdf, centerX, circleY, number, [255, 255, 255], [169, 220, 118]);
  };

  // 2. SINGA 🦁
  const drawLion = (pdf, x, y, width, height, number) => {
    const centerX = x + width / 2;
    const bodyY = y + 1;
    const circleY = y + height - 1.8;

    pdf.setFillColor(255, 165, 0);
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI * 2) / 8;
      const mx = centerX + Math.cos(angle) * 1.2;
      const my = bodyY + 0.5 + Math.sin(angle) * 1.2;
      pdf.circle(mx, my, 0.4, "F");
    }

    pdf.setFillColor(255, 200, 100);
    pdf.circle(centerX, bodyY + 0.5, 1, "F");

    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX - 0.4, bodyY + 0.3, 0.15, "F");
    pdf.circle(centerX + 0.4, bodyY + 0.3, 0.15, "F");

    pdf.setFillColor(139, 90, 43);
    pdf.circle(centerX, bodyY + 0.7, 0.2, "F");

    pdf.setFillColor(255, 200, 100);
    pdf.ellipse(centerX, bodyY + 1.8, 1.3, 1, "F");

    drawNumber(pdf, centerX, circleY, number, [255, 255, 255], [255, 165, 0]);
  };

  // 3. KUCING 🐱
  const drawCat = (pdf, x, y, width, height, number) => {
    const centerX = x + width / 2;
    const bodyY = y + 1;
    const circleY = y + height - 1.8;

    pdf.setFillColor(255, 160, 122);
    pdf.triangle(
      centerX - 0.8,
      bodyY - 0.3,
      centerX - 0.4,
      bodyY + 0.2,
      centerX - 1,
      bodyY + 0.3
    );
    pdf.triangle(
      centerX + 0.8,
      bodyY - 0.3,
      centerX + 0.4,
      bodyY + 0.2,
      centerX + 1,
      bodyY + 0.3
    );

    pdf.circle(centerX, bodyY + 0.5, 1, "F");

    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX - 0.35, bodyY + 0.4, 0.12, "F");
    pdf.circle(centerX + 0.35, bodyY + 0.4, 0.12, "F");

    pdf.setFillColor(255, 105, 180);
    pdf.circle(centerX, bodyY + 0.7, 0.15, "F");

    pdf.setDrawColor(0, 0, 0);
    pdf.setLineWidth(0.02);
    pdf.line(centerX - 0.6, bodyY + 0.7, centerX - 1.2, bodyY + 0.6);
    pdf.line(centerX + 0.6, bodyY + 0.7, centerX + 1.2, bodyY + 0.6);

    pdf.setFillColor(255, 160, 122);
    pdf.ellipse(centerX, bodyY + 1.8, 1.2, 1, "F");

    drawNumber(pdf, centerX, circleY, number, [255, 255, 255], [255, 140, 100]);
  };

  // 4. HARIMAU 🐯
  const drawTiger = (pdf, x, y, width, height, number) => {
    const centerX = x + width / 2;
    const bodyY = y + 1;
    const circleY = y + height - 1.8;

    pdf.setFillColor(255, 140, 0);
    pdf.circle(centerX, bodyY + 0.5, 1.1, "F");

    pdf.setFillColor(0, 0, 0);
    pdf.rect(centerX - 0.9, bodyY + 0.2, 0.15, 0.6, "F");
    pdf.rect(centerX + 0.75, bodyY + 0.2, 0.15, 0.6, "F");
    pdf.rect(centerX - 0.5, bodyY, 0.12, 0.5, "F");
    pdf.rect(centerX + 0.38, bodyY, 0.12, 0.5, "F");

    pdf.setFillColor(255, 255, 255);
    pdf.circle(centerX - 0.4, bodyY + 0.4, 0.2, "F");
    pdf.circle(centerX + 0.4, bodyY + 0.4, 0.2, "F");
    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX - 0.4, bodyY + 0.4, 0.12, "F");
    pdf.circle(centerX + 0.4, bodyY + 0.4, 0.12, "F");

    pdf.setFillColor(255, 105, 180);
    pdf.circle(centerX, bodyY + 0.75, 0.2, "F");

    pdf.setFillColor(255, 140, 0);
    pdf.ellipse(centerX, bodyY + 1.8, 1.3, 1, "F");

    pdf.setFillColor(0, 0, 0);
    pdf.rect(centerX - 1, bodyY + 1.5, 0.15, 0.8, "F");
    pdf.rect(centerX + 0.85, bodyY + 1.5, 0.15, 0.8, "F");

    drawNumber(pdf, centerX, circleY, number, [255, 255, 255], [255, 140, 0]);
  };

  // 5. ULAR 🐍
  const drawSnake = (pdf, x, y, width, height, number) => {
    const centerX = x + width / 2;
    const bodyY = y + 1;
    const circleY = y + height - 1.8;

    pdf.setFillColor(34, 139, 34);
    pdf.ellipse(centerX, bodyY + 0.5, 0.4, 1.5, "F");
    pdf.ellipse(centerX + 0.5, bodyY + 1, 0.4, 1.2, "F");
    pdf.ellipse(centerX - 0.5, bodyY + 1.5, 0.4, 1, "F");

    pdf.setFillColor(50, 180, 50);
    pdf.ellipse(centerX, bodyY + 0.2, 0.5, 0.6, "F");

    pdf.setFillColor(255, 255, 0);
    pdf.circle(centerX - 0.25, bodyY + 0.1, 0.12, "F");
    pdf.circle(centerX + 0.25, bodyY + 0.1, 0.12, "F");
    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX - 0.25, bodyY + 0.1, 0.06, "F");
    pdf.circle(centerX + 0.25, bodyY + 0.1, 0.06, "F");

    pdf.setDrawColor(255, 0, 0);
    pdf.setLineWidth(0.05);
    pdf.line(centerX, bodyY + 0.4, centerX - 0.1, bodyY + 0.6);
    pdf.line(centerX, bodyY + 0.4, centerX + 0.1, bodyY + 0.6);

    drawNumber(pdf, centerX, circleY, number, [255, 255, 255], [34, 139, 34]);
  };

  // 6. KUDA 🐴
  const drawHorse = (pdf, x, y, width, height, number) => {
    const centerX = x + width / 2;
    const bodyY = y + 1;
    const circleY = y + height - 1.8;

    pdf.setFillColor(139, 90, 43);
    pdf.ellipse(centerX, bodyY + 0.5, 0.6, 0.9, "F");

    pdf.ellipse(centerX - 0.4, bodyY - 0.1, 0.2, 0.3, "F");
    pdf.ellipse(centerX + 0.4, bodyY - 0.1, 0.2, 0.3, "F");

    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX - 0.3, bodyY + 0.4, 0.12, "F");
    pdf.circle(centerX + 0.3, bodyY + 0.4, 0.12, "F");

    pdf.setFillColor(101, 67, 33);
    pdf.ellipse(centerX, bodyY + 0.9, 0.3, 0.2, "F");

    pdf.setFillColor(80, 60, 30);
    for (let i = 0; i < 5; i++) {
      pdf.rect(centerX - 0.5 + i * 0.2, bodyY - 0.3 - i * 0.1, 0.15, 0.5, "F");
    }

    pdf.setFillColor(139, 90, 43);
    pdf.ellipse(centerX, bodyY + 1.8, 1.2, 0.9, "F");

    drawNumber(pdf, centerX, circleY, number, [255, 255, 255], [139, 90, 43]);
  };

  // 7. KELINCI 🐰
  const drawRabbit = (pdf, x, y, width, height, number) => {
    const centerX = x + width / 2;
    const bodyY = y + 1;
    const circleY = y + height - 1.8;

    pdf.setFillColor(255, 192, 203);
    pdf.ellipse(centerX - 0.5, bodyY - 0.5, 0.25, 0.9, "F");
    pdf.setFillColor(255, 220, 225);
    pdf.ellipse(centerX - 0.5, bodyY - 0.5, 0.15, 0.7, "F");

    pdf.setFillColor(255, 192, 203);
    pdf.ellipse(centerX + 0.5, bodyY - 0.5, 0.25, 0.9, "F");
    pdf.setFillColor(255, 220, 225);
    pdf.ellipse(centerX + 0.5, bodyY - 0.5, 0.15, 0.7, "F");

    pdf.setFillColor(255, 192, 203);
    pdf.circle(centerX, bodyY + 0.5, 0.9, "F");

    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX - 0.35, bodyY + 0.4, 0.12, "F");
    pdf.circle(centerX + 0.35, bodyY + 0.4, 0.12, "F");

    pdf.setFillColor(255, 105, 180);
    pdf.circle(centerX, bodyY + 0.7, 0.12, "F");

    pdf.setDrawColor(0, 0, 0);
    pdf.setLineWidth(0.02);
    pdf.line(centerX - 0.5, bodyY + 0.7, centerX - 1, bodyY + 0.6);
    pdf.line(centerX + 0.5, bodyY + 0.7, centerX + 1, bodyY + 0.6);

    pdf.setFillColor(255, 192, 203);
    pdf.ellipse(centerX, bodyY + 1.7, 1.1, 0.9, "F");

    drawNumber(pdf, centerX, circleY, number, [255, 255, 255], [255, 160, 180]);
  };

  // 8. MONYET 🐵
  const drawMonkey = (pdf, x, y, width, height, number) => {
    const centerX = x + width / 2;
    const bodyY = y + 1;
    const circleY = y + height - 1.8;

    pdf.setFillColor(139, 90, 43);
    pdf.circle(centerX - 0.9, bodyY + 0.4, 0.35, "F");
    pdf.setFillColor(210, 180, 140);
    pdf.circle(centerX - 0.9, bodyY + 0.4, 0.2, "F");

    pdf.setFillColor(139, 90, 43);
    pdf.circle(centerX + 0.9, bodyY + 0.4, 0.35, "F");
    pdf.setFillColor(210, 180, 140);
    pdf.circle(centerX + 0.9, bodyY + 0.4, 0.2, "F");

    pdf.setFillColor(139, 90, 43);
    pdf.circle(centerX, bodyY + 0.5, 1, "F");

    pdf.setFillColor(210, 180, 140);
    pdf.ellipse(centerX, bodyY + 0.6, 0.7, 0.6, "F");

    pdf.setFillColor(255, 255, 255);
    pdf.circle(centerX - 0.3, bodyY + 0.4, 0.2, "F");
    pdf.circle(centerX + 0.3, bodyY + 0.4, 0.2, "F");
    pdf.setFillColor(0, 0, 0);
    pdf.circle(centerX - 0.3, bodyY + 0.4, 0.12, "F");
    pdf.circle(centerX + 0.3, bodyY + 0.4, 0.12, "F");

    pdf.setFillColor(101, 67, 33);
    pdf.circle(centerX, bodyY + 0.7, 0.15, "F");

    pdf.setDrawColor(0, 0, 0);
    pdf.setLineWidth(0.03);
    const smileRadius = 0.3;
    const startAngle = 0;
    const endAngle = Math.PI;
    pdf.arc(
      centerX,
      bodyY + 0.7,
      smileRadius,
      smileRadius,
      startAngle,
      endAngle
    );

    pdf.setFillColor(139, 90, 43);
    pdf.ellipse(centerX, bodyY + 1.8, 1.2, 1, "F");

    drawNumber(pdf, centerX, circleY, number, [255, 255, 255], [139, 90, 43]);
  };

  // Fungsi untuk menggambar hewan
  const drawAnimal = (pdf, x, y, width, height, number, animal) => {
    switch (animal) {
      case "frog":
        drawFrog(pdf, x, y, width, height, number);
        break;
      case "lion":
        drawLion(pdf, x, y, width, height, number);
        break;
      case "cat":
        drawCat(pdf, x, y, width, height, number);
        break;
      case "tiger":
        drawTiger(pdf, x, y, width, height, number);
        break;
      case "snake":
        drawSnake(pdf, x, y, width, height, number);
        break;
      case "horse":
        drawHorse(pdf, x, y, width, height, number);
        break;
      case "rabbit":
        drawRabbit(pdf, x, y, width, height, number);
        break;
      case "monkey":
        drawMonkey(pdf, x, y, width, height, number);
        break;
    }
  };

  // Fungsi untuk generate PDF
  const generatePDF = async () => {
    setIsGenerating(true);

    const pdf = new jsPDF("p", "cm", "a4");
    const pageWidth = 21;
    const pageHeight = 29.7;
    const labelWidth = 4;
    const labelHeight = 6;
    const cols = 5;
    const rows = 3;
    const labelsPerPage = cols * rows;

    const totalLabels = endNum - startNum + 1;
    const totalPages = Math.ceil(totalLabels / labelsPerPage);

    let currentNum = startNum;

    for (let page = 0; page < totalPages; page++) {
      if (page > 0) pdf.addPage();

      const marginX = (pageWidth - cols * labelWidth) / 2;
      const marginY = (pageHeight - rows * labelHeight) / 2;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          if (currentNum > endNum) break;

          const x = marginX + col * labelWidth;
          const y = marginY + row * labelHeight;

          drawAnimal(
            pdf,
            x,
            y,
            labelWidth,
            labelHeight,
            currentNum,
            selectedAnimal
          );

          currentNum++;
        }
        if (currentNum > endNum) break;
      }
    }

    pdf.save(`label-${selectedAnimal}-${startNum}-${endNum}.pdf`);
    setIsGenerating(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (startNum > endNum) {
      alert("Nomor awal harus lebih kecil dari nomor akhir!");
      return;
    }
    if (endNum - startNum > 500) {
      alert("Maksimal 500 label dalam sekali cetak!");
      return;
    }
    generatePDF();
  };

  return (
    <div className="app">
      <div className="container">
        <h1>🏷️ Generator Label Penomoran Arsip</h1>
        <p className="subtitle">Pilih hewan favorit dan cetak label otomatis</p>

        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <label>🎨 Pilih Desain Hewan:</label>
            <div className="animal-grid">
              <button
                type="button"
                className={`animal-btn ${
                  selectedAnimal === "frog" ? "active" : ""
                }`}
                onClick={() => setSelectedAnimal("frog")}
              >
                🐸 Kodok
              </button>
              <button
                type="button"
                className={`animal-btn ${
                  selectedAnimal === "lion" ? "active" : ""
                }`}
                onClick={() => setSelectedAnimal("lion")}
              >
                🦁 Singa
              </button>
              <button
                type="button"
                className={`animal-btn ${
                  selectedAnimal === "cat" ? "active" : ""
                }`}
                onClick={() => setSelectedAnimal("cat")}
              >
                🐱 Kucing
              </button>
              <button
                type="button"
                className={`animal-btn ${
                  selectedAnimal === "tiger" ? "active" : ""
                }`}
                onClick={() => setSelectedAnimal("tiger")}
              >
                🐯 Harimau
              </button>
              <button
                type="button"
                className={`animal-btn ${
                  selectedAnimal === "snake" ? "active" : ""
                }`}
                onClick={() => setSelectedAnimal("snake")}
              >
                🐍 Ular
              </button>
              <button
                type="button"
                className={`animal-btn ${
                  selectedAnimal === "horse" ? "active" : ""
                }`}
                onClick={() => setSelectedAnimal("horse")}
              >
                🐴 Kuda
              </button>
              <button
                type="button"
                className={`animal-btn ${
                  selectedAnimal === "rabbit" ? "active" : ""
                }`}
                onClick={() => setSelectedAnimal("rabbit")}
              >
                🐰 Kelinci
              </button>
              <button
                type="button"
                className={`animal-btn ${
                  selectedAnimal === "monkey" ? "active" : ""
                }`}
                onClick={() => setSelectedAnimal("monkey")}
              >
                🐵 Monyet
              </button>
            </div>
          </div>

          <div className="input-group">
            <label>Nomor Awal:</label>
            <input
              type="number"
              value={startNum}
              onChange={(e) => setStartNum(parseInt(e.target.value) || 1)}
              min="1"
              required
            />
          </div>

          <div className="input-group">
            <label>Nomor Akhir:</label>
            <input
              type="number"
              value={endNum}
              onChange={(e) => setEndNum(parseInt(e.target.value) || 10)}
              min="1"
              required
            />
          </div>

          <div className="info">
            <p>📄 Total: {endNum - startNum + 1} label</p>
            <p>
              📑 Halaman: {Math.ceil((endNum - startNum + 1) / 15)} lembar A4
            </p>
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="btn-generate"
          >
            {isGenerating ? "⏳ Membuat PDF..." : "🖨️ Cetak PDF"}
          </button>
        </form>

        <div className="preview">
          <h3>Preview Layout:</h3>
          <p>✅ 5 kolom × 3 baris = 15 label per lembar</p>
          <p>📏 Ukuran: 4cm lebar × 6cm tinggi</p>
        </div>
      </div>
    </div>
  );
}

export default App;
