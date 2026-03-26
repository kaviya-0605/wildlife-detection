// import { useState } from 'react';
// import { mockDetections } from '../data/mockData';
// import { Detection } from '../utils/types';
// import StatusIndicator from '../components/StatusIndicator';
// import { Clock, MapPin } from 'lucide-react';

// export default function History() {
//   const [detections] = useState<Detection[]>(mockDetections);

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-white text-2xl font-bold">Detection History</h1>
//         <p className="text-gray-400">Past wildlife detection records</p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//         {detections.map((detection) => (
//           <div
//             key={detection.id}
//             className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden hover:border-gray-600 transition-all hover:shadow-lg hover:shadow-gray-900/50"
//           >
//             <div className="relative aspect-video bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
//               <img
//                 src="https://images.pexels.com/photos/1327405/pexels-photo-1327405.jpeg?auto=compress&cs=tinysrgb&w=600"
//                 alt="Detection"
//                 className="w-full h-full object-cover opacity-60"
//               />
//               <div className="absolute top-3 right-3">
//                 <StatusIndicator severity={detection.severity} size="sm" />
//               </div>
//             </div>

//             <div className="p-4 space-y-3">
//               <div className="flex items-center justify-between">
//                 <h3 className="text-white font-semibold text-lg">
//                   {getAnimalEmoji(detection.animalType)} {detection.animalType}
//                 </h3>
//                 <span className="text-green-400 font-semibold text-sm">
//                   {detection.confidence.toFixed(1)}%
//                 </span>
//               </div>

//               <div className="space-y-2">
//                 <div className="flex items-center gap-2 text-gray-400 text-sm">
//                   <Clock className="w-4 h-4" />
//                   <span>{detection.timestamp.toLocaleString()}</span>
//                 </div>

//                 <div className="flex items-center gap-2 text-gray-400 text-sm">
//                   <MapPin className="w-4 h-4" />
//                   <span>{detection.location}</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// function getAnimalEmoji(animal: string): string {
//   const emojis: Record<string, string> = {
//     Deer: '🦌',
//     Bear: '🐻',
//     Fox: '🦊',
//     Elephant: '🐘',
//     Rabbit: '🐰',
//     Coyote: '🐺',
//   };
//   return emojis[animal] || '🐾';
// }






// import { useState } from 'react';
// import { mockDetections } from '../data/mockData';
// import { Detection } from '../utils/types';
// import StatusIndicator from '../components/StatusIndicator';
// import { Clock, MapPin } from 'lucide-react';

// export default function History() {
//   // ✅ Only store Elephant detections
//   const [detections] = useState<Detection[]>(
//     mockDetections.filter(d => d.animalType === "Elephant")
//   );

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-white text-2xl font-bold">Elephant Detection History</h1>
//         <p className="text-gray-400">Only elephant detection records</p>
//       </div>

//       {/* ✅ Show message if no elephants */}
//       {detections.length === 0 ? (
//         <p className="text-gray-400">No elephant detections found</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {detections.map((detection) => (
//             <div
//               key={detection.id}
//               className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg overflow-hidden hover:border-gray-600 transition-all hover:shadow-lg hover:shadow-gray-900/50"
//             >
//               <div className="relative aspect-video bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
//                 <img
//                   src="https://images.pexels.com/photos/1327405/pexels-photo-1327405.jpeg?auto=compress&cs=tinysrgb&w=600"
//                   alt="Detection"
//                   className="w-full h-full object-cover opacity-60"
//                 />
//                 <div className="absolute top-3 right-3">
//                   <StatusIndicator severity={detection.severity} size="sm" />
//                 </div>
//               </div>

//               <div className="p-4 space-y-3">
//                 <div className="flex items-center justify-between">
//                   <h3 className="text-white font-semibold text-lg">
//                     {getAnimalEmoji(detection.animalType)} {detection.animalType}
//                   </h3>
//                   <span className="text-green-400 font-semibold text-sm">
//                     {detection.confidence.toFixed(1)}%
//                   </span>
//                 </div>

//                 <div className="space-y-2">
//                   <div className="flex items-center gap-2 text-gray-400 text-sm">
//                     <Clock className="w-4 h-4" />
//                     <span>{detection.timestamp.toLocaleString()}</span>
//                   </div>

//                   <div className="flex items-center gap-2 text-gray-400 text-sm">
//                     <MapPin className="w-4 h-4" />
//                     <span>{detection.location}</span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

// function getAnimalEmoji(animal: string): string {
//   const emojis: Record<string, string> = {
//     Elephant: '🐘',
//   };
//   return emojis[animal] || '🐾';
// }








// import { useEffect, useState } from 'react';

// export default function History() {
//   const [detections, setDetections] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:5000/clips")
//       .then(res => res.json())
//       .then(data => setDetections(data));
//   }, []);

//   return (
//     <div className="space-y-6">
//       <h1 className="text-white text-2xl font-bold">
//         Elephant Detection History
//       </h1>

//       {detections.length === 0 ? (
//         <p>No detections</p>
//       ) : (
//         <div className="grid grid-cols-3 gap-4">
//           {detections.map((d: any) => (
//             <div key={d._id} className="bg-gray-800 p-4 rounded">

//               {/* 🎥 VIDEO */}
//               <video controls className="w-full">
//                 <source src={d.videoUrl} />
//               </video>

//               <p className="text-white mt-2">🐘 Elephant</p>
//               <p className="text-gray-400 text-sm">
//                 {new Date(d.createdAt).toLocaleString()}
//               </p>

//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }








// import { useEffect, useState } from 'react';

// export default function History() {
//   const [detections, setDetections] = useState([]);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/clips");
//         const data = await res.json();
//         setDetections(data);
//       } catch (err) {
//         console.error("Fetch error:", err);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <div className="space-y-6">

//       {/* 🔥 LEFT HEADING */}
//       <div className="flex justify-start">
//         <h1 className="text-white text-2xl font-bold">
//           Detection Details
//         </h1>
//       </div>

//       {detections.length === 0 ? (
//         <p className="text-gray-400">No detections</p>
//       ) : (
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {detections.map((d: any) => (
//             <div key={d._id} className="bg-gray-800 p-4 rounded-lg shadow">

//               {/* 🎥 VIDEO */}
//               <video
//                 src={d.videoUrl}
//                 controls
//                 className="w-full rounded-lg"
//               />

//               <p className="text-white mt-2 font-semibold">
//                 🐘 Elephant
//               </p>

//               <p className="text-gray-400 text-sm">
//                 {new Date(d.createdAt).toLocaleString()}
//               </p>

//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }





import { useEffect, useState } from "react";

export default function History() {
  const [detections, setDetections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/clips");
        const data = await res.json();
        setDetections(data);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6 p-4">

      {/* 🔥 LEFT HEADING */}
      <div className="flex justify-start">
        <h1 className="text-black text-2xl font-bold">
          Detection Details
        </h1>
      </div>

      {/* ⏳ LOADING */}
      {loading && (
        <p className="text-gray-400">Loading detections...</p>
      )}

      {/* ❌ NO DATA */}
      {!loading && detections.length === 0 && (
        <p className="text-gray-400">No detections found</p>
      )}

      {/* ✅ DATA GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {detections.map((d) => (
          <div
            key={d._id}
            className="bg-gray-800 p-4 rounded-lg shadow hover:scale-105 transition"
          >

            {/* 🎥 VIDEO FIXED */}
            <video
              controls
              className="w-full rounded-lg bg-black"
            >
              <source src={d.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* 🐘 LABEL */}
            <p className="text-white mt-2 font-semibold text-lg">
              🐘 Elephant
            </p>

            {/* 🕒 TIME */}
            <p className="text-gray-400 text-sm">
              {new Date(d.createdAt).toLocaleString()}
            </p>

          </div>
        ))}
      </div>
    </div>
  );
}