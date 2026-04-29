import Sidebar from "../components/Sidebar";

function MainLayout({
  children,
}) {
  return (
    <div className="flex min-h-screen bg-[#f5f7fb] dark:bg-[#020617]">
      <Sidebar />

      <main className="flex-1 p-6 md:p-10">
        {children}
      </main>
    </div>
  );
}

export default MainLayout;