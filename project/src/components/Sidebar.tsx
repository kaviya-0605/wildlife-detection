// import { Link, useLocation } from 'react-router-dom';
// import {
//   LayoutDashboard,
//   Radio,
//   Bell,
//   History,
//   BarChart3,
//   Map,
//   Settings,
//   Shield,
//   X,
// } from 'lucide-react';

// interface SidebarProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const menuItems = [
//   { path: '/', label: 'Dashboard', icon: LayoutDashboard },
//   { path: '/monitoring', label: 'Live Monitoring', icon: Radio },
//   { path: '/alerts', label: 'Alerts', icon: Bell },
//   { path: '/history', label: 'History', icon: History },
//   { path: '/analytics', label: 'Analytics', icon: BarChart3 },
//   { path: '/map', label: 'Map View', icon: Map },
//   { path: '/settings', label: 'Settings', icon: Settings },
//   { path: '/admin', label: 'Admin Panel', icon: Shield },
// ];

// export default function Sidebar({ isOpen, onClose }: SidebarProps) {
//   const location = useLocation();

//   return (
//     <>
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40 lg:hidden"
//           onClick={onClose}
//         />
//       )}

//       <aside
//         className={`
//           fixed lg:static inset-y-0 left-0 z-50
//           w-64 bg-gray-900/80 backdrop-blur-lg border-r border-gray-800
//           transform transition-transform duration-300 ease-in-out
//           ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//         `}
//       >
//         <div className="h-full flex flex-col">
//           <div className="p-4 flex items-center justify-between lg:hidden">
//             <span className="text-white font-semibold">Menu</span>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
//             >
//               <X className="w-5 h-5 text-gray-300" />
//             </button>
//           </div>

//           <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
//             {menuItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = location.pathname === item.path;

//               return (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   onClick={onClose}
//                   className={`
//                     flex items-center gap-3 px-4 py-3 rounded-lg
//                     transition-all duration-200
//                     ${
//                       isActive
//                         ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30'
//                         : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
//                     }
//                   `}
//                 >
//                   <Icon className="w-5 h-5" />
//                   <span className="font-medium">{item.label}</span>
//                 </Link>
//               );
//             })}
//           </nav>

//           <div className="p-4 border-t border-gray-800">
//             <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-4">
//               <div className="flex items-center gap-2 mb-2">
//                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
//                 <span className="text-green-400 text-sm font-semibold">System Active</span>
//               </div>
//               <p className="text-gray-400 text-xs">
//                 All cameras operational
//               </p>
//             </div>
//           </div>
//         </div>
//       </aside>
//     </>
//   );
// }




// import { Link, useLocation } from 'react-router-dom';
// import {
//   LayoutDashboard,
//   Radio,
//   Bell,
//   History,
//   BarChart3,
//   Map,
//   Settings,
//   Shield,
//   X,
// } from 'lucide-react';

// interface SidebarProps {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const menuItems = [
//   { path: '/', label: 'Dashboard', icon: LayoutDashboard },
//   { path: '/monitoring', label: 'Live Monitoring', icon: Radio },
//   { path: '/alerts', label: 'Alerts', icon: Bell },
//   { path: '/history', label: 'History', icon: History },
//   { path: '/analytics', label: 'Analytics', icon: BarChart3 },
//   { path: '/map', label: 'Map View', icon: Map },
//   { path: '/settings', label: 'Settings', icon: Settings },
//   { path: '/admin', label: 'Admin Panel', icon: Shield },
// ];

// export default function Sidebar({ isOpen, onClose }: SidebarProps) {
//   const location = useLocation();

//   return (
//     <>
//       {isOpen && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40 lg:hidden"
//           onClick={onClose}
//         />
//       )}

//       <aside
//         className={`
//           fixed top-16 left-0 z-40
//           w-64 h-[calc(100vh-4rem)] bg-gray-900/80 backdrop-blur-lg border-r border-gray-800
//           transform transition-transform duration-300 ease-in-out
//           ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
//         `}
//       >
//         <div className="h-full flex flex-col overflow-hidden">
//           <div className="p-4 flex items-center justify-between lg:hidden flex-shrink-0">
//             <span className="text-white font-semibold">Menu</span>
//             <button
//               onClick={onClose}
//               className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
//             >
//               <X className="w-5 h-5 text-gray-300" />
//             </button>
//           </div>

//           <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
//             {menuItems.map((item) => {
//               const Icon = item.icon;
//               const isActive = location.pathname === item.path;

//               return (
//                 <Link
//                   key={item.path}
//                   to={item.path}
//                   onClick={onClose}
//                   className={`
//                     flex items-center gap-3 px-4 py-3 rounded-lg
//                     transition-all duration-200
//                     ${
//                       isActive
//                         ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30'
//                         : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
//                     }
//                   `}
//                 >
//                   <Icon className="w-5 h-5" />
//                   <span className="font-medium">{item.label}</span>
//                 </Link>
//               );
//             })}
//           </nav>

//           <div className="p-4 border-t border-gray-800 flex-shrink-0">
//             <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-4">
//               <div className="flex items-center gap-2 mb-2">
//                 <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
//                 <span className="text-green-400 text-sm font-semibold">System Active</span>
//               </div>
//               <p className="text-gray-400 text-xs">
//                 All cameras operational
//               </p>
//             </div>
//           </div>
//         </div>
//       </aside>
//     </>
//   );
// }








import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Radio,
  Bell,
  History,
  BarChart3,
  Map,
  Settings,
  Shield,
  X,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/monitoring', label: 'Live Monitoring', icon: Radio },
  // { path: '/alerts', label: 'Alerts', icon: Bell },
  { path: '/history', label: 'Detections', icon: History },
  { path: '/analytics', label: 'Analytics', icon: BarChart3 },
  { path: '/map', label: 'Map View', icon: Map },
  // { path: '/settings', label: 'Settings', icon: Settings },
  { path: '/admin', label: 'Admin Panel', icon: Shield },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-16 left-0 z-40
          w-64 h-[calc(100vh-4rem)] bg-gray-900/95 backdrop-blur-lg border-r border-gray-800
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0 lg:block
        `}
      >
        <div className="h-full flex flex-col overflow-hidden">
          {/* Mobile header */}
          <div className="p-4 flex items-center justify-between lg:hidden flex-shrink-0">
            <span className="text-white font-semibold">Menu</span>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-300" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => {
                    if (window.innerWidth < 1024) {
                      onClose();
                    }
                  }}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-200 group relative
                    ${
                      isActive
                        ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                  {isActive && (
                    <div className="absolute left-0 w-1 h-8 bg-green-500 rounded-r-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Status Card */}
          <div className="p-4 border-t border-gray-800 flex-shrink-0">
            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm font-semibold">System Active</span>
              </div>
              <p className="text-gray-400 text-xs">
                All cameras operational
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}