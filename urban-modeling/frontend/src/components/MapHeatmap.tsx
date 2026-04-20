import React, { useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet.heat';

interface Zone {
  coordinates: [number, number]; // [lng, lat]
  score: number;
}

const HeatmapLayer: React.FC<{ zones: Zone[] }> = ({ zones }) => {
  const map = useMap();

  useEffect(() => {
    if (!zones.length) return;

    const heatData = zones.map(z => [
      z.coordinates[1], // lat
      z.coordinates[0], // lng
      z.score / 100     // intensity
    ]) as L.HeatLatLngTuple[];

    // @ts-ignore
    const heatLayer = L.heatLayer(heatData, {
      radius: 35,
      blur: 20,
      maxZoom: 17,
      gradient: {
        0.0: 'blue',
        0.4: 'cyan',
        0.6: 'lime',
        0.8: 'yellow',
        1.0: 'red'
      }
    }).addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [zones, map]);

  return null;
};

const MapHeatmap: React.FC<{ zones: Zone[] }> = ({ zones }) => {
  return (
    <MapContainer
      center={[28.6139, 77.2090] as any}
      zoom={11}
      className="h-full w-full"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <HeatmapLayer zones={zones} />
    </MapContainer>
  );
};

export default MapHeatmap;
