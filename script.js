document.getElementById('generate').addEventListener('click', () => {
  const url = document.getElementById('url').value;
  const size = parseInt(document.getElementById('size').value);
  const color = document.getElementById('color').value;
  const bgcolor = document.getElementById('bgcolor').value;
  const qrcodeContainer = document.getElementById('qrcode');

  qrcodeContainer.innerHTML = ""; // Limpa o QR Code anterior

  if (!url) {
    alert("Por favor, insira um link válido!");
    return;
  }

  new QRCode(qrcodeContainer, {
    text: url,
    width: size,
    height: size,
    colorDark: color,
    colorLight: bgcolor,
    correctLevel: QRCode.CorrectLevel.H
  });
});
