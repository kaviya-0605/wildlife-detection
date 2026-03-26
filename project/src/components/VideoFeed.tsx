// import { useEffect, useState } from 'react';
// import { Detection } from '../utils/types';

// interface VideoFeedProps {
//   detection?: Detection | null;
//   showOverlay?: boolean;
//   className?: string;
// }

// export default function VideoFeed({
//   detection,
//   showOverlay = true,
//   className = '',
// }: VideoFeedProps) {
//   const [boxPosition, setBoxPosition] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     if (detection) {
//       setBoxPosition({
//         x: Math.random() * 60 + 10,
//         y: Math.random() * 60 + 10,
//       });
//     }
//   }, [detection]);

//   return (
//     <div
//       className={`relative bg-gray-950 rounded-lg overflow-hidden border border-gray-800 ${className}`}
//     >
//       <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-red-500/30">
//         <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
//         <span className="text-red-400 text-sm font-semibold">LIVE</span>
//       </div>

//       <div className="absolute top-3 right-3 z-10 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-700">
//         <span className="text-gray-300 text-xs font-mono">
//           {new Date().toLocaleTimeString()}
//         </span>
//       </div>

//       <div className="aspect-video bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative">
//         <img
//           src="https://images.pexels.com/photos/1327405/pexels-photo-1327405.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
//           alt="Highway View"
//           className="w-full h-full object-cover opacity-70"
//         />

//         {showOverlay && detection && (
//           <div
//             className="absolute border-2 border-red-500 animate-pulse"
//             style={{
//               left: `${boxPosition.x}%`,
//               top: `${boxPosition.y}%`,
//               width: '20%',
//               height: '25%',
//             }}
//           >
//             <div className="absolute -top-8 left-0 bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
//               {detection.animalType} {detection.confidence.toFixed(1)}%
//             </div>
//           </div>
//         )}
//       </div>

//       <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
//         <div className="text-gray-300 text-sm">
//           <p className="font-semibold">Camera: Highway 101 North - Mile 45</p>
//           <p className="text-gray-400 text-xs">Resolution: 1920x1080 @ 30fps</p>
//         </div>
//       </div>
//     </div>
//   );
// }










import { useEffect, useRef, useState } from "react";
import { Detection } from "../utils/types";

interface VideoFeedProps {
  detection?: Detection | null;
  showOverlay?: boolean;
  className?: string;
}

export default function VideoFeed({
  detection,
  showOverlay = true,
  className = "",
}: VideoFeedProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [boxPosition, setBoxPosition] = useState({ x: 30, y: 30 });

  // 🎥 Start webcam
  useEffect(() => {
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera access denied:", err);
      }
    };

    startCamera();
  }, []);

  // 📦 Random bounding box (demo purpose)
  useEffect(() => {
    if (detection) {
      setBoxPosition({
        x: Math.random() * 60 + 10,
        y: Math.random() * 60 + 10,
      });
    }
  }, [detection]);

  return (
    <div
      className={`relative bg-gray-950 rounded-lg overflow-hidden border border-gray-800 ${className}`}
    >
      {/* 🔴 LIVE Badge */}
      <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-red-500/30">
        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
        <span className="text-red-400 text-sm font-semibold">LIVE</span>
      </div>

      {/* ⏱ Time */}
      <div className="absolute top-3 right-3 z-10 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-gray-700">
        <span className="text-gray-300 text-xs font-mono">
          {new Date().toLocaleTimeString()}
        </span>
      </div>

      {/* 🎥 Webcam Feed */}
      <div className="aspect-video relative">
        <video
          ref={videoRef}
          autoPlay
          muted
          className="w-full h-full object-cover opacity-90"
        />

        {/* 📦 Detection Box */}
        {showOverlay && detection && (
          <div
            className="absolute border-2 border-red-500 animate-pulse"
            style={{
              left: `${boxPosition.x}%`,
              top: `${boxPosition.y}%`,
              width: "20%",
              height: "25%",
            }}
          >
            <div className="absolute -top-8 left-0 bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
              🐘 Elephant {detection.confidence.toFixed(1)}%
            </div>
          </div>
        )}
      </div>

      {/* 📍 Footer Info */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <div className="text-gray-300 text-sm">
          <p className="font-semibold">
            Camera: Highway Zone A (Live Webcam)
          </p>
          <p className="text-gray-400 text-xs">
            Resolution: Auto (Webcam Stream)
          </p>
        </div>
      </div>
    </div>
  );
}
