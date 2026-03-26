// import { useState } from 'react';
// import { mockDetections } from '../data/mockData';
// import StatusIndicator from '../components/StatusIndicator';
// import { MapPin } from 'lucide-react';

// export default function MapView() {
//   const [selectedDetection, setSelectedDetection] = useState(mockDetections[0]);

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-white text-2xl font-bold">Map View</h1>
//         <p className="text-gray-400">Wildlife detection hotspots and locations</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         <div className="lg:col-span-2">
//           <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6 h-[600px]">
//             <div className="relative w-full h-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-lg overflow-hidden">
//               <img
//                 src="https://images.pexels.com/photos/7412081/pexels-photo-7412081.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
//                 alt="Map"
//                 className="w-full h-full object-cover opacity-40"
//               />

//               {mockDetections.map((detection, index) => (
//                 <button
//                   key={detection.id}
//                   onClick={() => setSelectedDetection(detection)}
//                   className="absolute group"
//                   style={{
//                     left: `${20 + index * 15}%`,
//                     top: `${30 + (index % 2) * 20}%`,
//                   }}
//                 >
//                   <div className="relative">
//                     <div
//                       className={`w-4 h-4 rounded-full animate-ping absolute ${
//                         detection.severity === 'danger'
//                           ? 'bg-red-500'
//                           : detection.severity === 'warning'
//                             ? 'bg-yellow-500'
//                             : 'bg-green-500'
//                       }`}
//                     />
//                     <div
//                       className={`w-4 h-4 rounded-full relative ${
//                         detection.severity === 'danger'
//                           ? 'bg-red-500'
//                           : detection.severity === 'warning'
//                             ? 'bg-yellow-500'
//                             : 'bg-green-500'
//                       }`}
//                     />
//                   </div>

//                   <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
//                     <div className="bg-gray-900 border border-gray-700 rounded-lg p-2 whitespace-nowrap text-xs">
//                       <p className="text-white font-semibold">{detection.animalType}</p>
//                       <p className="text-gray-400">{detection.location}</p>
//                     </div>
//                   </div>
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>

//         <div className="space-y-4">
//           <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
//             <h3 className="text-white font-bold text-lg mb-4">Selected Location</h3>
//             {selectedDetection && (
//               <div className="space-y-4">
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-400">Animal</span>
//                   <span className="text-white font-semibold">
//                     {selectedDetection.animalType}
//                   </span>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-400">Status</span>
//                   <StatusIndicator severity={selectedDetection.severity} size="sm" />
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-400">Confidence</span>
//                   <span className="text-green-400 font-semibold">
//                     {selectedDetection.confidence.toFixed(1)}%
//                   </span>
//                 </div>
//                 <div className="pt-3 border-t border-gray-700">
//                   <div className="flex items-start gap-2">
//                     <MapPin className="w-4 h-4 text-gray-400 mt-1" />
//                     <div>
//                       <p className="text-gray-400 text-sm">Location</p>
//                       <p className="text-white font-medium">
//                         {selectedDetection.location}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//                 <div className="pt-3 border-t border-gray-700">
//                   <p className="text-gray-400 text-sm mb-1">Coordinates</p>
//                   <p className="text-white font-mono text-sm">
//                     {selectedDetection.latitude.toFixed(4)},{' '}
//                     {selectedDetection.longitude.toFixed(4)}
//                   </p>
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
//             <h3 className="text-white font-bold text-lg mb-4">Hotspot Legend</h3>
//             <div className="space-y-3">
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 bg-red-500 rounded-full" />
//                 <span className="text-gray-300 text-sm">Danger Zone</span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 bg-yellow-500 rounded-full" />
//                 <span className="text-gray-300 text-sm">Warning Zone</span>
//               </div>
//               <div className="flex items-center gap-3">
//                 <div className="w-4 h-4 bg-green-500 rounded-full" />
//                 <span className="text-gray-300 text-sm">Safe Zone</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }














// import { useState } from 'react';
// import { mockDetections } from '../data/mockData';
// import StatusIndicator from '../components/StatusIndicator';
// import { MapPin } from 'lucide-react';

// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';

// // Fix marker icon issue
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
//   iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
//   shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
// });

// export default function MapView() {
//   const [selectedDetection, setSelectedDetection] = useState(mockDetections[0]);

//   return (
//     <div className="space-y-6">

//       {/* Header */}
//       <div>
//         <h1 className="text-black text-2xl font-bold">Map View</h1>
//         <p className="text-gray-500">Wildlife detection hotspots and locations</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//         {/* REAL MAP */}
//         <div className="lg:col-span-2">
//           <div className="bg-white border border-red-500 rounded-lg p-2 h-[600px]">

//             <MapContainer
//               center={[13.0827, 80.2707]} // Chennai
//               zoom={10}
//               className="w-full h-full rounded-lg"
//             >
//               <TileLayer
//                 attribution="&copy; OpenStreetMap contributors"
//                 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               />

//               {mockDetections.map((detection) => (
//                 <Marker
//                   key={detection.id}
//                   position={[detection.latitude, detection.longitude]}
//                   eventHandlers={{
//                     click: () => setSelectedDetection(detection),
//                   }}
//                 >
//                   <Popup>
//                     <div>
//                       <strong>{detection.animalType}</strong>
//                       <br />
//                       {detection.location}
//                     </div>
//                   </Popup>
//                 </Marker>
//               ))}
//             </MapContainer>

//           </div>
//         </div>

//         {/* DETAILS PANEL */}
//         <div className="space-y-4">

//           <div className="bg-white border border-red-500 rounded-lg p-6">
//             <h3 className="text-black font-bold text-lg mb-4">Selected Location</h3>

//             {selectedDetection && (
//               <div className="space-y-4">

//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-500">Animal</span>
//                   <span className="text-black font-semibold">
//                     {selectedDetection.animalType}
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-500">Status</span>
//                   <StatusIndicator severity={selectedDetection.severity} size="sm" />
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-500">Confidence</span>
//                   <span className="text-green-600 font-semibold">
//                     {selectedDetection.confidence.toFixed(1)}%
//                   </span>
//                 </div>

//                 <div className="pt-3 border-t border-gray-300">
//                   <div className="flex items-start gap-2">
//                     <MapPin className="w-4 h-4 text-gray-500 mt-1" />
//                     <div>
//                       <p className="text-gray-500 text-sm">Location</p>
//                       <p className="text-black font-medium">
//                         {selectedDetection.location}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="pt-3 border-t border-gray-300">
//                   <p className="text-gray-500 text-sm mb-1">Coordinates</p>
//                   <p className="text-black font-mono text-sm">
//                     {selectedDetection.latitude.toFixed(4)},{' '}
//                     {selectedDetection.longitude.toFixed(4)}
//                   </p>
//                 </div>

//               </div>
//             )}

//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }











// import { useState, useEffect } from 'react';
// import { mockDetections } from '../data/mockData';
// import StatusIndicator from '../components/StatusIndicator';
// import { MapPin } from 'lucide-react';

// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';

// // Fix leaflet marker issue
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
//   iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
//   shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
// });

// export default function MapView() {
//   const [selectedDetection, setSelectedDetection] = useState(mockDetections[0]);

//   const [currentLocation, setCurrentLocation] = useState<any>(null);
//   const [locationName, setLocationName] = useState<string>('Fetching...');

//   // ✅ Get LIVE location
//   useEffect(() => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(async (position) => {
//         const lat = position.coords.latitude;
//         const lon = position.coords.longitude;

//         setCurrentLocation({ lat, lon });

//         // 🌍 Get location name
//         try {
//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
//           );
//           const data = await res.json();

//           setLocationName(data.display_name || 'Unknown location');
//         } catch {
//           setLocationName('Location name not found');
//         }
//       });
//     }
//   }, []);

//   return (
//     <div className="space-y-6">

//       {/* Header */}
//       <div>
//         <h1 className="text-black text-2xl font-bold">Map View</h1>
//         <p className="text-gray-500">Wildlife detection hotspots and locations</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//         {/* MAP */}
//         <div className="lg:col-span-2">
//           <div className="bg-white border border-red-500 rounded-lg p-2 h-[600px]">

//             <MapContainer
//               center={[13.0827, 80.2707]} // default Chennai
//               zoom={10}
//               className="w-full h-full rounded-lg"
//             >
//               <TileLayer
//                 attribution="&copy; OpenStreetMap contributors"
//                 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               />

//               {/* Existing detections */}
//               {mockDetections.map((detection) => (
//                 <Marker
//                   key={detection.id}
//                   position={[detection.latitude, detection.longitude]}
//                   eventHandlers={{
//                     click: () => setSelectedDetection(detection),
//                   }}
//                 >
//                   <Popup>
//                     <strong>{detection.animalType}</strong><br />
//                     {detection.location}
//                   </Popup>
//                 </Marker>
//               ))}

//               {/* ✅ USER LIVE LOCATION */}
//               {currentLocation && (
//                 <Marker position={[currentLocation.lat, currentLocation.lon]}>
//                   <Popup>
//                     📍 You are here <br />
//                     {locationName}
//                   </Popup>
//                 </Marker>
//               )}

//             </MapContainer>

//           </div>
//         </div>

//         {/* DETAILS PANEL */}
//         <div className="space-y-4">

//           {/* Selected Detection */}
//           <div className="bg-white border border-red-500 rounded-lg p-6">
//             <h3 className="text-black font-bold text-lg mb-4">Selected Location</h3>

//             {selectedDetection && (
//               <div className="space-y-4">

//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-500">Animal</span>
//                   <span className="text-black font-semibold">
//                     {selectedDetection.animalType}
//                   </span>
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-500">Status</span>
//                   <StatusIndicator severity={selectedDetection.severity} size="sm" />
//                 </div>

//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-500">Confidence</span>
//                   <span className="text-green-600 font-semibold">
//                     {selectedDetection.confidence.toFixed(1)}%
//                   </span>
//                 </div>

//                 <div className="pt-3 border-t border-gray-300">
//                   <div className="flex items-start gap-2">
//                     <MapPin className="w-4 h-4 text-gray-500 mt-1" />
//                     <div>
//                       <p className="text-gray-500 text-sm">Location</p>
//                       <p className="text-black font-medium">
//                         {selectedDetection.location}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="pt-3 border-t border-gray-300">
//                   <p className="text-gray-500 text-sm mb-1">Coordinates</p>
//                   <p className="text-black font-mono text-sm">
//                     {selectedDetection.latitude.toFixed(4)},{" "}
//                     {selectedDetection.longitude.toFixed(4)}
//                   </p>
//                 </div>

//               </div>
//             )}
//           </div>

//           {/* ✅ USER LOCATION PANEL */}
//           <div className="bg-white border border-red-500 rounded-lg p-6">
//             <h3 className="text-black font-bold text-lg mb-4">Your Location</h3>

//             {currentLocation ? (
//               <div className="space-y-2 text-sm">
//                 <p className="text-gray-600">{locationName}</p>

//                 <p className="text-black font-mono">
//                   Lat: {currentLocation.lat.toFixed(4)}
//                 </p>

//                 <p className="text-black font-mono">
//                   Lng: {currentLocation.lon.toFixed(4)}
//                 </p>
//               </div>
//             ) : (
//               <p className="text-gray-500">Fetching location...</p>
//             )}
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }








// import { useState, useEffect } from 'react';
// import { mockDetections } from '../data/mockData';
// import StatusIndicator from '../components/StatusIndicator';
// import { MapPin } from 'lucide-react';

// import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
// import L from 'leaflet';

// // Fix leaflet marker icon issue
// delete (L.Icon.Default.prototype as any)._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
//   iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
//   shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
// });

// export default function MapView() {
//   const [selectedDetection, setSelectedDetection] = useState(mockDetections[0]);

//   const [currentLocation, setCurrentLocation] = useState<any>(null);
//   const [locationName, setLocationName] = useState<string>('Fetching...');

//   // ✅ Get LIVE location
//   useEffect(() => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(async (position) => {
//         const lat = position.coords.latitude;
//         const lon = position.coords.longitude;

//         setCurrentLocation({ lat, lon });

//         try {
//           const res = await fetch(
//             `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
//           );
//           const data = await res.json();
//           setLocationName(data.display_name || 'Unknown location');
//         } catch {
//           setLocationName('Location not found');
//         }
//       });
//     }
//   }, []);

//   return (
//     <div className="space-y-6">

//       {/* Header */}
//       <div>
//         <h1 className="text-black text-2xl font-bold">Map View</h1>
//         <p className="text-gray-500">Wildlife detection hotspots and locations</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//         {/* MAP */}
//         <div className="lg:col-span-2">
//           <div className="bg-white border border-red-500 rounded-lg p-2 h-[600px]">

//             <MapContainer
//               center={[13.0827, 80.2707]}
//               zoom={10}
//               className="w-full h-full rounded-lg"
//             >
//               <TileLayer
//                 attribution="&copy; OpenStreetMap contributors"
//                 url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//               />

//               {/* Detection markers */}
//               {mockDetections.map((detection) => (
//                 <Marker
//                   key={detection.id}
//                   position={[detection.latitude, detection.longitude]}
//                   eventHandlers={{
//                     click: () => setSelectedDetection(detection),
//                   }}
//                 >
//                   <Popup>
//                     <div className="bg-white p-3 rounded-lg border border-red-500 shadow-md text-sm">
//                       <p className="font-bold text-black">{detection.animalType}</p>
//                       <p className="text-gray-600">{detection.location}</p>
//                     </div>
//                   </Popup>
//                 </Marker>
//               ))}

//               {/* ✅ USER LOCATION MARKER WITH CUSTOM POPUP */}
//               {currentLocation && (
//                 <Marker position={[currentLocation.lat, currentLocation.lon]}>
//                   <Popup>
//                     <div className="bg-white p-4 rounded-lg border border-red-500 shadow-lg w-56">

//                       <h3 className="text-black font-bold text-sm mb-2">
//                         📍 Your Location
//                       </h3>

//                       <p className="text-gray-600 text-xs mb-2 break-words">
//                         {locationName}
//                       </p>

//                       <div className="border-t border-gray-300 pt-2 space-y-1 text-xs">
//                         <p className="text-black font-mono">
//                           Lat: {currentLocation.lat.toFixed(4)}
//                         </p>
//                         <p className="text-black font-mono">
//                           Lng: {currentLocation.lon.toFixed(4)}
//                         </p>
//                       </div>

//                     </div>
//                   </Popup>
//                 </Marker>
//               )}

//             </MapContainer>

//           </div>
//         </div>

//         {/* SIDE PANEL */}
//         <div className="space-y-4">

//           <div className="bg-white border border-red-500 rounded-lg p-6">
//             <h3 className="text-black font-bold text-lg mb-4">Selected Location</h3>

//             {selectedDetection && (
//               <div className="space-y-4">

//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Animal</span>
//                   <span className="text-black font-semibold">
//                     Elephant
//                   </span>
//                 </div>

//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Status</span>
//                   <StatusIndicator severity={selectedDetection.severity} size="sm" />
//                 </div>

//                 <div className="flex justify-between">
//                   <span className="text-gray-500">Confidence</span>
//                   <span className="text-green-600 font-semibold">
//                     {selectedDetection.confidence.toFixed(1)}%
//                   </span>
//                 </div>

//                 <div className="pt-3 border-t border-gray-300">
//                   <div className="flex gap-2">
//                     <MapPin className="w-4 h-4 text-gray-500 mt-1" />
//                     <div>
//                       <p className="text-gray-500 text-sm">Location</p>
//                       <p className="text-black font-medium">
//                         {selectedDetection.location}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="pt-3 border-t border-gray-300">
//                   <p className="text-gray-500 text-sm">Coordinates</p>
//                   <p className="text-black font-mono text-sm">
//                     {selectedDetection.latitude.toFixed(4)},{" "}
//                     {selectedDetection.longitude.toFixed(4)}
//                   </p>
//                 </div>

//               </div>
//             )}
//           </div>

//         </div>

//       </div>
//     </div>
//   );
// }









import { useState, useEffect } from 'react';
import { mockDetections } from '../data/mockData';
import StatusIndicator from '../components/StatusIndicator';
import { MapPin } from 'lucide-react';

import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix leaflet marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

export default function MapView() {
  const [selectedDetection, setSelectedDetection] = useState(mockDetections[0]);

  const [currentLocation, setCurrentLocation] = useState<any>(null);
  const [locationName, setLocationName] = useState<string>('Fetching...');

  // ✅ Get LIVE location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        setCurrentLocation({ lat, lon });

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
          );
          const data = await res.json();
          setLocationName(data.display_name || 'Unknown location');
        } catch {
          setLocationName('Location not found');
        }
      });
    }
  }, []);

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-black text-2xl font-bold">Map View</h1>
        <p className="text-gray-500">Wildlife detection hotspots and locations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* MAP */}
        <div className="lg:col-span-2">
          <div className="bg-white border border-red-500 rounded-lg p-2 h-[600px]">

            <MapContainer
              center={[13.0827, 80.2707]}
              zoom={10}
              className="w-full h-full rounded-lg"
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* Detection markers */}
              {mockDetections.map((detection) => (
                <Marker
                  key={detection.id}
                  position={[detection.latitude, detection.longitude]}
                  eventHandlers={{
                    click: () => setSelectedDetection(detection),
                  }}
                >
                  <Popup>
                    <div className="bg-white p-3 rounded-lg border border-red-500 shadow-md text-sm">
                      <p className="font-bold text-black">{detection.animalType}</p>
                      <p className="text-gray-600">{detection.location}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}

              {/* USER LOCATION */}
              {currentLocation && (
                <Marker position={[currentLocation.lat, currentLocation.lon]}>
                  <Popup>
                    <div className="bg-white p-4 rounded-lg border border-red-500 shadow-lg w-56">
                      <h3 className="text-black font-bold text-sm mb-2">
                        📍 Your Location
                      </h3>

                      <p className="text-gray-600 text-xs mb-2 break-words">
                        {locationName}
                      </p>

                      <div className="border-t border-gray-300 pt-2 space-y-1 text-xs">
                        <p className="text-black font-mono">
                          Lat: {currentLocation.lat.toFixed(4)}
                        </p>
                        <p className="text-black font-mono">
                          Lng: {currentLocation.lon.toFixed(4)}
                        </p>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              )}

            </MapContainer>

          </div>
        </div>

        {/* SIDE PANEL */}
        <div className="space-y-4">

          {/* ✅ SELECTED LOCATION CARD (SIMPLIFIED) */}
          <div className="bg-white border border-red-500 rounded-lg p-6">
            <h3 className="text-black font-bold text-lg mb-4">Selected Location</h3>

            {selectedDetection && (
              <div className="space-y-4">

                <div className="flex justify-between">
                  <span className="text-gray-500">Animal</span>
                  <span className="text-black font-semibold">Elephant</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Status</span>
                  <StatusIndicator severity={selectedDetection.severity} size="sm" />
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-500">Confidence</span>
                  <span className="text-green-600 font-semibold">
                    {selectedDetection.confidence.toFixed(1)}%
                  </span>
                </div>

              </div>
            )}
          </div>

          {/* ✅ CURRENT LOCATION CARD (NEW) */}
          <div className="bg-white border border-red-500 rounded-lg p-6">
            <h3 className="text-black font-bold text-lg mb-4">Your Location</h3>

            {currentLocation ? (
              <div className="space-y-2 text-sm">

                <p className="text-gray-600 break-words">{locationName}</p>

                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-black font-mono">
                    {currentLocation.lat.toFixed(4)}, {currentLocation.lon.toFixed(4)}
                  </span>
                </div>

              </div>
            ) : (
              <p className="text-gray-500">Fetching location...</p>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}