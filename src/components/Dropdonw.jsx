import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function Dropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // Close when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (!ref.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative inline-block w-full">
      <button
        onClick={() => setOpen(!open)}
        className="w-full bg-background hover:bg-background/80 text-white rounded-lg px-3 py-2 flex items-center justify-between transition-all duration-200 border border-foreground/20 hover:border-primary/50"
      >
        <span className="text-sm font-medium">Select resolution</span>
        <ChevronDown 
          size={16} 
          className={`transform transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute top-12 left-0 right-0 bg-foreground rounded-lg shadow-xl border border-foreground/30 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <Item>720p</Item>
          <Item>1080p</Item>
          <Item>1440p</Item>
          <Item>4K</Item>
        </div>
      )}
    </div>
  );
}

function Item({ children }) {
  return (
    <div
      className="px-4 py-3 cursor-pointer text-sm font-medium text-white hover:bg-primary/20 hover:text-primary transition-all duration-150 border-b border-background last:border-b-0"
    >
      {children}
    </div>
  );
}
