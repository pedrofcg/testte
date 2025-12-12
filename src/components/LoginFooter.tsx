import { ChevronDown } from "lucide-react";

const LoginFooter = () => {
  return (
    <footer className="bg-footer py-4 px-6">
      <div className="flex items-center justify-center mb-4">
        <span className="text-muted-foreground text-sm">
          Don't have an account?{" "}
          <a href="#" className="text-primary hover:underline font-medium">
            Sign up
          </a>
        </span>
      </div>
      <div className="flex items-center justify-between">
        <button className="flex items-center gap-2 border border-border px-4 py-2 text-sm text-foreground hover:bg-secondary transition-colors">
          <span>English (US)</span>
          <ChevronDown className="h-4 w-4" />
        </button>
        <span className="text-muted-foreground text-xs">© 2025 TikTok</span>
      </div>
    </footer>
  );
};

export default LoginFooter;
