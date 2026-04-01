import { useState } from "react";
import { Menu, X } from "lucide-react";
import DocsSidebar from "@/components/DocsSidebar";
import MarkdownRenderer from "@/components/MarkdownRenderer";
import { docs } from "@/content/docs";

const Index = () => {
  const [activePage, setActivePage] = useState("README.md");
  const [mobileOpen, setMobileOpen] = useState(false);

  const content = docs[activePage] || "# Page not found";

  const handleNavigate = (page: string) => {
    setActivePage(page);
    setMobileOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-4 left-4 z-50 md:hidden p-2 rounded-lg bg-card border border-border text-foreground"
      >
        {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Sidebar - mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMobileOpen(false)}>
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
          <div className="relative z-50 w-64" onClick={(e) => e.stopPropagation()}>
            <DocsSidebar activePage={activePage} onNavigate={handleNavigate} />
          </div>
        </div>
      )}

      {/* Sidebar - desktop */}
      <div className="hidden md:block">
        <DocsSidebar activePage={activePage} onNavigate={handleNavigate} />
      </div>

      {/* Main content */}
      <main className="flex-1 min-w-0">
        <div className="max-w-3xl mx-auto px-6 md:px-10 py-12 md:py-16">
          <MarkdownRenderer content={content} />
        </div>
      </main>
    </div>
  );
};

export default Index;
