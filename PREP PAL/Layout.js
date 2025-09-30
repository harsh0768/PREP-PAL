import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User, Home, UserCircle, LogOut, MessageSquare, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import AIChatbot from "./components/chat/AIChatbot";

export default function Layout({ children, currentPageName }) {
    const location = useLocation();
    const navigate = useNavigate();
    const [isChatOpen, setIsChatOpen] = useState(false);

    useEffect(() => {
        setIsChatOpen(false);
    }, [location.pathname]);
    
    if (currentPageName === "Login") {
        return <>{children}</>;
    }

    const navigationItems = [
        { title: "Dashboard", url: createPageUrl("Home"), icon: Home },
        { title: "Profile", url: createPageUrl("Profile"), icon: UserCircle },
    ];

    const handleLogout = async () => {
        await User.logout();
        navigate(createPageUrl('Login'));
    };
    
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white font-sans">
             <style jsx>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
                body {
                  font-family: 'Inter', sans-serif;
                }
            `}</style>

            <div className="flex h-screen">
                {/* Collapsed Icon-based Sidebar */}
                <aside className="w-20 bg-slate-800/50 border-r border-slate-700 p-2 flex flex-col items-center">
                    <Link to={createPageUrl("Home")} className="mb-10 mt-4">
                        <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                            P
                        </div>
                    </Link>
                    <nav className="flex-1 flex flex-col items-center space-y-2">
                        {navigationItems.map((item) => (
                            <Link to={item.url} key={item.title} title={item.title} className={`flex items-center justify-center w-12 h-12 rounded-lg transition-colors ${location.pathname === item.url ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}>
                                <item.icon className="w-6 h-6" />
                            </Link>
                        ))}
                         <button onClick={() => setIsChatOpen(!isChatOpen)} title="AI Co-Pilot" className={`flex items-center justify-center w-12 h-12 rounded-lg transition-colors ${isChatOpen ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}>
                            <MessageSquare className="w-6 h-6" />
                        </button>
                    </nav>
                    <div className="flex flex-col items-center space-y-2">
                         <button onClick={handleLogout} title="Logout" className="flex items-center justify-center w-12 h-12 rounded-lg transition-colors text-slate-400 hover:bg-slate-700">
                            <LogOut className="w-6 h-6" />
                        </button>
                    </div>
                </aside>

                {/* AI Chat Panel */}
                <div className={`transition-all duration-300 ease-in-out ${isChatOpen ? 'w-96' : 'w-0'}`}>
                    {isChatOpen && (
                        <div className="h-full w-96 border-r border-slate-700">
                            <AIChatbot />
                        </div>
                    )}
                </div>

                {/* Main Content */}
                <main className="flex-1 flex flex-col overflow-hidden">
                    {children}
                </main>
            </div>
            
            {/* Mobile Bottom Nav */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 flex justify-around p-2 z-10">
                {navigationItems.map(item => (
                     <Link to={item.url} key={item.title} className={`flex flex-col items-center gap-1 p-2 rounded-md ${location.pathname === item.url ? 'text-indigo-400' : 'text-slate-400'}`}>
                        <item.icon className="w-6 h-6" />
                        <span className="text-xs">{item.title}</span>
                    </Link>
                ))}
                <button onClick={() => setIsChatOpen(true)} className="flex flex-col items-center gap-1 p-2 rounded-md text-slate-400">
                    <MessageSquare className="w-6 h-6" />
                    <span className="text-xs">Chat</span>
                </button>
            </div>
            
            {/* Mobile Chat Panel (Re-purposing from previous version) */}
            <div className={`lg:hidden fixed inset-0 z-50 transition-transform duration-300 ease-in-out ${isChatOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsChatOpen(false)}></div>
                <div className="absolute right-0 top-0 h-full w-[90%] max-w-sm bg-slate-900 border-l border-slate-700 flex flex-col">
                     <div className="p-4 border-b border-slate-700 flex justify-end">
                        <Button variant="ghost" size="icon" onClick={() => setIsChatOpen(false)}>
                            <X className="w-6 h-6 text-white"/>
                        </Button>
                    </div>
                    <div className="flex-1 min-h-0">
                         <AIChatbot />
                    </div>
                </div>
            </div>
        </div>
    );
}