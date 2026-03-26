// import ChartCard from '../components/ChartCard';
// import { mockAnalyticsData, mockAnimalCounts } from '../data/mockData';
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   PieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from 'recharts';
// import { BarChart3, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';

// const COLORS = ['#22c55e', '#facc15', '#ef4444', '#3b82f6', '#a855f7', '#ec4899'];

// export default function Analytics() {
//   return (
//     <div className="space-y-6">
//       <div>
//         <h1 className="text-white text-2xl font-bold">Analytics Dashboard</h1>
//         <p className="text-gray-400">Detection trends and insights</p>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <StatCard label="Total Detections" value="156" change="+12%" />
//         <StatCard label="Active Alerts" value="28" change="+5%" />
//         <StatCard label="Cameras Online" value="12/12" change="100%" />
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         <ChartCard title="Detections Per Day" icon={<BarChart3 className="w-5 h-5" />}>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={mockAnalyticsData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
//               <XAxis dataKey="date" stroke="#9ca3af" />
//               <YAxis stroke="#9ca3af" />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: '#1f2937',
//                   border: '1px solid #374151',
//                   borderRadius: '0.5rem',
//                 }}
//               />
//               <Legend />
//               <Bar dataKey="detections" fill="#22c55e" radius={[8, 8, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         <ChartCard title="Detection Trends" icon={<TrendingUp className="w-5 h-5" />}>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={mockAnalyticsData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
//               <XAxis dataKey="date" stroke="#9ca3af" />
//               <YAxis stroke="#9ca3af" />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: '#1f2937',
//                   border: '1px solid #374151',
//                   borderRadius: '0.5rem',
//                 }}
//               />
//               <Legend />
//               <Line
//                 type="monotone"
//                 dataKey="detections"
//                 stroke="#22c55e"
//                 strokeWidth={2}
//                 dot={{ fill: '#22c55e', r: 4 }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         <ChartCard
//           title="Animal Distribution"
//           icon={<PieChartIcon className="w-5 h-5" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={mockAnimalCounts}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={false}
//                 label={renderCustomLabel}
//                 outerRadius={100}
//                 fill="#8884d8"
//                 dataKey="count"
//               >
//                 {mockAnimalCounts.map((_, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: '#1f2937',
//                   border: '1px solid #374151',
//                   borderRadius: '0.5rem',
//                 }}
//               />
//             </PieChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         <ChartCard title="Top Animals Detected" icon={<BarChart3 className="w-5 h-5" />}>
//           <div className="space-y-3">
//             {mockAnimalCounts.map((animal, index) => (
//               <div key={animal.name} className="flex items-center gap-3">
//                 <div
//                   className="w-8 h-8 rounded flex items-center justify-center text-white font-semibold text-sm"
//                   style={{ backgroundColor: COLORS[index % COLORS.length] }}
//                 >
//                   {index + 1}
//                 </div>
//                 <div className="flex-1">
//                   <div className="flex items-center justify-between mb-1">
//                     <span className="text-white font-medium">{animal.name}</span>
//                     <span className="text-gray-400 font-semibold">{animal.count}</span>
//                   </div>
//                   <div className="w-full bg-gray-700 rounded-full h-2">
//                     <div
//                       className="h-2 rounded-full transition-all"
//                       style={{
//                         width: `${(animal.count / mockAnimalCounts[0].count) * 100}%`,
//                         backgroundColor: COLORS[index % COLORS.length],
//                       }}
//                     />
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </ChartCard>
//       </div>
//     </div>
//   );
// }

// function StatCard({
//   label,
//   value,
//   change,
// }: {
//   label: string;
//   value: string;
//   change: string;
// }) {
//   return (
//     <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg p-6">
//       <p className="text-gray-400 text-sm mb-2">{label}</p>
//       <div className="flex items-end justify-between">
//         <p className="text-white text-3xl font-bold">{value}</p>
//         <span className="text-green-400 text-sm font-semibold">{change}</span>
//       </div>
//     </div>
//   );
// }

// function renderCustomLabel({
//   cx,
//   cy,
//   midAngle,
//   innerRadius,
//   outerRadius,
//   percent,
// }: {
//   cx: number;
//   cy: number;
//   midAngle: number;
//   innerRadius: number;
//   outerRadius: number;
//   percent: number;
// }) {
//   const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
//   const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
//   const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

//   return (
//     <text
//       x={x}
//       y={y}
//       fill="white"
//       textAnchor={x > cx ? 'start' : 'end'}
//       dominantBaseline="central"
//       className="text-xs font-semibold"
//     >
//       {`${(percent * 100).toFixed(0)}%`}
//     </text>
//   );
// }









// import ChartCard from '../components/ChartCard';
// import { mockAnalyticsData, mockAnimalCounts } from '../data/mockData';
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   PieChart,
//   Pie,
//   Cell,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from 'recharts';
// import { BarChart3, TrendingUp, PieChart as PieChartIcon } from 'lucide-react';

// const COLORS = ['#ef4444', '#000000', '#dc2626', '#991b1b', '#7f1d1d', '#450a0a'];

// export default function Analytics() {
//   return (
//     <div className="space-y-6 bg-black min-h-screen p-4 rounded-xl">

//       {/* Header */}
//       <div>
//         <h1 className="text-white text-2xl font-bold">Analytics Dashboard</h1>
//         <p className="text-gray-400">Detection trends and insights</p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <StatCard label="Total Detections" value="156" change="+12%" />
//         <StatCard label="Active Alerts" value="28" change="+5%" />
//         <StatCard label="Cameras Online" value="12/12" change="100%" />
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//         {/* Bar Chart */}
//         <ChartCard title="Detections Per Day" icon={<BarChart3 className="w-5 h-5 text-red-500" />}>
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={mockAnalyticsData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: '#111',
//                   border: '1px solid #ef4444',
//                   borderRadius: '0.5rem',
//                   color: '#fff',
//                 }}
//               />
//               <Legend />
//               <Bar dataKey="detections" fill="#ef4444" radius={[8, 8, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* Line Chart */}
//         <ChartCard title="Detection Trends" icon={<TrendingUp className="w-5 h-5 text-red-500" />}>
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={mockAnalyticsData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: '#111',
//                   border: '1px solid #ef4444',
//                   borderRadius: '0.5rem',
//                   color: '#fff',
//                 }}
//               />
//               <Legend />
//               <Line
//                 type="monotone"
//                 dataKey="detections"
//                 stroke="#ef4444"
//                 strokeWidth={2}
//                 dot={{ fill: '#ef4444', r: 4 }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* Pie Chart */}
//         <ChartCard title="Animal Distribution" icon={<PieChartIcon className="w-5 h-5 text-red-500" />}>
//           <ResponsiveContainer width="100%" height={300}>
//             <PieChart>
//               <Pie
//                 data={mockAnimalCounts}
//                 cx="50%"
//                 cy="50%"
//                 labelLine={false}
//                 label={renderCustomLabel}   // ✅ FIXED ERROR
//                 outerRadius={100}
//                 dataKey="count"
//               >
//                 {mockAnimalCounts.map((_, index) => (
//                   <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                 ))}
//               </Pie>
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: '#111',
//                   border: '1px solid #ef4444',
//                   borderRadius: '0.5rem',
//                   color: '#fff',
//                 }}
//               />
//             </PieChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* Top Animals */}
//         <ChartCard title="Top Animals Detected" icon={<BarChart3 className="w-5 h-5 text-red-500" />}>
//           <div className="space-y-3">
//             {mockAnimalCounts.map((animal, index) => (
//               <div key={animal.name} className="flex items-center gap-3">
//                 <div
//                   className="w-8 h-8 rounded flex items-center justify-center text-white font-semibold text-sm"
//                   style={{ backgroundColor: COLORS[index % COLORS.length] }}
//                 >
//                   {index + 1}
//                 </div>

//                 <div className="flex-1">
//                   <div className="flex items-center justify-between mb-1">
//                     <span className="text-white font-medium">{animal.name}</span>
//                     <span className="text-gray-400 font-semibold">{animal.count}</span>
//                   </div>

//                   <div className="w-full bg-gray-800 rounded-full h-2">
//                     <div
//                       className="h-2 rounded-full"
//                       style={{
//                         width: `${(animal.count / mockAnimalCounts[0].count) * 100}%`,
//                         backgroundColor: '#ef4444',
//                       }}
//                     />
//                   </div>
//                 </div>

//               </div>
//             ))}
//           </div>
//         </ChartCard>

//       </div>
//     </div>
//   );
// }

// /* ✅ STAT CARD */
// function StatCard({
//   label,
//   value,
//   change,
// }: {
//   label: string;
//   value: string;
//   change: string;
// }) {
//   return (
//     <div className="bg-black border border-red-500 rounded-lg p-6 shadow-md">
//       <p className="text-gray-400 text-sm mb-2">{label}</p>
//       <div className="flex items-end justify-between">
//         <p className="text-white text-3xl font-bold">{value}</p>
//         <span className="text-red-400 text-sm font-semibold">{change}</span>
//       </div>
//     </div>
//   );
// }

// /* ✅ FIXED LABEL FUNCTION (IMPORTANT) */
// function renderCustomLabel({
//   cx,
//   cy,
//   midAngle,
//   innerRadius,
//   outerRadius,
//   percent,
// }: {
//   cx: number;
//   cy: number;
//   midAngle: number;
//   innerRadius: number;
//   outerRadius: number;
//   percent: number;
// }) {
//   const radius = innerRadius + (outerRadius - innerRadius) * 0.5;

//   const x = cx + radius * Math.cos(-midAngle * (Math.PI / 180));
//   const y = cy + radius * Math.sin(-midAngle * (Math.PI / 180));

//   return (
//     <text
//       x={x}
//       y={y}
//       fill="#ffffff"
//       textAnchor={x > cx ? 'start' : 'end'}
//       dominantBaseline="central"
//       className="text-xs font-semibold"
//     >
//       {`${(percent * 100).toFixed(0)}%`}
//     </text>
//   );
// }








// import { useEffect, useState } from "react";
// import ChartCard from "../components/ChartCard";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import { BarChart3, TrendingUp } from "lucide-react";

// export default function Analytics() {
//   const [stats, setStats] = useState({
//     totalDetections: 0,
//     alertCount: 0,
//   });

//   const [chartData, setChartData] = useState<any[]>([]);

//   /* 🔥 FETCH STATS */
//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/stats");
//         const data = await res.json();
//         setStats(data);
//       } catch (err) {
//         console.log("Stats error:", err);
//       }
//     };

//     fetchStats();
//   }, []);

//   /* 🔥 OPTIONAL: LIVE REFRESH */
//   useEffect(() => {
//     const interval = setInterval(() => {
//       fetch("http://localhost:5000/stats")
//         .then((res) => res.json())
//         .then((data) => setStats(data));
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   /* 🔥 SIMPLE CHART DATA */
//   useEffect(() => {
//     setChartData([
//       { name: "Detections", value: stats.totalDetections },
//       { name: "Alerts", value: stats.alertCount },
//     ]);
//   }, [stats]);

//   return (
//     <div className="space-y-6 bg-black min-h-screen p-4 rounded-xl">
//       {/* Header */}
//       <div>
//         <h1 className="text-white text-2xl font-bold">
//           Analytics Dashboard
//         </h1>
//         <p className="text-gray-400">Real-time detection insights</p>
//       </div>

//       {/* Stats */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <StatCard
//           label="Total Detections"
//           value={stats.totalDetections.toString()}
//         />

//         <StatCard
//           label="Alert Count"
//           value={stats.alertCount.toString()}
//         />
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Bar Chart */}
//         <ChartCard
//           title="Detection Overview"
//           icon={<BarChart3 className="w-5 h-5 text-red-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={chartData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="name" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip />
//               <Bar dataKey="value" fill="#ef4444" />
//             </BarChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* Line Chart */}
//         <ChartCard
//           title="Trend"
//           icon={<TrendingUp className="w-5 h-5 text-red-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={chartData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="name" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip />
//               <Line
//                 type="monotone"
//                 dataKey="value"
//                 stroke="#ef4444"
//                 strokeWidth={2}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartCard>
//       </div>
//     </div>
//   );
// }

// /* ✅ STAT CARD */
// function StatCard({ label, value }: any) {
//   return (
//     <div className="bg-black border border-red-500 rounded-lg p-6 shadow-md">
//       <p className="text-gray-400 text-sm mb-2">{label}</p>
//       <p className="text-white text-3xl font-bold">{value}</p>
//     </div>
//   );
// }








// import { useEffect, useState } from "react";
// import ChartCard from "../components/ChartCard";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import { BarChart3, TrendingUp, Activity, AlertTriangle, Calendar } from "lucide-react";
// import GaugeChart from 'react-gauge-chart';

// export default function Analytics() {
//   const [stats, setStats] = useState({
//     totalDetections: 0,
//     alertCount: 0,
//     camerasOnline: 4,
//     totalAlerts: 0,
//     thisMonthDetections: 0,
//   });

//   const [detectionsData, setDetectionsData] = useState<any[]>([]);
//   const [alertsData, setAlertsData] = useState<any[]>([]);

//   /* 🔥 FETCH STATS */
//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/stats");
//         const data = await res.json();
//         setStats(data);
//       } catch (err) {
//         console.log("Stats error:", err);
//       }
//     };

//     fetchStats();
//   }, []);

//   /* 🔥 OPTIONAL: LIVE REFRESH */
//   useEffect(() => {
//     const interval = setInterval(() => {
//       fetch("http://localhost:5000/stats")
//         .then((res) => res.json())
//         .then((data) => setStats(data));
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   /* 🔥 FETCH DETECTIONS DATA FOR LINE CHART */
//   useEffect(() => {
//     const fetchDetectionsData = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/detections/daily");
//         const data = await res.json();
//         setDetectionsData(data);
//       } catch (err) {
//         console.log("Detections data error:", err);
//         // Mock data for demonstration
//         setDetectionsData([
//           { date: "22 Apr", detections: 32 },
//           { date: "23 Apr", detections: 28 },
//           { date: "24 Apr", detections: 35 },
//           { date: "25 Apr", detections: 42 },
//           { date: "26 Apr", detections: 38 },
//           { date: "27 Apr", detections: 45 },
//         ]);
//       }
//     };

//     fetchDetectionsData();
//   }, []);

//   /* 🔥 FETCH ALERTS DATA FOR LINE CHART */
//   useEffect(() => {
//     const fetchAlertsData = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/alerts/daily");
//         const data = await res.json();
//         setAlertsData(data);
//       } catch (err) {
//         console.log("Alerts data error:", err);
//         // Mock data for demonstration
//         setAlertsData([
//           { date: "22 Apr", alerts: 8 },
//           { date: "23 Apr", alerts: 6 },
//           { date: "24 Apr", alerts: 10 },
//           { date: "25 Apr", alerts: 12 },
//           { date: "26 Apr", alerts: 7 },
//           { date: "27 Apr", alerts: 9 },
//         ]);
//       }
//     };

//     fetchAlertsData();
//   }, []);

//   // Calculate percentages for gauges (assuming max values)
//   const detectionPercentage = Math.min(stats.totalDetections / 100, 1);
//   const alertPercentage = Math.min(stats.alertCount / 50, 1);
//   const monthPercentage = Math.min(stats.thisMonthDetections / 200, 1);

//   return (
//     <div className="space-y-6 bg-black min-h-screen p-6 rounded-xl">
//       {/* Header */}
//       <div>
//         <h1 className="text-white text-2xl font-bold">Analytics Dashboard</h1>
//         <p className="text-gray-400">Real-time detection insights</p>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <StatCard label="Total Detections" value={stats.totalDetections.toString()} />
//         <StatCard label="Alerts" value={stats.alertCount.toString()} />
//         <StatCard label="Cameras Online" value={stats.camerasOnline?.toString() || "37"} />
//         <StatCard label="Total Alerts" value={stats.totalAlerts?.toString() || "37"} />
//       </div>

//       {/* Gauge Charts Section */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Detection Speedometer */}
//         <GaugeCard
//           title="Detection Rate"
//           value={stats.totalDetections}
//           percentage={detectionPercentage}
//           icon={<Activity className="w-5 h-5 text-red-500" />}
//           maxValue={100}
//         />

//         {/* Alerts Speedometer */}
//         <GaugeCard
//           title="Alert Rate"
//           value={stats.alertCount}
//           percentage={alertPercentage}
//           icon={<AlertTriangle className="w-5 h-5 text-yellow-500" />}
//           maxValue={50}
//         />

//         {/* Current Month Speedometer */}
//         <GaugeCard
//           title="This Month"
//           value={stats.thisMonthDetections}
//           percentage={monthPercentage}
//           icon={<Calendar className="w-5 h-5 text-blue-500" />}
//           maxValue={200}
//         />
//       </div>

//       {/* Charts Section */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Detections Line Chart */}
//         <ChartCard
//           title="Detections (Last 6 Days)"
//           icon={<TrendingUp className="w-5 h-5 text-red-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={detectionsData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip
//                 contentStyle={{ backgroundColor: "#1f1f1f", border: "1px solid #ef4444" }}
//                 labelStyle={{ color: "#fff" }}
//               />
//               <Legend />
//               <Line
//                 type="monotone"
//                 dataKey="detections"
//                 stroke="#ef4444"
//                 strokeWidth={2}
//                 dot={{ fill: "#ef4444", strokeWidth: 2 }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* Alerts Line Chart */}
//         <ChartCard
//           title="Alert Trend (Last 6 Days)"
//           icon={<AlertTriangle className="w-5 h-5 text-yellow-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={alertsData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip
//                 contentStyle={{ backgroundColor: "#1f1f1f", border: "1px solid #ef4444" }}
//                 labelStyle={{ color: "#fff" }}
//               />
//               <Legend />
//               <Line
//                 type="monotone"
//                 dataKey="alerts"
//                 stroke="#f59e0b"
//                 strokeWidth={2}
//                 dot={{ fill: "#f59e0b", strokeWidth: 2 }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartCard>
//       </div>
//     </div>
//   );
// }

// /* ✅ STAT CARD */
// function StatCard({ label, value }: any) {
//   return (
//     <div className="bg-black border border-red-500 rounded-lg p-6 shadow-md">
//       <p className="text-gray-400 text-sm mb-2">{label}</p>
//       <p className="text-white text-3xl font-bold">{value}</p>
//     </div>
//   );
// }

// /* ✅ GAUGE CARD COMPONENT */
// function GaugeCard({ title, value, percentage, icon, maxValue }: any) {
//   return (
//     <div className="bg-black border border-red-500 rounded-lg p-6 shadow-md">
//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center gap-2">
//           {icon}
//           <p className="text-gray-400 text-sm">{title}</p>
//         </div>
//         <p className="text-white text-2xl font-bold">
//           {value}/{maxValue}
//         </p>
//       </div>
      
//       <div className="relative">
//         <GaugeChart
//           id={`gauge-${title.replace(/\s/g, '')}`}
//           nrOfLevels={20}
//           percent={percentage}
//           textColor="#ffffff"
//           needleColor="#ef4444"
//           needleBaseColor="#ef4444"
//           arcPadding={0.02}
//           cornerRadius={3}
//           formatTextValue={() => `${Math.round(percentage * 100)}%`}
//           style={{ width: '100%', height: '180px' }}
//         />
//       </div>
      
//       <div className="mt-4 text-center">
//         <p className="text-gray-500 text-xs">
//           Current {title.toLowerCase()} rate
//         </p>
//       </div>
//     </div>
//   );
// }






// import { useEffect, useState } from "react";
// import ChartCard from "../components/ChartCard";
// import {
//   BarChart, Bar, LineChart, Line,
//   XAxis, YAxis, CartesianGrid,
//   Tooltip, Legend, ResponsiveContainer,
// } from "recharts";
// import {
//   TrendingUp, Activity, AlertTriangle, Calendar
// } from "lucide-react";
// import GaugeChart from "react-gauge-chart";

// export default function Analytics() {
//   const [stats, setStats] = useState({
//     totalDetections: 0,
//     alertCount: 0,
//     camerasOnline: 4,
//     totalAlerts: 0,
//     thisMonthDetections: 0,
//   });

//   const [detectionsData, setDetectionsData] = useState<any[]>([]);
//   const [alertsData, setAlertsData] = useState<any[]>([]);

//   /* ================= FETCH ================= */
//   useEffect(() => {
//     fetch("http://localhost:5000/stats")
//       .then(res => res.json())
//       .then(data => {
//         setStats({
//           totalDetections: data.detections,
//           alertCount: data.alerts,
//           totalAlerts: data.alerts,
//           camerasOnline: 4,
//           thisMonthDetections: data.detections
//         });

//         /* 🔥 LAST 6 DAYS (IMPORTANT) */
//         const last6 = data.daily.slice(-6);

//         const formattedDetections = last6.map((d: any) => ({
//           date: new Date(d._id).toLocaleDateString("en-IN", {
//             day: "2-digit",
//             month: "short",
//           }),
//           detections: d.count,
//         }));

//         const formattedAlerts = last6.map((d: any) => ({
//           date: new Date(d._id).toLocaleDateString("en-IN", {
//             day: "2-digit",
//             month: "short",
//           }),
//           alerts: d.count,
//         }));

//         setDetectionsData(formattedDetections);
//         setAlertsData(formattedAlerts);
//       });
//   }, []);

//   /* ================= GAUGE % ================= */
//   const detectionPercentage = Math.min(stats.totalDetections / 100, 1);
//   const alertPercentage = Math.min(stats.alertCount / 50, 1);
//   const monthPercentage = Math.min(stats.thisMonthDetections / 200, 1);

//   return (
//     <div className="space-y-6 bg-black min-h-screen p-6 rounded-xl">

//       {/* HEADER */}
//       <div>
//         <h1 className="text-white text-2xl font-bold">Analytics Dashboard</h1>
//         <p className="text-gray-400">Real-time detection insights</p>
//       </div>

//       {/* 🔥 UPDATED CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//         <StatCard label="Total Detections" value={stats.totalDetections} />
//         <StatCard label="Alerts" value={stats.alertCount} />
//         <StatCard label="Total Alerts" value={stats.totalAlerts} />
//         <StatCard label="Cameras Online" value={stats.camerasOnline} />
//       </div>

//       {/* ================= GAUGES ================= */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

//         <GaugeCard
//           title="Detection Rate"
//           value={stats.totalDetections}
//           percentage={detectionPercentage}
//           icon={<Activity className="w-5 h-5 text-red-500" />}
//           maxValue={100}
//         />

//         <GaugeCard
//           title="Alert Rate"
//           value={stats.alertCount}
//           percentage={alertPercentage}
//           icon={<AlertTriangle className="w-5 h-5 text-yellow-500" />}
//           maxValue={50}
//         />

//         <GaugeCard
//           title="This Month"
//           value={stats.thisMonthDetections}
//           percentage={monthPercentage}
//           icon={<Calendar className="w-5 h-5 text-blue-500" />}
//           maxValue={200}
//         />
//       </div>

//       {/* ================= CHARTS ================= */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//         {/* 🔥 BAR → DETECTIONS */}
//         <ChartCard
//           title="Detections (Last 6 Days)"
//           icon={<TrendingUp className="w-5 h-5 text-red-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={detectionsData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip />
//               <Legend />
//               <Bar
//                 dataKey="detections"
//                 fill="#ef4444"
//                 radius={[8, 8, 0, 0]}
//               />
//             </BarChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* 🔥 LINE → ALERTS */}
//         <ChartCard
//           title="Alert Trend (Last 6 Days)"
//           icon={<AlertTriangle className="w-5 h-5 text-yellow-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={alertsData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip />
//               <Legend />
//               <Line
//                 type="monotone"
//                 dataKey="alerts"
//                 stroke="#f59e0b"
//                 strokeWidth={2}
//                 dot={{ fill: "#f59e0b" }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartCard>
//       </div>
//     </div>
//   );
// }

// /* ================= STAT CARD ================= */
// function StatCard({ label, value }: any) {
//   return (
//     <div className="bg-black border border-red-500 rounded-lg p-6 shadow-md">
//       <p className="text-gray-400 text-sm mb-2">{label}</p>
//       <p className="text-white text-3xl font-bold">{value}</p>
//     </div>
//   );
// }

// /* ================= GAUGE CARD ================= */
// function GaugeCard({ title, value, percentage, icon, maxValue }: any) {
//   return (
//     <div className="bg-black border border-red-500 rounded-lg p-6 shadow-md">

//       <div className="flex items-center justify-between mb-4">
//         <div className="flex items-center gap-2">
//           {icon}
//           <p className="text-gray-400 text-sm">{title}</p>
//         </div>

//         <p className="text-white text-2xl font-bold">
//           {value}/{maxValue}
//         </p>
//       </div>

//       <GaugeChart
//         id={title}
//         nrOfLevels={20}
//         percent={percentage}
//         needleColor="#ef4444"
//         arcPadding={0.02}
//         textColor="#fff"
//       />

//       <p className="text-center text-gray-500 text-xs mt-2">
//         Current {title.toLowerCase()}
//       </p>
//     </div>
//   );
// }








// import { useEffect, useState } from "react";
// import ChartCard from "../components/ChartCard";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import {
//   BarChart3,
//   TrendingUp,
//   Activity,
//   AlertTriangle,
// } from "lucide-react";

// export default function Analytics() {
//   const [stats, setStats] = useState({
//     totalDetections: 0,
//     alertCount: 0,
//     camerasOnline: 4,
//   });

//   const [detectionsData, setDetectionsData] = useState<any[]>([]);
//   const [alertsData, setAlertsData] = useState<any[]>([]);

//   /* 🔥 FETCH ALL DATA */
//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/stats");
//         const data = await res.json();

//         console.log("STATS DATA:", data); // DEBUG

//         // ✅ SET COUNTS
//         setStats({
//           totalDetections: data.totalDetections || 0,
//           alertCount: data.alertCount || 0,
//           camerasOnline: 4,
//         });

//         // ✅ FORMAT DAILY DATA (6 DAYS)
//         const formatted = (data.daily || []).map((d: any) => ({
//           date: new Date(d._id).toLocaleDateString("en-IN", {
//             day: "2-digit",
//             month: "short",
//           }),
//           detections: d.count,
//           alerts: d.count,
//         }));

//         setDetectionsData(formatted);
//         setAlertsData(formatted);

//       } catch (err) {
//         console.log("Stats error:", err);
//       }
//     };

//     fetchStats();
//   }, []);

//   return (
//     <div className="space-y-6 bg-black min-h-screen p-6 rounded-xl">
//       {/* HEADER */}
//       <div>
//         <h1 className="text-white text-2xl font-bold">
//           Analytics Dashboard
//         </h1>
//         <p className="text-gray-400">
//           Detection insights and trends
//         </p>
//       </div>

//       {/* ✅ STAT CARDS (FIXED) */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <StatCard
//           label="Total Detections"
//           value={stats.totalDetections}
//           icon={<Activity className="text-red-500" />}
//         />
//         <StatCard
//           label="Alerts"
//           value={stats.alertCount}
//           icon={<AlertTriangle className="text-yellow-500" />}
//         />
//         <StatCard
//           label="Cameras Online"
//           value={stats.camerasOnline}
//           icon={<TrendingUp className="text-green-500" />}
//         />
//       </div>

//       {/* ✅ BAR + LINE CHARTS */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//         {/* 🔴 BAR CHART → DETECTIONS */}
//         <ChartCard
//           title="Detections (Last 6 Days)"
//           icon={<BarChart3 className="w-5 h-5 text-red-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={detectionsData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "#111",
//                   border: "1px solid #ef4444",
//                   color: "#fff",
//                 }}
//               />
//               <Legend />
//               <Bar
//                 dataKey="detections"
//                 fill="#ef4444"
//                 radius={[8, 8, 0, 0]}
//               />
//             </BarChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* 🟡 LINE CHART → ALERTS */}
//         <ChartCard
//           title="Alert Trend (Last 6 Days)"
//           icon={<TrendingUp className="w-5 h-5 text-yellow-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={alertsData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip
//                 contentStyle={{
//                   backgroundColor: "#111",
//                   border: "1px solid #ef4444",
//                   color: "#fff",
//                 }}
//               />
//               <Legend />
//               <Line
//                 type="monotone"
//                 dataKey="alerts"
//                 stroke="#f59e0b"
//                 strokeWidth={2}
//                 dot={{ fill: "#f59e0b" }}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartCard>

//       </div>
//     </div>
//   );
// }

// /* ✅ STAT CARD */
// function StatCard({ label, value, icon }: any) {
//   return (
//     <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow-lg hover:scale-105 transition">
//       <div className="flex items-center gap-2 mb-2">
//         {icon}
//         <p className="text-gray-400 text-sm">{label}</p>
//       </div>

//       <p className="text-white text-3xl font-bold">
//         {value ?? 0}
//       </p>
//     </div>
//   );
// }







// import { useEffect, useState } from "react";
// import ChartCard from "../components/ChartCard";
// import {
//   BarChart,
//   Bar,
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from "recharts";
// import {
//   BarChart3,
//   TrendingUp,
//   Activity,
//   AlertTriangle,
//   Calendar,
// } from "lucide-react";
// import GaugeChart from "react-gauge-chart";

// export default function Analytics() {
//   const [stats, setStats] = useState({
//     totalDetections: 0,
//     alertCount: 0,
//     camerasOnline: 4,
//     thisMonthDetections: 0,
//   });

//   const [detectionsData, setDetectionsData] = useState<any[]>([]);
//   const [alertsData, setAlertsData] = useState<any[]>([]);

//   /* 🔥 FETCH DATA */
//   useEffect(() => {
//     const fetchStats = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/stats");
//         const data = await res.json();

//         console.log("STATS:", data);

//         const total = data.totalDetections || 0;
//         const alerts = data.alertCount || 0;

//         // 🔥 CURRENT MONTH FILTER
//         const currentMonth = new Date().getMonth();
//         const monthCount = (data.daily || []).reduce(
//           (sum: number, d: any) => {
//             const dMonth = new Date(d._id).getMonth();
//             return dMonth === currentMonth ? sum + d.count : sum;
//           },
//           0
//         );

//         setStats({
//           totalDetections: total,
//           alertCount: alerts,
//           camerasOnline: 4,
//           thisMonthDetections: monthCount,
//         });

//         // 🔥 FORMAT DATA FOR CHARTS
//         const formatted = (data.daily || []).map((d: any) => ({
//           date: new Date(d._id).toLocaleDateString("en-IN", {
//             day: "2-digit",
//             month: "short",
//           }),
//           detections: d.count,
//           alerts: d.count,
//         }));

//         setDetectionsData(formatted);
//         setAlertsData(formatted);
//       } catch (err) {
//         console.log("Error:", err);
//       }
//     };

//     fetchStats();
//   }, []);

//   // 🔥 PERCENTAGES FOR GAUGE
//   const detectionPercent = Math.min(stats.totalDetections / 100, 1);
//   const alertPercent = Math.min(stats.alertCount / 50, 1);
//   const monthPercent = Math.min(stats.thisMonthDetections / 100, 1);

//   return (
//     <div className="space-y-6 bg-black min-h-screen p-6 rounded-xl">

//       {/* HEADER */}
//       <div>
//         <h1 className="text-white text-2xl font-bold">
//           Analytics Dashboard
//         </h1>
//         <p className="text-gray-400">Real-time insights</p>
//       </div>

//       {/* ✅ CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <StatCard label="Total Detections" value={stats.totalDetections} />
//         <StatCard label="Alerts" value={stats.alertCount} />
//         <StatCard label="Cameras Online" value={stats.camerasOnline} />
//       </div>

//       {/* 🔥 SPEEDOMETER GAUGES */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

//         <GaugeCard
//           title="Detections"
//           value={stats.totalDetections}
//           percent={detectionPercent}
//           color="#ef4444"
//           icon={<Activity className="text-red-500" />}
//         />

//         <GaugeCard
//           title="Alerts"
//           value={stats.alertCount}
//           percent={alertPercent}
//           color="#f59e0b"
//           icon={<AlertTriangle className="text-yellow-500" />}
//         />

//         <GaugeCard
//           title="This Month"
//           value={stats.thisMonthDetections}
//           percent={monthPercent}
//           color="#3b82f6"
//           icon={<Calendar className="text-blue-500" />}
//         />

//       </div>

//       {/* 📊 CHARTS */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

//         {/* BAR */}
//         <ChartCard
//           title="Detections (Last 6 Days)"
//           icon={<BarChart3 className="text-red-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <BarChart data={detectionsData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip />
//               <Bar dataKey="detections" fill="#ef4444" radius={[6, 6, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </ChartCard>

//         {/* LINE */}
//         <ChartCard
//           title="Alert Trend"
//           icon={<TrendingUp className="text-yellow-500" />}
//         >
//           <ResponsiveContainer width="100%" height={300}>
//             <LineChart data={alertsData}>
//               <CartesianGrid stroke="#333" />
//               <XAxis dataKey="date" stroke="#ccc" />
//               <YAxis stroke="#ccc" />
//               <Tooltip />
//               <Line
//                 type="monotone"
//                 dataKey="alerts"
//                 stroke="#f59e0b"
//                 strokeWidth={2}
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </ChartCard>

//       </div>
//     </div>
//   );
// }

// /* ✅ STAT CARD */
// function StatCard({ label, value }: any) {
//   return (
//     <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow">
//       <p className="text-gray-400 text-sm">{label}</p>
//       <p className="text-white text-3xl font-bold">{value}</p>
//     </div>
//   );
// }

// /* ✅ GAUGE CARD */
// function GaugeCard({ title, value, percent, color, icon }: any) {
//   return (
//     <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow">
//       <div className="flex items-center justify-between mb-3">
//         <div className="flex items-center gap-2">
//           {icon}
//           <p className="text-gray-400 text-sm">{title}</p>
//         </div>
//         <p className="text-white font-bold text-lg">{value}</p>
//       </div>

//       <GaugeChart
//         id={title}
//         nrOfLevels={20}
//         percent={percent}
//         colors={["#111", color]}
//         arcWidth={0.3}
//         needleColor={color}
//         textColor="#fff"
//       />
//     </div>
//   );
// }










import { useEffect, useState } from "react";
import ChartCard from "../components/ChartCard";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  BarChart3,
  TrendingUp,
  Activity,
  AlertTriangle,
  Calendar,
} from "lucide-react";
import GaugeChart from "react-gauge-chart";

export default function Analytics() {
  const [stats, setStats] = useState({
    totalDetections: 0,
    alertCount: 0,
    camerasOnline: 4,
    thisMonthDetections: 0,
  });

  const [chartData, setChartData] = useState<any[]>([]);

  /* 🔥 FETCH DATA */
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/stats");
        const data = await res.json();

        console.log("🔥 API DATA:", data);

        const total = data.totalDetections || 0;
        const alerts = data.alertCount || 0;

        // ✅ FORMAT DATA CORRECTLY
        const formatted = (data.daily || []).map((d: any) => ({
          date: new Date(d._id).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
          }),
          detections: d.detections, // ✅ FIXED
          alerts: d.detections,     // same for now
        }));

        setChartData(formatted);

        // ✅ CURRENT MONTH COUNT
        const currentMonth = new Date().getMonth();

        const monthCount = (data.daily || []).reduce(
          (sum: number, d: any) => {
            const dMonth = new Date(d._id).getMonth();
            return dMonth === currentMonth ? sum + d.detections : sum;
          },
          0
        );

        setStats({
          totalDetections: total,
          alertCount: alerts,
          camerasOnline: 4,
          thisMonthDetections: monthCount,
        });
      } catch (err) {
        console.log("❌ Error:", err);
      }
    };

    fetchStats();
  }, []);

  /* 🔥 GAUGE PERCENT */
  const detectionPercent = Math.min(stats.totalDetections / 100, 1);
  const alertPercent = Math.min(stats.alertCount / 50, 1);
  const monthPercent = Math.min(stats.thisMonthDetections / 100, 1);

  return (
    <div className="space-y-6 bg-black min-h-screen p-6 rounded-xl">

      {/* HEADER */}
      <div>
        <h1 className="text-white text-2xl font-bold">
          Analytics Dashboard
        </h1>
        <p className="text-gray-400">Real-time insights</p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard label="Total Detections" value={stats.totalDetections} />
        <StatCard label="Alerts" value={stats.alertCount} />
        <StatCard label="Cameras Online" value={stats.camerasOnline} />
      </div>

      {/* GAUGES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GaugeCard
          title="Detections"
          value={stats.totalDetections}
          percent={detectionPercent}
          color="#ef4444"
          icon={<Activity className="text-red-500" />}
        />

        <GaugeCard
          title="Alerts"
          value={stats.alertCount}
          percent={alertPercent}
          color="#f59e0b"
          icon={<AlertTriangle className="text-yellow-500" />}
        />

        <GaugeCard
          title="This Month"
          value={stats.thisMonthDetections}
          percent={monthPercent}
          color="#3b82f6"
          icon={<Calendar className="text-blue-500" />}
        />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* BAR CHART */}
        <ChartCard
          title="Detections (Last 6 Days)"
          icon={<BarChart3 className="text-red-500" />}
        >
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid stroke="#333" />
              <XAxis dataKey="date" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Bar
                dataKey="detections"
                fill="#ef4444"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* LINE CHART */}
        <ChartCard
          title="Alert Trend"
          icon={<TrendingUp className="text-yellow-500" />}
        >
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid stroke="#333" />
              <XAxis dataKey="date" stroke="#ccc" />
              <YAxis stroke="#ccc" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="alerts"
                stroke="#f59e0b"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
}

/* CARD */
function StatCard({ label, value }: any) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow">
      <p className="text-gray-400 text-sm">{label}</p>
      <p className="text-white text-3xl font-bold">{value}</p>
    </div>
  );
}

/* GAUGE */
function GaugeCard({ title, value, percent, color, icon }: any) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 shadow">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {icon}
          <p className="text-gray-400 text-sm">{title}</p>
        </div>
        <p className="text-white font-bold text-lg">{value}</p>
      </div>

      <GaugeChart
        id={title}
        nrOfLevels={20}
        percent={percent}
        colors={["#111", color]}
        arcWidth={0.3}
        needleColor={color}
        textColor="#fff"
      />
    </div>
  );
}



