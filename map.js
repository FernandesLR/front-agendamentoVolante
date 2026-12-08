// Inicializa o mapa em São Paulo
const map = L.map('map').setView([-23.5505, -46.6333], 12);

  // Adiciona o mapa do OpenStreetMap
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
  maxZoom: 19,
  attribution: 'Tiles &copy; Esri'
}).addTo(map);

// Clínicas fictícias para demonstração
const clinicas = [
    {
      nome: 'Clínica Vet Center',
      lat: -23.5505,
      lng: -46.6333
    },
    {
      nome: 'Clínica Animalis',
      lat: -23.5705,
      lng: -46.6450
    },
    {
      nome: 'Clínica São Francisco',
      lat: -23.5905,
      lng: -46.6200
    }
  ];

// Adiciona os marcadores
clinicas.forEach(clinica => {
    L.marker([clinica.lat, clinica.lng])
      .addTo(map)
      .bindPopup(`<strong>${clinica.nome}</strong>`);
});