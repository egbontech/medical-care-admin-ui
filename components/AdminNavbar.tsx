
import { Menu,  UserRound } from "lucide-react";

interface AdminNavbarProps {
  onMenuClick: () => void;
}

const AdminNavbar = ({ onMenuClick }: AdminNavbarProps) => {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-border bg-white px-4 sm:px-6 lg:px-8">
      {/* Left Side */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 transition hover:bg-slate-100 lg:hidden"
          aria-label="Open sidebar"
        >
          <Menu size={23} />
        </button>

        <div>
          <h1 className="text-lg font-bold text-text">
            Admin Panel
          </h1>
          <p className="hidden text-xs text-muted sm:block">
            Manage your healthcare platform
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
       

        {/* Admin Profile */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-primary">
            <UserRound size={21} />
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-text">
              Admin User
            </p>
            <p className="text-xs text-muted">
              Administrator
            </p>
          </div>

        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;