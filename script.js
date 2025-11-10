function updateClock() {
    const now = new Date();
    const timeString = now.toLocaleTimeString('pt-BR');
    document.getElementById('clock').textContent = `🕒 ${timeString}`;
  }
  setInterval(updateClock, 1000);
  updateClock();
  
  const map = L.map('map').setView([-27.6149, -48.6255], 15);
  
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);
  
  L.marker([-27.6149, -48.6255])
    .addTo(map)
    .bindPopup("Ponto de Ônibus: Rua Arnaldo Silveira de Souza")
    .openPopup();
  