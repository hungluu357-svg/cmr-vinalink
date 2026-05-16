import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/', icon: 'dashboard', label: 'Tổng quan' },
  { path: '/kanban', icon: 'stars', label: 'Cơ hội' },
  { path: '/tasks', icon: 'assignment', label: 'Công việc' },
  { path: '/customers', icon: 'group', label: 'Khách hàng' },
  { path: '/payments', icon: 'payments', label: 'Thanh toán' },
  { path: '/settings', icon: 'settings', label: 'Cài đặt' },
];

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-[240px] bg-white/85 backdrop-blur-[10px] border-r border-outline-variant/60 shadow-[0_12px_30px_rgba(0,0,0,0.04)] flex flex-col gap-stack-md p-container-padding z-50">
      <div className="mb-stack-lg">
        <h2 className="font-h2 text-h2 font-semibold text-primary">Vĩnh Hưng</h2>
        <p className="font-label-sm text-label-sm text-on-surface-variant">CRM Yến Sào Cao Cấp</p>
      </div>
      
      <nav className="flex flex-col gap-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `rounded-lg px-4 py-2 flex items-center gap-3 transition-all duration-300 ${
                isActive
                  ? 'bg-primary/10 text-primary font-bold scale-[0.98]'
                  : 'text-on-surface-variant hover:bg-surface-container-high/50 font-body-md'
              }`
            }
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
