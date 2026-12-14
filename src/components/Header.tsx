import { Bell, Menu, Search } from "lucide-react";

interface HeaderProps {
  activePage: string;
  onMenuClick: () => void;
}

const Header = ({
  activePage,
  onMenuClick,
}: HeaderProps) => {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="header">
      <div className="header-left">
        <button
          className="menu-toggle"
          onClick={onMenuClick}
          aria-label="Open navigation"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1>{activePage}</h1>
          <p>{today}</p>
        </div>
      </div>

      <div className="header-right">
        <div className="header-search-icon">
          <Search size={19} />
        </div>

        <button
          className="notification-button"
          aria-label="Notifications"
          title="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot" />
        </button>

        <div className="profile">
          <div className="profile-avatar">A</div>

          <div className="profile-info">
            <strong>Administrator</strong>
            <span>Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
