import { HelpCircle } from "lucide-react";
import tiktokLogo from "@/assets/tiktok-logo.png";

const LoginHeader = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-header border-b border-border">
      <div className="flex items-center">
        <img src={tiktokLogo} alt="TikTok" className="h-8" />
      </div>
      <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm">
        <HelpCircle className="h-4 w-4" />
        <span>Feedback and help</span>
      </button>
    </header>
  );
};

export default LoginHeader;
