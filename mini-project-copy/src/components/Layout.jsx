import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function Layout({ children }) {
  return (
    <div className="app-shell min-h-screen flex bg-slate-950 text-slate-100">
      <Sidebar />
      <main className="content-shell flex-1 px-4 py-6 md:px-8 md:py-8 xl:px-10 xl:py-10">
        <Topbar />
        {children}
      </main>
    </div>
  );
}

export default Layout;
