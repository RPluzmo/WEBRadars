const map = L.map('map').setView([56.9496, 24.1052], 6);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

let markers = [];

const fetchAndDrawPlanes = () => {
    fetch('/api/flights')
        .then(response => response.json())
        .then(data => {
            markers.forEach(marker => map.removeLayer(marker));
            markers = [];

            if (!data.states) return;

            data.states.forEach(plane => {
                const callsign = plane[1]?.trim() ?? 'Lidmašīnīte';
                const country  = plane[2];
                const lon      = plane[5];
                const lat      = plane[6];
                const altitude = plane[7];
                const velocity = plane[9];
                const heading  = plane[10];

                if (!lat || !lon) return;

                const planeIcon = L.divIcon({
                    className: 'plane-marker',
                    html: `<div class="plane-icon" style="transform: rotate(${heading - 90}deg)">✈️</div>`,
                    iconSize: [30, 30],
                    iconAnchor: [15, 15]
                });

                const marker = L.marker([lat, lon], { icon: planeIcon }).addTo(map);

                marker.bindPopup(`
                    <div class="info-box">
                        <b>Reiss:</b> ${callsign}<br>
                        <b>Valsts:</b> ${country}<br>
                        <b>Augstums:</b> ${altitude} m<br>
                        <b>Ātrums:</b> ${velocity} m/s<br>
                        <b>Virziens:</b> ${heading}°
                    </div>
                `);

                markers.push(marker);
            });
        })
        .catch(error => console.error('Kļūda:', error));
};

fetchAndDrawPlanes();
setInterval(fetchAndDrawPlanes, 15000);
