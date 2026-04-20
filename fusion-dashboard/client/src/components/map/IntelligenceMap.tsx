import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { useGetUnifiedIntelligenceQuery } from '../../store/services/intelApi';
import { setSelectedId } from '../../store/slices/mapSlice';
import { IntelligenceFeature } from '../../types';

// Custom Marker Icons
const createIcon = (type: string) => {
  const colors: Record<string, string> = {
    OSINT: '#3b82f6', // Blue
    HUMINT: '#10b981', // Green
    IMINT: '#ef4444', // Red
  };

  const label: Record<string, string> = {
    OSINT: 'O',
    HUMINT: 'H',
    IMINT: 'I',
  };

  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      background-color: ${colors[type]};
      width: 24px;
      height: 24px;
      border-radius: ${type === 'HUMINT' ? '0' : '50%'};
      clip-path: ${type === 'HUMINT' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none'};
      transform: ${type === 'IMINT' ? 'none' : 'none'};
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 12px;
      border: 2px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
    ">${label[type]}</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

const MapEvents = () => {
  const map = useMap();
  const dispatch = useDispatch();

  useEffect(() => {
    map.on('moveend', () => {
      const bounds = map.getBounds();
      // Optionally update bounding box filters in store
    });
  }, [map, dispatch]);

  return null;
};

const IntelligenceMap: React.FC = () => {
  const { center, zoom, filters } = useSelector((state: RootState) => state.map);
  const dispatch = useDispatch();
  
  const { data, isLoading } = useGetUnifiedIntelligenceQuery({
    types: filters.types.join(','),
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-full bg-slate-900 text-white">Loading Intelligence Data...</div>;
  }

  return (
    <div className="h-full w-full relative">
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        className="h-full w-full"
      >
        <ZoomControl position="bottomright" />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution='Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EBP, and the GIS User Community'
          opacity={0.7}
        />
        <MapEvents />
        
        <MarkerClusterGroup chunkedLoading>
          {data?.features.map((feature: IntelligenceFeature) => (
            <Marker
              key={feature.properties.id}
              position={[feature.geometry.coordinates[1], feature.geometry.coordinates[0]]}
              icon={createIcon(feature.properties.type)}
              eventHandlers={{
                click: () => dispatch(setSelectedId(feature.properties.id)),
              }}
            >
              <Popup className="premium-popup">
                <div className="p-2 text-slate-900">
                  <h3 className="font-bold border-b pb-1 mb-1">{feature.properties.title}</h3>
                  <p className="text-sm line-clamp-3">{feature.properties.description}</p>
                  <div className="mt-2 text-xs text-slate-500 italic">
                    {new Date(feature.properties.timestamp).toLocaleString()}
                  </div>
                  {feature.properties.imageUrl && (
                    <img 
                      src={feature.properties.imageUrl} 
                      alt="Thumbnail" 
                      className="mt-2 w-full h-32 object-cover rounded border"
                    />
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
      
      {/* Legend */}
      <div className="absolute bottom-6 left-6 premium-glass p-3 rounded-lg z-[1000] text-sm">
        <h4 className="font-bold mb-2 text-white">Legend</h4>
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-blue-500 border border-white"></div>
            <span>OSINT</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 border border-white" style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}></div>
            <span>HUMINT</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 border border-white"></div>
            <span>IMINT</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntelligenceMap;
