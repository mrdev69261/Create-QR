const input = document.getElementById("inp1");
const generateBtn = document.getElementById("btn1");
const downloadBtn = document.getElementById("downloadBtn");
const qrImage = document.querySelector(".qr");

const baseUrl =
  "https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=";

function generateQR() {
  const text = input.value.trim();

  if (text === "") {
    alert("Please enter text or URL");
    return;
  }

  const encodedText = encodeURIComponent(text);
  qrImage.src = baseUrl + encodedText;

  downloadBtn.disabled = false;
  input.value = "";
  input.focus();
}

generateBtn.addEventListener("click", generateQR);

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    generateQR();
  }
});

downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.href = qrImage.src;
  link.download = "qr-code.png";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
});
 