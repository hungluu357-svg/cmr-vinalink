import { useState } from 'react';
import PageHeader from '../components/PageHeader';

export default function Tasks() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [tasks, setTasks] = useState([
    { title: 'Gọi tư vấn gói đại lý Hương Việt', client: 'Nguyễn Thùy Linh', priority: 'Cao', priorityColor: 'border-[#D96C3F] text-[#D96C3F] bg-[#D96C3F]/10', deadline: '18/05/2026, 16:00', done: false },
    { title: 'Gửi báo giá combo quà tặng cho Sài Gòn Event', client: 'Phạm Ngọc Hưng', priority: 'Cao', priorityColor: 'border-[#D96C3F] text-[#D96C3F] bg-[#D96C3F]/10', deadline: '19/05/2026, 11:00', done: false },
    { title: 'Hẹn gặp thử sản phẩm tại cửa hàng An Nhiên', client: 'Vũ Thu Trang', priority: 'Trung bình', priorityColor: 'border-[#8B8375] text-[#8B8375]', deadline: '21/05/2026, 15:00', done: false },
    { title: 'Gọi chăm sóc đơn lặp lại tháng 6 cho anh Khánh', client: 'Đặng Quốc Khánh', priority: 'Trung bình', priorityColor: 'border-[#8B8375] text-[#8B8375]', deadline: '25/05/2026, 10:00', done: false },
    { title: 'Gửi catalog sản phẩm mới và chương trình ưu đãi VIP', client: 'Lê Bảo Anh', priority: 'Thấp', priorityColor: 'border-outline-variant text-outline', deadline: '22/05/2026, 09:00', done: true },
  ]);

  const toggleTask = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  return (
    <div>
      <PageHeader 
        title="Quản lý Công việc" 
        breadcrumb="Công việc"
        subtitle="Chào buổi sáng, hôm nay bạn có 3 công việc cần ưu tiên."
        action={
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-primary text-white px-6 py-2.5 rounded-full font-body-md flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined">add</span>
            Thêm việc
          </button>
        }
      />

      <div className="flex items-center gap-stack-md text-[#8B8375] mb-stack-md">
        {['Tất cả', 'Hôm nay', 'Tuần này', 'Quá hạn'].map((filter, i) => (
          <div key={i} className={`flex items-center gap-2 cursor-pointer transition-colors ${i === 0 ? 'text-primary font-semibold' : 'hover:text-primary'}`}>
            <span className="font-body-md">{filter}</span>
          </div>
        ))}
      </div>

      <div className="glass-card p-0 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant/30 text-[#8B8375] font-label-sm uppercase tracking-wider">
              <th className="p-container-padding">Công việc</th>
              <th className="p-container-padding">Khách hàng</th>
              <th className="p-container-padding">Độ ưu tiên</th>
              <th className="p-container-padding">Hạn chót</th>
              <th className="p-container-padding">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task, i) => (
              <tr key={i} className="border-b border-outline-variant/20 hover:bg-surface-container-low transition-colors group">
                <td className="p-container-padding flex items-center gap-4">
                  <input 
                    className="w-5 h-5 rounded border-outline text-primary focus:ring-primary cursor-pointer" 
                    type="checkbox" 
                    checked={task.done}
                    onChange={() => toggleTask(i)}
                  />
                  <span className={`font-semibold transition-colors ${task.done ? 'text-outline line-through' : 'text-[#3F3A33] group-hover:text-primary'}`}>{task.title}</span>
                </td>
                <td className={`p-container-padding ${task.done ? 'text-outline line-through' : 'text-[#8B8375]'}`}>{task.client}</td>
                <td className="p-container-padding">
                  <span className={`px-3 py-1 rounded-full text-[12px] font-medium border ${task.priorityColor} ${task.done ? 'opacity-50' : ''}`}>
                    {task.priority}
                  </span>
                </td>
                <td className={`p-container-padding ${task.done ? 'text-outline line-through' : 'text-[#8B8375]'}`}>{task.deadline}</td>
                <td className="p-container-padding">
                  <span className={`px-3 py-1 rounded-full text-[12px] font-bold ${task.done ? 'bg-[#2ECC71]/10 text-[#2ECC71]' : 'bg-surface-container text-[#8B8375]'}`}>
                    {task.done ? 'Hoàn thành' : 'Mới'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAddModal && (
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
              <div>
                <label className="block text-label-sm text-[#8B8375] mb-1">Hạn chót</label>
                <input type="datetime-local" className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary" />
              </div>
              <div className="flex gap-4 pt-2">
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 rounded-lg font-semibold text-on-surface border border-outline-variant/60 hover:bg-surface-container-low"
                >
                  Hủy
                </button>
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2 rounded-lg font-semibold text-white bg-primary hover:opacity-90"
                >
                  Lưu công việc
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
