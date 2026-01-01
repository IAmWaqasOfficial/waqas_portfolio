"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar
                onExpand={() => setIsSidebarExpanded(true)}
                onCollapse={() => setIsSidebarExpanded(false)}
            />

            <main
                className={`flex-grow pt-24 md:pt-0 transition-all duration-300 ease-in-out ${isSidebarExpanded ? "md:pl-64" : "md:pl-28"}`}
            >
                {children}
            </main>

            <Footer />
        </div>
    );
}
