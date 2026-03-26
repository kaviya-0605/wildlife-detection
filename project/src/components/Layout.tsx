// import { ReactNode, useState } from 'react';
// import Navbar from './Navbar';
// import Sidebar from './Sidebar';

// interface LayoutProps {
//   children: ReactNode;
// }

// export default function Layout({ children }: LayoutProps) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-950">
//       <Navbar onMenuClick={() => setSidebarOpen(true)} />
//       <div className="flex">
//         <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
//         <main className="flex-1 p-6 overflow-x-hidden">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }






// import { ReactNode, useState } from 'react';
// import Navbar from './Navbar';
// import Sidebar from './Sidebar';

// interface LayoutProps {
//   children: ReactNode;
// }

// export default function Layout({ children }: LayoutProps) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-950">
//       <Navbar onMenuClick={() => setSidebarOpen(true)} />
//       <div className="flex pt-16"> {/* Add padding-top to account for fixed navbar */}
//         <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
//         <main className="flex-1 p-6 overflow-x-hidden">
//           {children}
//         </main>
//       </div>
//     </div>
//   );
// }










// import { ReactNode, useState } from 'react';
// import Navbar from './Navbar';
// import Sidebar from './Sidebar';

// interface LayoutProps {
//   children: ReactNode;
// }

// export default function Layout({ children }: LayoutProps) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-950">
//       <Navbar onMenuClick={() => setSidebarOpen(true)} />
//       <div className="flex pt-16">
//         <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
//         <main className="flex-1 min-w-0">
//           <div className="px-6 py-6">
//             {children}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }










// import { ReactNode, useState } from "react";
// import Navbar from "./Navbar";
// import Sidebar from "./Sidebar";

// interface LayoutProps {
//   children: ReactNode;
// }

// export default function Layout({ children }: LayoutProps) {
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   return (
//     <div className="min-h-screen bg-gray-950">

//       {/* Navbar */}
//       <Navbar onMenuClick={() => setSidebarOpen(true)} />

//       <div className="flex pt-16">

//         {/* Sidebar */}
//         <Sidebar
//           isOpen={sidebarOpen}
//           onClose={() => setSidebarOpen(false)}
//         />

//         {/* ✅ MAIN CONTENT FIXED HERE */}
//         <main className="flex-1 min-w-0 lg:ml-64">

//           {/* ✅ Center + width control */}
//           <div className="px-4 py-6">
//             <div className="max-w-7xl mx-auto">
//               {children}
//             </div>
//           </div>

//         </main>

//       </div>
//     </div>
//   );
// }








import { ReactNode, useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-black">
      
      {/* Navbar */}
      <Navbar onMenuClick={() => setSidebarOpen(true)} />

      <div className="flex pt-16">

        {/* Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* MAIN CONTENT */}
        <main className="flex-1 min-w-0 lg:ml-64 bg-white">
          
          <div className="px-4 py-6">
            
            {/* Container with RED + BLACK theme */}
            <div className="max-w-8xl mx-auto border border-white-500 rounded-lg shadow-md bg-white">
              
              {children}

            </div>

          </div>

        </main>

      </div>
    </div>
  );
}