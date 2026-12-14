const generateBtn = document.getElementById("generate");
const paletteContainer = document.getElementById("palette");
const toast = document.getElementById("toast");
let toastTimeout = null;  
function randomChannel() {
  return Math.floor(Math.random() * 256);
}
function rgbToHex(r, g, b) {
  const hexR = r.toString(16).padStart(2, "0");
  const hexG = g.toString(16).padStart(2, "0");
  const hexB = b.toString(16).padStart(2, "0");  
  return `#${hexR}${hexG}${hexB}`.toUpperCase();
}
function generatePalette() {
  paletteContainer.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const r = randomChannel();
    const g = randomChannel();  
    const b = randomChannel();
    const hex = rgbToHex(r, g, b);
    const rgbText = `rgb(${r}, ${g}, ${b})`;
    const swatch = document.createElement("div");
    swatch.className = "swatch";
    swatch.setAttribute("tabindex", "0");
    swatch.setAttribute("role", "button");  
    swatch.setAttribute("aria-label", `Copy hex code ${hex}`);
    const colorBox = document.createElement("div");
    colorBox.className = "swatch-color";
    colorBox.style.backgroundColor = hex;
    const infoBox = document.createElement("div");
    infoBox.className = "swatch-info";
    const hexSpan = document.createElement("span");  
    hexSpan.className = "swatch-hex";
    hexSpan.textContent = hex;
    const rgbSpan = document.createElement("span");
    rgbSpan.className = "swatch-rgb";
    rgbSpan.textContent = rgbText;
    infoBox.appendChild(hexSpan);
    infoBox.appendChild(rgbSpan);  
    swatch.appendChild(colorBox);
    swatch.appendChild(infoBox);
    swatch.addEventListener("click", () => copyHex(hex));
    swatch.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        copyHex(hex);  
      }
    });
    paletteContainer.appendChild(swatch);
  }
}
function copyHex(hex) {
  navigator.clipboard.writeText(hex).then(() => {  
    showToast();
  });
}
function showToast() {
  toast.classList.add("show");
  if (toastTimeout) {
    clearTimeout(toastTimeout);  
  }
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}
generateBtn.addEventListener("click", generatePalette);
document.addEventListener("DOMContentLoaded", generatePalette);  


