import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';

export default function Dashboard() {
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showSpeedDial, setShowSpeedDial] = useState(false);
  
  const [tasks, setTasks] = useState([
    { title: 'Gọi tư vấn gói đại lý Hương Việt', done: false },
    { title: 'Gửi báo giá combo quà tặng cho Sài Gòn Event', done: false },
    { title: 'Hẹn gặp thử sản phẩm tại cửa hàng An Nhiên', done: false }
  ]);

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const completedCount = tasks.filter(t => t.done).length;

  return (
    <>
      <PageHeader 
        title="Tổng quan" 
        breadcrumb="Báo cáo"
        subtitle="Tình hình kinh doanh 7 ngày gần nhất"
      />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-stack-lg">
        {[
          { label: 'Khách hàng mới', value: '12', trend: '+8%' },
          { label: 'Cơ hội đang mở', value: '34', trend: '+12%' },
          { label: 'Giá trị Pipeline', value: '1.250.000.000đ', trend: '+5%' },
          { label: 'Doanh thu thuần', value: '450.000.000đ', trend: '+15%' }
        ].map((stat, i) => (
          <div key={i} className="glass-card p-container-padding flex flex-col justify-between">
            <div>
              <p className="text-[#8B8375] font-label-sm uppercase tracking-wider mb-1">{stat.label}</p>
              <h3 className="text-[#3F3A33] font-h1 text-[28px] font-bold">{stat.value}</h3>
            </div>
            <div className="mt-4 flex items-center gap-1 text-emerald-600">
              <span className="material-symbols-outlined text-[18px]">trending_up</span>
              <span className="font-label-sm">{stat.trend}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-10 gap-gutter mb-stack-lg">
        <div className="lg:col-span-6 glass-card p-container-padding">
          <div className="flex justify-between items-center mb-stack-md">
            <h4 className="font-h2 text-h2 text-[#3F3A33]">Doanh thu theo thời gian</h4>
            <button className="p-2 hover:bg-surface-container-high rounded-full">
              <span className="material-symbols-outlined text-on-surface-variant">more_vert</span>
            </button>
          </div>
          <div className="h-[240px] relative w-full flex items-end justify-between px-2 pt-8">
            <svg className="absolute inset-0 w-full h-full p-2" preserveAspectRatio="none" viewBox="0 0 400 100">
              <path d="M0,80 Q50,75 100,60 T200,40 T300,70 T400,20" fill="none" stroke="#C89A3D" strokeLinecap="round" strokeWidth="3"></path>
            </svg>
            <div className="flex flex-col justify-between h-full text-[10px] text-outline opacity-40 pb-4">
              <span>500M</span><span>250M</span><span>0</span>
            </div>
            <div className="absolute bottom-0 left-0 w-full flex justify-between text-[10px] text-outline px-4">
              <span>T2</span><span>T3</span><span>T4</span><span>T5</span><span>T6</span><span>T7</span><span>CN</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 glass-card p-container-padding">
          <h4 className="font-h2 text-h2 text-[#3F3A33] mb-stack-md">Cơ hội theo giai đoạn</h4>
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40 mb-stack-md">
              <svg className="w-full h-full" viewBox="0 0 36 36">
                <circle cx="18" cy="18" fill="transparent" r="15.915" stroke="#E3D7C8" strokeDasharray="25 75" strokeDashoffset="25" strokeWidth="4"></circle>
                <circle cx="18" cy="18" fill="transparent" r="15.915" stroke="#C89A3D" strokeDasharray="35 65" strokeDashoffset="0" strokeWidth="4"></circle>
                <circle cx="18" cy="18" fill="transparent" r="15.915" stroke="#D96C3F" strokeDasharray="20 80" strokeDashoffset="-35" strokeWidth="4"></circle>
                <circle cx="18" cy="18" fill="transparent" r="15.915" stroke="#2ECC71" strokeDasharray="20 80" strokeDashoffset="-55" strokeWidth="4"></circle>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-h2 font-bold text-[#3F3A33]">89</span>
                <span className="text-[10px] uppercase text-outline">Tổng số</span>
              </div>
            </div>
            <div className="w-full grid grid-cols-2 gap-2">
              {[
                { label: 'Mới', color: 'bg-[#E3D7C8]' },
                { label: 'Đang tư vấn', color: 'bg-[#C89A3D]' },
                { label: 'Đàm phán', color: 'bg-[#D96C3F]' },
                { label: 'Chốt đơn', color: 'bg-[#2ECC71]' }
              ].map((stage, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className={`w-3 h-3 rounded-full ${stage.color}`}></span>
                  <span className="text-body-md text-on-surface-variant">{stage.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter">
        <div className="glass-card p-container-padding">
          <div className="flex justify-between items-center mb-stack-md">
            <h4 className="font-h2 text-h2 text-[#3F3A33]">Cơ hội mới nhất</h4>
            <Link to="/kanban" className="text-primary font-label-sm font-semibold hover:underline">Xem tất cả</Link>
          </div>
          <div className="space-y-stack-md">
            {[
              { name: 'Nguyễn Thùy Linh', val: '280.000.000đ', tag: 'Đại lý', color: 'bg-[#8B8375]' },
              { name: 'Lê Bảo Anh', val: '65.000.000đ', tag: 'VIP', color: 'bg-[#C89A3D]' },
              { name: 'Đặng Quốc Khánh', val: '35.000.000đ', tag: 'Khách lẻ', color: 'bg-[#3F3A33]' }
            ].map((opp, i) => (
              <div key={i} className="flex items-center justify-between p-stack-sm hover:bg-surface-container-low transition-colors rounded-lg cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-outline-variant/20 flex items-center justify-center text-on-surface">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <div>
                    <p className="text-on-surface font-semibold hover:text-primary transition-colors">{opp.name}</p>
                    <p className="text-on-surface-variant text-label-sm">Tiềm năng: {opp.val}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase text-white ${opp.color}`}>{opp.tag}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-container-padding">
          <div className="flex justify-between items-center mb-stack-md">
            <h4 className="font-h2 text-h2 text-[#3F3A33]">Công việc hôm nay</h4>
            <button 
              onClick={() => setShowTaskModal(true)}
              className="bg-primary text-white px-4 py-1.5 rounded-full font-label-sm hover:opacity-90 transition-opacity"
            >
              + Thêm việc
            </button>
          </div>
          <div className="space-y-stack-md">
            {tasks.map((task, i) => (
              <label key={i} className="flex items-center gap-4 p-stack-sm hover:bg-surface-container-low transition-colors rounded-lg cursor-pointer group">
                <input 
                  className="w-5 h-5 rounded border-outline text-primary focus:ring-primary" 
                  type="checkbox" 
                  checked={task.done}
                  onChange={() => toggleTask(i)}
                />
                <span className={`text-body-md transition-colors ${task.done ? 'text-outline line-through' : 'text-on-surface group-hover:text-primary'}`}>
                  {task.title}
                </span>
              </label>
            ))}
            
            <div className="pt-stack-md border-t border-outline-variant/30 mt-stack-md">
              <div className="flex justify-between text-label-sm text-on-surface-variant mb-1">
                <span>Tiến độ ngày</span>
                <span>{completedCount}/{tasks.length} Hoàn thành</span>
              </div>
              <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div className="h-full bg-primary transition-all duration-500" style={{ width: `${(completedCount/tasks.length)*100}%` }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAB with Speed Dial */}
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
        {showSpeedDial && (
          <div className="flex flex-col gap-2 mb-2 items-end">
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors">
              <span className="text-sm font-semibold">Khách hàng mới</span>
              <span className="material-symbols-outlined text-[20px]">person_add</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md text-on-surface hover:text-primary hover:bg-surface-container-low transition-colors">
              <span className="text-sm font-semibold">Cơ hội mới</span>
              <span className="material-symbols-outlined text-[20px]">monetization_on</span>
            </button>
          </div>
        )}
        <button 
          onClick={() => setShowSpeedDial(!showSpeedDial)}
          className={`w-14 h-14 bg-primary text-white rounded-2xl shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all ${showSpeedDial ? 'rotate-45' : ''}`}
        >
          <span className="material-symbols-outlined">add</span>
        </button>
      </div>

      {/* Add Task Modal */}
      {showTaskModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="bg-white/95 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-outline-variant/30">
            <h3 className="text-h2 font-bold text-[#3F3A33] mb-4">Thêm công việc mới</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-label-sm text-[#8B8375] mb-1">Tiêu đề công việc</label>
                <input type="text" className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary" placeholder="Nhập tiêu đề..." />
              </div>
              <div>
                <label className="block text-label-sm text-[#8B8375] mb-1">Khách hàng liên quan</label>
                <select className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary">
                  <option>Nguyễn Thùy Linh</option>
                  <option>Lê Bảo Anh</option>
                </select>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowTaskModal(false)}
                  className="flex-1 py-2 rounded-lg font-semibold text-on-surface border border-outline-variant/60 hover:bg-surface-container-low"
                >
                  Hủy
                </button>
                <button 
                  onClick={() => setShowTaskModal(false)}
                  className="flex-1 py-2 rounded-lg font-semibold text-white bg-primary hover:opacity-90"
                >
                  Lưu công việc
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
