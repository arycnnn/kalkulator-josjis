const display = document.getElementById("display");
const preview = document.getElementById("preview");
const buttons = document.querySelectorAll(".buttons button");
const equals = document.getElementById("equals");
const backspace = document.getElementById("backspace");

let expression = "";

// ======================
// KETIKA TOMBOL DIKLIK
// ======================
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;
    
    if (value === "=") {
      hitungHasil();
      return;
    }
    
    if (value === "C") {
      expression = "";
      display.innerText = "0";
      preview.innerText = "";
      return;
    }
    
    if (value === "⌫") {
      expression = expression.slice(0, -1);
      updateDisplay();
      updatePreview();
      return;
    }
    
    expression += value;
    updateDisplay();
    updatePreview();
  });
});

// ======================
// UPDATE DISPLAY UTAMA
// ======================
function updateDisplay() {
  const parts = expression.split(/([+\-*/()])/);
  const formatted = parts
    .map(part => {
      if (/^[0-9.]+$/.test(part)) {
        // kalau ada titik, jangan format ribuan
        if (part.includes(".")) return part;
        
        const num = Number(part);
        if (!isNaN(num)) {
          return num.toLocaleString("id-ID");
        }
      }
      return part;
    })
    .join("");
  display.innerText = formatted || "0";
}

// ======================
// UPDATE PREVIEW HASIL
// ======================
function updatePreview() {
  try {
    const cleanExpr = expression
      .replace(/×/g, "*")
      .replace(/÷/g, "/");
    
    const result = eval(cleanExpr);
    if (!isNaN(result)) {
      preview.innerText = result.toLocaleString("id-ID");
    }
  } catch {
    preview.innerText = "";
  }
}

// ======================
// TEKAN "=" UNTUK HASIL
// ======================
function hitungHasil() {
  try {
    const cleanExpr = expression
      .replace(/×/g, "*")
      .replace(/÷/g, "/");
    
    const result = eval(cleanExpr);
    preview.innerText = "";
    display.classList.add("zoom");
    display.innerText = result.toLocaleString("id-ID");
    expression = result.toString();
    setTimeout(() => display.classList.remove("zoom"), 250);
  } catch {
    display.innerText = "Error";
    expression = "";
  }
}