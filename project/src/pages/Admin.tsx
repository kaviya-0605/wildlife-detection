// import { Download, FileText, Database } from 'lucide-react';

// export default function Admin() {
//   const logs = [
//     {
//       id: 1,
//       timestamp: new Date(),
//       action: 'System Startup',
//       user: 'System',
//       status: 'Success',
//     },
//     {
//       id: 2,
//       timestamp: new Date(Date.now() - 3600000),
//       action: 'Camera 1 Connected',
//       user: 'System',
//       status: 'Success',
//     },
//     {
//       id: 3,
//       timestamp: new Date(Date.now() - 7200000),
//       action: 'Detection Algorithm Updated',
//       user: 'Admin',
//       status: 'Success',
//     },
//     {
//       id: 4,
//       timestamp: new Date(Date.now() - 10800000),
//       action: 'Database Backup',
//       user: 'System',
//       status: 'Success',
//     },
//   ];

//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-black text-2xl font-bold">Admin Panel</h1>
//         <p className="text-gray-600">System management and logs</p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <button className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-6 hover:border-green-500/50 transition-all text-left">
//           <Download className="w-8 h-8 text-green-600 mb-3" />
//           <h3 className="text-black font-bold mb-1">Export CSV</h3>
//           <p className="text-gray-600 text-sm">Download detection data as CSV</p>
//         </button>

//         <button className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg p-6 hover:border-blue-500/50 transition-all text-left">
//           <FileText className="w-8 h-8 text-blue-400 mb-3" />
//           <h3 className="text-black font-bold mb-1">Generate PDF Report</h3>
//           <p className="text-gray-600 text-sm">Create comprehensive PDF report</p>
//         </button>

//         <button className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-6 hover:border-purple-500/50 transition-all text-left">
//           <Database className="w-8 h-8 text-purple-400 mb-3" />
//           <h3 className="text-black font-bold mb-1">Backup Database</h3>
//           <p className="text-gray-600 text-sm">Create system backup</p>
//         </button>
//       </div>

//       <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
//         <h3 className="text-black font-bold text-lg mb-4">System Logs</h3>

//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="border-b border-gray-400">
//                 <th className="text-left text-black font-semibold py-3 px-4">
//                   Timestamp
//                 </th>
//                 <th className="text-left text-black font-semibold py-3 px-4">
//                   Action
//                 </th>
//                 <th className="text-left text-black font-semibold py-3 px-4">
//                   User
//                 </th>
//                 <th className="text-left text-black font-semibold py-3 px-4">
//                   Status
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               {logs.map((log) => (
//                 <tr
//                   key={log.id}
//                   className="border-b border-gray-100/20 hover:bg-gray-700/30 transition-colors"
//                 >
//                   <td className="py-3 px-4 text-gray-800 text-sm font-mono">
//                     {log.timestamp.toLocaleString()}
//                   </td>
//                   <td className="py-3 px-4 text-white">{log.action}</td>
//                   <td className="py-3 px-4 text-gray-600">{log.user}</td>
//                   <td className="py-3 px-4">
//                     <span className="inline-flex items-center gap-1 bg-red-500/20 text-red-600 px-2 py-1 rounded text-sm font-semibold">
//                       {log.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
//           <h3 className="text-black font-bold text-lg mb-4">System Status</h3>
//           <div className="space-y-3">
//             <div className="flex items-center justify-between">
//               <span className="text-gray-800">CPU Usage</span>
//               <span className="text-green-800 font-semibold">23%</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-gray-800">Memory Usage</span>
//               <span className="text-green-800 font-semibold">45%</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-gray-800">Storage</span>
//               <span className="text-green-800 font-semibold">67% Used</span>
//             </div>
//             <div className="flex items-center justify-between">
//               <span className="text-gray-800">Uptime</span>
//               <span className="text-green-800 font-semibold">99.8%</span>
//             </div>
//           </div>
//         </div>

//         <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
//           <h3 className="text-white font-bold text-lg mb-4">Quick Actions</h3>
//           <div className="space-y-6">
//             <button className="w-full bg-gray-900 hover:bg-gray-800 border border-gray-700 text-white py-3 rounded-lg transition-colors">
//               Restart System
//             </button>
//             <button className="w-full bg-gray-900 hover:bg-gray-800 border border-gray-700 text-white py-3 rounded-lg transition-colors">
//               Clear Cache
//             </button>
//             <button className="w-full bg-gray-900 hover:bg-gray-800 border border-gray-700 text-white py-3 rounded-lg transition-colors">
//               Reset Settings
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }










import { Download, FileText, Database } from "lucide-react";
import { useEffect, useState } from "react";

export default function Admin() {
  const [logs, setLogs] = useState<any[]>([]);

  /* 🔥 OPTIONAL: Fetch real logs (you can connect later) */
  useEffect(() => {
    const mockLogs = [
      {
        id: 1,
        timestamp: new Date(),
        action: "System Startup",
        user: "System",
        status: "Success",
      },
      {
        id: 2,
        timestamp: new Date(Date.now() - 3600000),
        action: "Camera 1 Connected",
        user: "System",
        status: "Success",
      },
      {
        id: 3,
        timestamp: new Date(Date.now() - 7200000),
        action: "Detection Triggered",
        user: "AI Model",
        status: "Success",
      },
      {
        id: 4,
        timestamp: new Date(Date.now() - 10800000),
        action: "Database Sync",
        user: "System",
        status: "Success",
      },
    ];

    setLogs(mockLogs);
  }, []);

  return (
    <div className="space-y-6 p-6 bg-black min-h-screen rounded-xl">
      {/* HEADER */}
      <div>
        <h1 className="text-white text-2xl font-bold">Admin Panel</h1>
        <p className="text-gray-400">System management & reports</p>
      </div>

      {/* 🔥 ACTION BUTTONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* CSV */}
        <button
          onClick={() =>
            window.open("http://localhost:5000/export/csv")
          }
          className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-6 hover:border-green-400 hover:scale-105 transition-all text-left"
        >
          <Download className="w-8 h-8 text-green-400 mb-3" />
          <h3 className="text-white font-bold mb-1">Export CSV</h3>
          <p className="text-gray-400 text-sm">
            Download all detections as CSV
          </p>
        </button>

        {/* PDF */}
        <button
          onClick={() =>
            window.open("http://localhost:5000/export/pdf")
          }
          className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg p-6 hover:border-blue-400 hover:scale-105 transition-all text-left"
        >
          <FileText className="w-8 h-8 text-blue-400 mb-3" />
          <h3 className="text-white font-bold mb-1">
            Generate PDF Report
          </h3>
          <p className="text-gray-400 text-sm">
            Export detections as PDF
          </p>
        </button>

        {/* BACKUP */}
        <button className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-6 hover:border-purple-400 hover:scale-105 transition-all text-left">
          <Database className="w-8 h-8 text-purple-400 mb-3" />
          <h3 className="text-white font-bold mb-1">
            Backup Database
          </h3>
          <p className="text-gray-400 text-sm">
            Secure system backup
          </p>
        </button>
      </div>

      {/* 🔥 SYSTEM LOGS */}
      <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
        <h3 className="text-white font-bold text-lg mb-4">
          System Logs
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700 text-gray-400 text-sm">
                <th className="text-left py-3 px-4">Timestamp</th>
                <th className="text-left py-3 px-4">Action</th>
                <th className="text-left py-3 px-4">User</th>
                <th className="text-left py-3 px-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {logs.map((log) => (
                <tr
                  key={log.id}
                  className="border-b border-gray-800 hover:bg-gray-800 transition"
                >
                  <td className="py-3 px-4 text-gray-400 text-sm">
                    {log.timestamp.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-white">
                    {log.action}
                  </td>
                  <td className="py-3 px-4 text-gray-400">
                    {log.user}
                  </td>
                  <td className="py-3 px-4">
                    <span className="bg-green-500/20 text-green-400 px-2 py-1 rounded text-sm">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 🔥 SYSTEM STATUS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* STATUS */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h3 className="text-white font-bold text-lg mb-4">
            System Status
          </h3>

          <div className="space-y-3">
            <StatusItem label="CPU Usage" value="23%" />
            <StatusItem label="Memory Usage" value="45%" />
            <StatusItem label="Storage" value="67% Used" />
            <StatusItem label="Uptime" value="99.8%" />
          </div>
        </div>

        {/* QUICK ACTIONS */}
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h3 className="text-white font-bold text-lg mb-4">
            Quick Actions
          </h3>

          <div className="space-y-3">
            <ActionButton label="Restart System" />
            <ActionButton label="Clear Cache" />
            <ActionButton label="Reset Settings" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ✅ STATUS ITEM */
function StatusItem({ label, value }: any) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-gray-400">{label}</span>
      <span className="text-green-400 font-semibold">{value}</span>
    </div>
  );
}

/* ✅ ACTION BUTTON */
function ActionButton({ label }: any) {
  return (
    <button className="w-full bg-gray-800 hover:bg-gray-700 border border-gray-600 text-white py-3 rounded-lg transition">
      {label}
    </button>
  );
}