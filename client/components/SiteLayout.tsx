import { Outlet } from "react-router-dom";

import SiteNavbar from "@/components/SiteNavbar";

export default function SiteLayout() {
  return (
    <div className="flex h-screen flex-col overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100">
      <SiteNavbar />
      <main className="flex-1 overflow-hidden">
        <Outlet />
      </main>
    </div>
  );
}
