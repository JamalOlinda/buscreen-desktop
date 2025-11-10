const map = L.map('map').setView([-27.61, -48.62], 12);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const trajetos = {
  "671 Vila / Promorar": [
    [-27.5935, -48.5588],
    [-27.5951, -48.5625],
    [-27.5987, -48.5731],
    [-27.6029, -48.5854],
    [-27.6091, -48.6102],
    [-27.6050, -48.5925],
    [-27.5935, -48.5588]
  ],
  "11351 IFSC Circular": [
    [-27.6130, -48.6350],
    [-27.6210, -48.6460],
    [-27.6305, -48.6520],
    [-27.6190, -48.6470],
    [-27.6110, -48.6430],
    [-27.6130, -48.6350]
  ],
  "320 TILAG - TICEN via Beira-Mar": [
    [-27.5967, -48.5269],
    [-27.5933, -48.5360],
    [-27.5962, -48.5537],
    [-27.5951, -48.5625],
    [-27.5935, -48.5588]
  ],
  "180 TITRI - Pantanal via Carvoeira": [
    [-27.5885, -48.5112],
    [-27.5972, -48.5285],
    [-27.6011, -48.5358],
    [-27.6044, -48.5440],
    [-27.5951, -48.5625],
    [-27.5885, -48.5112]
  ]
};

let currentLine;

function mostrarTrajeto(nome) {
  document.getElementById('trajetoNome').textContent = nome;
  if (currentLine) {
    map.removeLayer(currentLine);
  }
  const coords = trajetos[nome];
  if (coords) {
    currentLine = L.polyline(coords, { color: "#ff7f2a", weight: 6 }).addTo(map);
    map.fitBounds(currentLine.getBounds(), { padding: [30, 30] });
  } else {
    alert("Trajeto não encontrado para: " + nome);
  }
}

document.querySelectorAll(".linha-card").forEach(card => {
  card.addEventListener("click", () => {
    const nome = card.dataset.name;
    mostrarTrajeto(nome);
  });
});

mostrarTrajeto("320 TILAG - TICEN via Beira-Mar");
