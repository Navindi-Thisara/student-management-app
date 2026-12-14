import {
  LayoutDashboard,
  GraduationCap,
  Users,
  X,
} from "lucide-react";

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar = ({
  activePage,
  setActivePage,
  isOpen,
  onClose,
}: SidebarProps) => {
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Students",
      icon: Users,
    },
  ];

  const handleNavigation = (page: string) => {
    setActivePage(page);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div className="sidebar-overlay" onClick={onClose} />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <GraduationCap size={27} />
          </div>

          <div>
            <h2>EduManage</h2>
            <span>Student Portal</span>
          </div>

          <button
            className="mobile-close"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-section">
          <p className="sidebar-label">MAIN MENU</p>

          <nav className="sidebar-nav">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className={`nav-item ${
                    activePage === item.name ? "active" : ""
                  }`}
                  onClick={() => handleNavigation(item.name)}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div className="sidebar-footer-icon">
            <GraduationCap size={20} />
          </div>

          <div>
            <strong>EduManage</strong>
            <p>Student Management System</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
