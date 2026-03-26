// import { useState, useEffect } from 'react';
// import VideoFeed from '../components/VideoFeed';
// import { Detection } from '../utils/types';
// import { getCurrentDetection } from '../data/mockData';
// import { Eye, EyeOff, Volume2, VolumeX } from 'lucide-react';

// export default function LiveMonitoring() {
//   const [cameras] = useState([
//     { id: 1, name: 'Camera 1 - Highway 101 North', active: true },
//     { id: 2, name: 'Camera 2 - Highway 95 South', active: true },
//     { id: 3, name: 'Camera 3 - Highway 50 East', active: true },
//     { id: 4, name: 'Camera 4 - Highway 20 West', active: true },
//   ]);

//   const [detections, setDetections] = useState<(Detection | null)[]>([
//     null,
//     null,
//     null,
//     null,
//   ]);

//   const [showOverlay, setShowOverlay] = useState(true);
//   const [soundEnabled, setSoundEnabled] = useState(true);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setDetections(
//         cameras.map(() => (Math.random() > 0.5 ? getCurrentDetection() : null))
//       );
//     }, 5000);

//     return () => clearInterval(interval);
//   }, [cameras]);

//   return (
//     <div className="space-y-6">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-white text-2xl font-bold">Live Monitoring</h1>
//           <p className="text-gray-400">Real-time camera feeds from all locations</p>
//         </div>

//         <div className="flex items-center gap-3">
//           <button
//             onClick={() => setShowOverlay(!showOverlay)}
//             className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
//               showOverlay
//                 ? 'bg-green-500/20 border-green-500/30 text-green-400'
//                 : 'bg-gray-800 border-gray-700 text-gray-400'
//             }`}
//           >
//             {showOverlay ? (
//               <>
//                 <Eye className="w-4 h-4" />
//                 <span className="text-sm font-semibold">Overlay ON</span>
//               </>
//             ) : (
//               <>
//                 <EyeOff className="w-4 h-4" />
//                 <span className="text-sm font-semibold">Overlay OFF</span>
//               </>
//             )}
//           </button>

//           <button
//             onClick={() => setSoundEnabled(!soundEnabled)}
//             className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
//               soundEnabled
//                 ? 'bg-green-500/20 border-green-500/30 text-green-400'
//                 : 'bg-gray-800 border-gray-700 text-gray-400'
//             }`}
//           >
//             {soundEnabled ? (
//               <>
//                 <Volume2 className="w-4 h-4" />
//                 <span className="text-sm font-semibold">Sound ON</span>
//               </>
//             ) : (
//               <>
//                 <VolumeX className="w-4 h-4" />
//                 <span className="text-sm font-semibold">Sound OFF</span>
//               </>
//             )}
//           </button>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {cameras.map((camera, index) => (
//           <div
//             key={camera.id}
//             className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4"
//           >
//             <div className="flex items-center justify-between mb-3">
//               <h3 className="text-white font-semibold">{camera.name}</h3>
//               <div className="flex items-center gap-2">
//                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
//                 <span className="text-green-400 text-sm font-semibold">Active</span>
//               </div>
//             </div>
//             <VideoFeed detection={detections[index]} showOverlay={showOverlay} />
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }








import { useState } from 'react';
import VideoFeed from '../components/VideoFeed';
import { Eye, EyeOff, Volume2, VolumeX } from 'lucide-react';

export default function LiveMonitoring() {

  const [cameras] = useState([
    { id: 1, name: 'Camera 1 - Highway 101 North', active: true },
    { id: 2, name: 'Camera 2 - Highway 95 South', active: true },
    { id: 3, name: 'Camera 3 - Highway 50 East', active: true },
    { id: 4, name: 'Camera 4 - Highway 20 West', active: true },
  ]);

  // ❌ REMOVE detections
  const [showOverlay, setShowOverlay] = useState(false); // keep OFF
  const [soundEnabled, setSoundEnabled] = useState(false);

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl font-bold">Live Monitoring</h1>
          <p className="text-gray-400">Real-time camera feeds from all locations</p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3">

          <button
            onClick={() => setShowOverlay(!showOverlay)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
              showOverlay
                ? 'bg-green-500/20 border-green-500/30 text-green-400'
                : 'bg-gray-800 border-gray-700 text-gray-400'
            }`}
          >
            {showOverlay ? (
              <>
                <Eye className="w-4 h-4" />
                <span className="text-sm font-semibold">Overlay ON</span>
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4" />
                <span className="text-sm font-semibold">Overlay OFF</span>
              </>
            )}
          </button>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg border transition-all ${
              soundEnabled
                ? 'bg-green-500/20 border-green-500/30 text-green-400'
                : 'bg-gray-800 border-gray-700 text-gray-400'
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4" />
                <span className="text-sm font-semibold">Sound ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4" />
                <span className="text-sm font-semibold">Sound OFF</span>
              </>
            )}
          </button>

        </div>
      </div>

      {/* Camera Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {cameras.map((camera) => (
          <div
            key={camera.id}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-white font-semibold">{camera.name}</h3>

              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm font-semibold">Active</span>
              </div>
            </div>

            {/* ✅ NO DETECTION PASSED */}
            <VideoFeed detection={null} showOverlay={false} />
          </div>
        ))}
      </div>

    </div>
  );
}





