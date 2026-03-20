import { Outlet } from 'react-router';
import { SidebarProvider, useSidebar } from '../context/SideBarContext';
import Appheader from './Appheader';
import AppSidebar from './AppSidebar';
import Backdrop from './Backdrop';
const LayoutContent = () =>{
  const { isExpanded, isHovered, isMobileOpen } = useSidebar()

  return (
    <div className='min-h-screen xl:flex'>
      <div>
          <AppSidebar />
          <Backdrop />
      </div>
      <div className={`flex-1 transition-all duration-300 ease-in-out ${
        isExpanded || isHovered ? "lg:ml-[290px]" : "lg:ml-[90px]"
      } ${isMobileOpen ? "ml-0" : ""}`}>
        <Appheader />
        <div className="p-4 mx-auto max-w-(--breakpoint-2xl) md:p-6">
          <Outlet />
        </div>
      </div>
    </div>
  )
}


export default function AppLayout() {
  return (
    <SidebarProvider><LayoutContent /></SidebarProvider>
  )
}

// export default function AppLayout() {
//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       <div>
//         <Sidebar />
//       </div>

//       <div className="flex flex-col flex-1 lg:ml-[260px]">
//         <Topbar />

//         <main className="p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }