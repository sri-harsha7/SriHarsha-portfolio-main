import React from "react";
import NavBar from "../NavBar";
import Footer from "../Footer";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";

const Shell = ({ children }) => {
    const location = useLocation();

    return (
        <div className="min-h-screen relative overflow-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
            {/* Dynamic Background Elements */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-[100px] animate-pulse delay-1000" />
            </div>

            {/* Main Content Area */}
            <main className="relative z-10 flex flex-col min-h-screen">
                <div className="flex-grow container mx-auto px-4 py-8 pb-32">
                    {children}
                </div>
            </main>

            {/* Navigation Overlay */}
            <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-max">
                <NavBar />
            </div>

            {/* Hidden legacy Footer if needs to be removed or adapted */}
            {/* <Footer /> */}
        </div>
    );
};

export default Shell;
