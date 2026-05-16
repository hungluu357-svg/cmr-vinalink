import { useState, useRef, useEffect } from 'react';

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 ml-[240px] w-[calc(100%-240px)] bg-white/80 backdrop-blur-[10px] border-b border-outline-variant/30 shadow-sm flex justify-between items-center px-container-padding py-stack-md h-20">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-full max-w-md group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
          <input 
            className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant/60 rounded-full font-body-md focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all" 
            placeholder="Tìm kiếm hệ thống..." 
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-surface-container-high transition-colors rounded-full text-on-surface-variant relative"
          >
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-1 right-2 w-2 h-2 bg-error rounded-full"></span>
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white/95 backdrop-blur-[10px] border border-outline-variant/30 shadow-lg rounded-xl overflow-hidden z-50">
              <div className="p-3 border-b border-outline-variant/30 bg-surface-container-lowest flex justify-between items-center">
                <span className="font-bold text-[#3F3A33]">Thông báo</span>
                <button className="text-[12px] text-primary hover:underline">Đánh dấu đã đọc</button>
              </div>
              <div className="max-h-64 overflow-y-auto">
                <div className="p-3 hover:bg-surface-container-low border-b border-outline-variant/20 cursor-pointer">
                  <p className="font-semibold text-sm text-[#3F3A33]">Cơ hội mới từ Lê Bảo Anh</p>
                  <p className="text-xs text-[#8B8375] mt-1">2 giờ trước</p>
                </div>
                <div className="p-3 hover:bg-surface-container-low cursor-pointer">
                  <p className="font-semibold text-sm text-[#3F3A33]">Tập đoàn Sen Vàng đã thanh toán</p>
                  <p className="text-xs text-[#8B8375] mt-1">5 giờ trước</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <div 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="h-10 w-10 rounded-full overflow-hidden border border-outline-variant/30 cursor-pointer hover:border-primary transition-colors"
          >
            <img 
              alt="Profile" 
              className="w-full h-full object-cover" 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop"
            />
          </div>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white/95 backdrop-blur-[10px] border border-outline-variant/30 shadow-lg rounded-xl overflow-hidden z-50">
              <div className="p-3 border-b border-outline-variant/30 bg-surface-container-lowest">
                <p className="font-bold text-[#3F3A33]">Nguyễn Văn Quản Trị</p>
                <p className="text-xs text-[#8B8375]">admin@vinhhung.vn</p>
              </div>
              <div className="py-1">
                <button className="w-full text-left px-4 py-2 text-sm text-[#3F3A33] hover:bg-surface-container-low flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">person</span> Hồ sơ cá nhân
                </button>
                <button className="w-full text-left px-4 py-2 text-sm text-error hover:bg-surface-container-low flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">logout</span> Đăng xuất
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
