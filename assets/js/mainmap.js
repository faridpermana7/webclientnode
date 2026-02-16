"use strict";
(function() {
    // Initialize Leaflet map
    var map = L.map('vector-map').setView([-0.4947, 117.1431], 13); // Samarinda coordinates, Zoom level 13
    
    // Add tile layer (OpenStreetMap)
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 19
    }).addTo(map);
    
    // Add a marker for Samarinda
    L.marker([-0.4947, 117.1431]).addTo(map)
        .bindPopup('Samarinda')
        .openPopup();
})();