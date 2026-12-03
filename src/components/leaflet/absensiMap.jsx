import PropTypes from "prop-types";
import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import iconMarker from "leaflet/dist/images/marker-icon.png";
import iconRetina from "leaflet/dist/images/marker-icon-2x.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

// Fix icon issue di React Leaflet
const DefaultIcon = L.icon({
  iconUrl: iconMarker,
  iconRetinaUrl: iconRetina,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Icon Custom untuk User (Warna Merah biar beda)
const userIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet-color-markers@1.1.1/img/marker-icon-red.png",
  iconRetinaUrl: "https://unpkg.com/leaflet-color-markers@1.1.1/img/marker-icon-2x-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const AbsensiMap = ({ userLat, userLng, kantorLat, kantorLng, radius = 60 }) => {
  if (
    ![userLat, userLng, kantorLat, kantorLng].every((value) =>
      Number.isFinite(value)
    )
  ) {
    return null;
  }

  // Titik tengah peta (diambil rata-rata antara user dan kantor biar dua-duanya kelihatan)
  const centerLat = (userLat + kantorLat) / 2;
  const centerLng = (userLng + kantorLng) / 2;

  return (
    <div className="rounded border overflow-hidden mb-3" style={{ height: "300px", width: "100%" }}>
      <MapContainer 
        center={[centerLat, centerLng]} 
        zoom={18} 
        scrollWheelZoom={false} 
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 1. Marker Kantor */}
        <Marker position={[kantorLat, kantorLng]}>
          <Popup>🏢 Lokasi Kantor/Gudang</Popup>
        </Marker>

        {/* 2. Radius Aman (60 Meter) */}
        <Circle 
          center={[kantorLat, kantorLng]} 
          radius={radius} 
          pathOptions={{ color: 'green', fillColor: 'green', fillOpacity: 0.2 }} 
        />

        {/* 3. Marker User */}
        <Marker position={[userLat, userLng]} icon={userIcon}>
          <Popup>👤 Posisi Anda</Popup>
        </Marker>

        {/* 4. Garis Penghubung (Visualisasi Jarak) */}
        <Polyline 
          positions={[
            [kantorLat, kantorLng],
            [userLat, userLng]
          ]} 
          pathOptions={{ color: 'red', dashArray: '10, 10', weight: 2 }} 
        />
      </MapContainer>
    </div>
  );
};

AbsensiMap.propTypes = {
  userLat: PropTypes.number.isRequired,
  userLng: PropTypes.number.isRequired,
  kantorLat: PropTypes.number.isRequired,
  kantorLng: PropTypes.number.isRequired,
  radius: PropTypes.number,
};

export default AbsensiMap;