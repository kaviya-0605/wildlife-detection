
// import { useEffect, useState } from "react";
// import VideoFeed from "../components/VideoFeed";
// import StatusIndicator from "../components/StatusIndicator";
// import AlertCard from "../components/AlertCard";
// import { Detection, Alert } from "../utils/types";
// import { getCurrentDetection, mockAlerts } from "../data/mockData";
// import {
//   AlertTriangle,
//   Activity,
//   TrendingUp,
//   MapPin,
//   Camera,
//   Clock,
// } from "lucide-react";

// export default function Dashboard() {
//   const [currentDetection, setCurrentDetection] = useState<Detection | null>(
//     null,
//   );
//   const [recentAlerts] = useState<Alert[]>(mockAlerts.slice(0, 3));
//   const [currentTime, setCurrentTime] = useState(new Date());

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentDetection(getCurrentDetection());
//       setCurrentTime(new Date());
//     }, 5000);

//     setCurrentDetection(getCurrentDetection());

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="max-w-8xl mx-auto">
//       {/* Header Section */}
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold text-white">
//           Wildlife Highway Alert
//         </h1>
//         <p className="text-gray-400 text-sm mt-1">
//           Real-time Monitoring System
//         </p>
//       </div>

//       {/* Danger Alert Banner */}
//       {currentDetection?.severity === "danger" && (
//         <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 border-2 border-red-500 rounded-lg p-3 animate-pulse mb-6">
//           <div className="flex items-center gap-2">
//             <AlertTriangle className="w-5 h-5 text-red-500" />
//             <div>
//               <h3 className="text-red-400 font-bold text-sm">
//                 ⚠️ Animal Crossing Ahead
//               </h3>
//               <p className="text-red-300 text-xs">
//                 {currentDetection.animalType} detected on{" "}
//                 {currentDetection.location}
//               </p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Two Column Layout */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
//         {/* Left Column - Live Feed (7 columns) */}
//         <div className="lg:col-span-7 space-y-5">
//           {/* Live Feed Card */}
//           <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-5">
//             <div className="flex items-center justify-between mb-3">
//               <div className="flex items-center gap-2">
//                 <Camera className="w-4 h-4 text-green-400" />
//                 <h2 className="text-white font-semibold text-lg">Live Feed</h2>
//               </div>
//               {currentDetection && (
//                 <StatusIndicator severity={currentDetection.severity} />
//               )}
//             </div>
//             <VideoFeed detection={currentDetection} />

//             {/* Detection Overlay if active */}
//             {currentDetection && (
//               <div className="mt-3 flex items-center justify-between bg-gray-900/50 rounded-lg p-2 border border-gray-700">
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
//                     <span className="text-green-400 text-sm">🦊</span>
//                   </div>
//                   <div>
//                     <p className="text-white text-sm font-semibold">
//                       {currentDetection.animalType}
//                     </p>
//                     <p className="text-green-400 text-xs">
//                       {currentDetection.confidence.toFixed(1)}% confidence
//                     </p>
//                   </div>
//                 </div>
//                 <div className="text-right">
//                   <p className="text-gray-400 text-xs">Detected at</p>
//                   <p className="text-white text-xs">
//                     {currentDetection.timestamp.toLocaleTimeString()}
//                   </p>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Stats Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <StatCard
//               icon={<Activity className="w-4 h-4" />}
//               label="Active Cameras"
//               value="12"
//               color="green"
//             />
//             <StatCard
//               icon={<AlertTriangle className="w-4 h-4" />}
//               label="Alerts Today"
//               value="28"
//               color="yellow"
//             />
//             <StatCard
//               icon={<TrendingUp className="w-4 h-4" />}
//               label="Detections"
//               value="156"
//               color="blue"
//             />
//           </div>
//         </div>

//         {/* Right Column - Status and Alerts (5 columns) */}
//         <div className="lg:col-span-5 space-y-5">
//           {/* Current Status Card */}
//           <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-5">
//             <div className="flex items-center justify-between mb-3">
//               <h3 className="text-white font-semibold text-lg">
//                 Current Status
//               </h3>
//               <Clock className="w-4 h-4 text-gray-400" />
//             </div>

//             {currentDetection ? (
//               <div className="space-y-3">
//                 <div className="flex items-center justify-between pb-2 border-b border-gray-700">
//                   <span className="text-gray-400 text-sm">Animal Type</span>
//                   <div className="flex items-center gap-2">
//                     <span className="text-white font-semibold">
//                       {currentDetection.animalType}
//                     </span>
//                     <span className="text-xs text-gray-500">detected</span>
//                   </div>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-400 text-sm">Confidence</span>
//                   <div className="flex items-center gap-2">
//                     <div className="w-20 h-1.5 bg-gray-700 rounded-full overflow-hidden">
//                       <div
//                         className="h-full bg-green-500 rounded-full"
//                         style={{ width: `${currentDetection.confidence}%` }}
//                       />
//                     </div>
//                     <span className="text-green-400 text-sm font-semibold">
//                       {currentDetection.confidence.toFixed(1)}%
//                     </span>
//                   </div>
//                 </div>
//                 <div className="flex items-center justify-between">
//                   <span className="text-gray-400 text-sm">Time</span>
//                   <span className="text-white text-sm">
//                     {currentDetection.timestamp.toLocaleTimeString()}
//                   </span>
//                 </div>
//                 <div className="pt-2 mt-1 border-t border-gray-700">
//                   <div className="flex items-start gap-2">
//                     <MapPin className="w-3 h-3 text-gray-400 mt-0.5" />
//                     <div>
//                       <p className="text-gray-400 text-xs">Location</p>
//                       <p className="text-white text-sm font-medium">
//                         {currentDetection.location}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ) : (
//               <div className="text-center py-6">
//                 <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
//                   <Activity className="w-6 h-6 text-green-500" />
//                 </div>
//                 <p className="text-gray-400 text-sm">No active detections</p>
//                 <p className="text-green-400 text-xs mt-1">All clear</p>
//               </div>
//             )}
//           </div>

//           {/* Recent Alerts Card */}
//           <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-5">
//             <h3 className="text-white font-semibold text-lg mb-3">
//               Recent Alerts
//             </h3>
//             <div className="space-y-2">
//               {recentAlerts.map((alert) => (
//                 <AlertCard key={alert.id} alert={alert} />
//               ))}
//             </div>
//           </div>

//           {/* System Status Card */}
//           <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-3">
//             <div className="flex items-center gap-2 mb-1">
//               <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
//               <span className="text-green-400 text-xs font-semibold">
//                 System Active
//               </span>
//             </div>
//             <p className="text-gray-400 text-xs">All cameras operational</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// interface StatCardProps {
//   icon: React.ReactNode;
//   label: string;
//   value: string;
//   color: "green" | "yellow" | "blue";
// }

// function StatCard({ icon, label, value, color }: StatCardProps) {
//   const colorConfig = {
//     green:
//       "from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400",
//     yellow:
//       "from-yellow-500/20 to-amber-500/20 border-yellow-500/30 text-yellow-400",
//     blue: "from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400",
//   };

//   return (
//     <div
//       className={`bg-gradient-to-br ${colorConfig[color]} border rounded-lg p-3 transition-all duration-300 hover:scale-105 cursor-pointer`}
//     >
//       <div className="flex items-center gap-2 mb-1">
//         {icon}
//         <span className="text-gray-300 text-xs">{label}</span>
//       </div>
//       <p className="text-xl font-bold text-white">{value}</p>
//     </div>
//   );
// }












// import { useEffect, useState } from "react";
// import VideoFeed from "../components/VideoFeed";
// import StatusIndicator from "../components/StatusIndicator";
// import AlertCard from "../components/AlertCard";
// import { Detection, Alert } from "../utils/types";
// import { mockAlerts } from "../data/mockData";
// import {
//   AlertTriangle,
//   Activity,
//   TrendingUp,
//   MapPin,
//   Camera,
//   Clock,
// } from "lucide-react";

// export default function Dashboard() {
//   const [currentTime, setCurrentTime] = useState(new Date());

//   // ✅ Only Elephant alerts
//   const [recentAlerts] = useState<Alert[]>(
//     mockAlerts
//       .filter((alert) => alert.animalType === "Elephant")
//       .slice(0, 3)
//   );

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrentTime(new Date());
//     }, 1000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="max-w-8xl mx-auto">
//       {/* Header */}
//       <div className="mb-6">
//         <h1 className="text-2xl font-bold text-white">
//           Wildlife Highway Alert
//         </h1>
//         <p className="text-gray-400 text-sm mt-1">
//           Real-time Monitoring System
//         </p>
//       </div>

//       {/* 🚨 Danger Banner (STATIC Elephant) */}
//       <div className="bg-gradient-to-r from-red-500/20 to-red-600/20 border-2 border-red-500 rounded-lg p-3 animate-pulse mb-6">
//         <div className="flex items-center gap-2">
//           <AlertTriangle className="w-5 h-5 text-red-500" />
//           <div>
//             <h3 className="text-red-400 font-bold text-sm">
//               ⚠️ Elephant Crossing Ahead
//             </h3>
//             <p className="text-red-300 text-xs">
//               Elephant detected on Highway Zone A
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Layout */}
//       <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
//         {/* LEFT */}
//         <div className="lg:col-span-7 space-y-5">
//           {/* Live Feed */}
//           <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-5">
//             <div className="flex items-center justify-between mb-3">
//               <div className="flex items-center gap-2">
//                 <Camera className="w-4 h-4 text-green-400" />
//                 <h2 className="text-white font-semibold text-lg">
//                   Live Feed
//                 </h2>
//               </div>

//               {/* Always danger */}
//               <StatusIndicator severity="danger" />
//             </div>

//             {/* ✅ Webcam Feed */}
//             <VideoFeed />

//             {/* Elephant Info */}
//             <div className="mt-3 flex items-center justify-between bg-gray-900/50 rounded-lg p-2 border border-gray-700">
//               <div className="flex items-center gap-2">
//                 <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
//                   <span className="text-green-400 text-sm">🐘</span>
//                 </div>
//                 <div>
//                   <p className="text-white text-sm font-semibold">
//                     Elephant
//                   </p>
//                   <p className="text-green-400 text-xs">
//                     92% confidence
//                   </p>
//                 </div>
//               </div>

//               <div className="text-right">
//                 <p className="text-gray-400 text-xs">Detected at</p>
//                 <p className="text-white text-xs">
//                   {currentTime.toLocaleTimeString()}
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Stats */}
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             <StatCard
//               icon={<Activity className="w-4 h-4" />}
//               label="Active Cameras"
//               value="12"
//               color="green"
//             />
//             <StatCard
//               icon={<AlertTriangle className="w-4 h-4" />}
//               label="Elephant Alerts"
//               value="28"
//               color="yellow"
//             />
//             <StatCard
//               icon={<TrendingUp className="w-4 h-4" />}
//               label="Detections"
//               value="156"
//               color="blue"
//             />
//           </div>
//         </div>

//         {/* RIGHT */}
//         <div className="lg:col-span-5 space-y-5">
//           {/* ✅ FIXED Current Status */}
//           <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-5">
//             <div className="flex items-center justify-between mb-3">
//               <h3 className="text-white font-semibold text-lg">
//                 Current Status
//               </h3>
//               <Clock className="w-4 h-4 text-gray-400" />
//             </div>

//             <div className="space-y-3">
//               <div className="flex items-center justify-between pb-2 border-b border-gray-700">
//                 <span className="text-gray-400 text-sm">Animal Type</span>
//                 <span className="text-white font-semibold">
//                   🐘 Elephant
//                 </span>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-gray-400 text-sm">Confidence</span>
//                 <span className="text-green-400 font-semibold">
//                   92%
//                 </span>
//               </div>

//               <div className="flex items-center justify-between">
//                 <span className="text-gray-400 text-sm">Time</span>
//                 <span className="text-white text-sm">
//                   {currentTime.toLocaleTimeString()}
//                 </span>
//               </div>

//               <div className="pt-2 border-t border-gray-700">
//                 <div className="flex items-start gap-2">
//                   <MapPin className="w-3 h-3 text-gray-400 mt-1" />
//                   <div>
//                     <p className="text-gray-400 text-xs">Location</p>
//                     <p className="text-white text-sm font-medium">
//                       Highway Zone A
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Alerts */}
//           <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-5">
//             <h3 className="text-white font-semibold text-lg mb-3">
//               Elephant Alerts
//             </h3>

//             <div className="space-y-2">
//               {recentAlerts.map((alert) => (
//                 <AlertCard key={alert.id} alert={alert} />
//               ))}
//             </div>
//           </div>

//           {/* System */}
//           <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
//             <div className="flex items-center gap-2 mb-1">
//               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
//               <span className="text-green-400 text-xs font-semibold">
//                 System Active
//               </span>
//             </div>
//             <p className="text-gray-400 text-xs">
//               All cameras operational
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* Stat Card */
// function StatCard({ icon, label, value, color }: any) {
//   const colorConfig: any = {
//     green:
//       "from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400",
//     yellow:
//       "from-yellow-500/20 to-amber-500/20 border-yellow-500/30 text-yellow-400",
//     blue:
//       "from-blue-500/20 to-cyan-500/20 border-blue-500/30 text-blue-400",
//   };

//   return (
//     <div
//       className={`bg-gradient-to-br ${colorConfig[color]} border rounded-lg p-3 hover:scale-105 transition`}
//     >
//       <div className="flex items-center gap-2 mb-1">
//         {icon}
//         <span className="text-gray-300 text-xs">{label}</span>
//       </div>
//       <p className="text-xl font-bold text-white">{value}</p>
//     </div>
//   );
// }









import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import VideoFeed from "../components/VideoFeed";
import StatusIndicator from "../components/StatusIndicator";
import AlertCard from "../components/AlertCard";
import { mockAlerts } from "../data/mockData";
import {
  AlertTriangle,
  Activity,
  TrendingUp,
  MapPin,
  Camera,
  Clock,
} from "lucide-react";

export default function Dashboard() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [alertMsg, setAlertMsg] = useState("");

  const [recentAlerts] = useState(
    mockAlerts
      .filter((alert) => alert.animalType === "Elephant")
      .slice(0, 3)
  );

  /* 🔥 SOCKET CONNECTION */
  useEffect(() => {
    const socket = io("http://localhost:5000");

    socket.on("elephantAlert", (data) => {
      setAlertMsg(data.message);

      // Auto remove after 5 sec
      setTimeout(() => setAlertMsg(""), 5000);
    });

    return () => socket.disconnect();
  }, []);

  /* ⏱ Clock */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-8xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-black">
          Wildlife Highway Alert
        </h1>
        <p className="text-gray-400 text-sm mt-1">
          Real-time Monitoring System
        </p>
      </div>

      {/* 🚨 LIVE ALERT */}
      {alertMsg && (
        <div className="bg-red-600 border-2 border-red-500 rounded-lg p-3 animate-pulse mb-6">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-white" />
            <h3 className="text-white font-bold text-sm">
              {alertMsg}
            </h3>
          </div>
        </div>
      )}

      {/* Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT */}
        <div className="lg:col-span-7 space-y-5">
          {/* Live Feed */}
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Camera className="w-4 h-4 text-green-400" />
                <h2 className="text-white font-semibold text-lg">
                  Live Feed
                </h2>
              </div>

              <StatusIndicator severity="danger" />
            </div>

            <VideoFeed />

            {/* Info */}
            <div className="mt-3 flex items-center justify-between bg-gray-900/50 rounded-lg p-2 border border-gray-700">
              <div className="flex items-center gap-2">
                <span className="text-green-400">🐘 Elephant</span>
              </div>

              <div className="text-white text-xs">
                {currentTime.toLocaleTimeString()}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <StatCard icon={<Activity />} label="Cameras" value="12" />
            <StatCard icon={<AlertTriangle />} label="Alerts" value="28" />
            <StatCard icon={<TrendingUp />} label="Detections" value="156" />
          </div>
        </div>

        {/* RIGHT */}
        <div className="lg:col-span-5 space-y-5">
          {/* Status */}
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-5">
            <h3 className="text-white font-semibold mb-3">Current Status</h3>

            <p className="text-gray-400 text-sm">Animal: 🐘 Elephant</p>
            <p className="text-gray-400 text-sm">
              Time: {currentTime.toLocaleTimeString()}
            </p>
            <p className="text-gray-400 text-sm">
              Location: Highway Zone A
            </p>
          </div>

          {/* Alerts */}
          <div className="bg-gray-800 border border-gray-700 rounded-lg p-5">
            <h3 className="text-white font-semibold mb-3">
              Elephant Alerts
            </h3>

            {recentAlerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* Stat Card */
function StatCard({ icon, label, value }: any) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg p-3">
      <div className="flex items-center gap-2 text-gray-400 text-sm">
        {icon}
        {label}
      </div>
      <p className="text-white text-xl font-bold">{value}</p>
    </div>
  );
}