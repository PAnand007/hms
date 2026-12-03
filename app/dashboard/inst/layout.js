import React from "react";
import InstSidebar from "./InstSidebar";
import InstHeader from "./InstHeader";

const Layout = ({ children }) => {
  return (
    <div className="flex max-h-auto bg-[#F6F8FB]">
      {/* Sidebar */}
      <nav className="sticky z-40 top-0 left-0 h-full">
        <InstSidebar />
      </nav>

      {/* Main content area */}
      <main className="flex-1 flex  flex-col">
        {/* Header */}
        <header className="sticky top-0 left-0  bg-[#F6F8FB]">
          <InstHeader />
        </header>

        {/* Main body content */}
        <section className="flex-grow p-4 overflow-y-scroll bg-[#fff] rounded-xl">
          {children}
        </section>
      </main>
    </div>
  );
};

export default Layout;
