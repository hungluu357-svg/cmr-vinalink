import { useState } from 'react';
import PageHeader from '../components/PageHeader';

export default function Customers() {
  const [showToast, setShowToast] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const customers = [
    { name: 'Nguyễn Thùy Linh', company: 'Công ty TNHH Thực Phẩm Hương Việt', segment: 'Đại lý', product: 'Yến tinh chế, Yến chưng', val: '280.000.000 VND', email: 'linh.nguyen@huongviet.com', phone: '0901 234 567' },
    { name: 'Trần Minh Quân', company: 'Công ty Cổ phần TM & DV An Phát', segment: 'Đại lý', product: 'Yến thô, Yến tinh chế', val: '450.000.000 VND', email: 'quan.tran@anphat.vn', phone: '0912 345 678' },
    { name: 'Lê Bảo Anh', company: 'Khách cá nhân', segment: 'VIP', product: 'Yến chưng cao cấp', val: '65.000.000 VND', email: 'baoanh.le@gmail.com', phone: '0988 123 456' },
    { name: 'Phạm Ngọc Hưng', company: 'Công ty TNHH Du Lịch Sài Gòn Event', segment: 'Đại lý', product: 'Yến chưng, Yến tinh chế', val: '320.000.000 VND', email: 'hung.pham@sgevent.vn', phone: '0933 456 789' },
    { name: 'Vũ Thu Trang', company: 'Chuỗi Đặc sản An Nhiên', segment: 'Đại lý', product: 'Yến thô, Yến chưng', val: '210.000.000 VND', email: 'trang.vu@annhien.vn', phone: '0977 890 123' },
    { name: 'Đặng Quốc Khánh', company: 'Khách cá nhân', segment: 'Khách lẻ', product: 'Yến chưng, Yến tinh chế', val: '35.000.000 VND', email: 'khanhdq@yahoo.com', phone: '0966 234 567' },
  ];

  const handleExport = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="relative h-full">
      <PageHeader 
        title="Danh sách Khách hàng" 
        breadcrumb="Khách hàng"
        subtitle="Quản lý toàn bộ thông tin khách hàng"
        action={
          <>
            <button 
              onClick={handleExport}
              className="bg-transparent border border-primary text-primary px-6 py-2.5 rounded-full font-body-md hover:bg-primary/5 transition-colors"
            >
              Xuất CSV
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-primary text-white px-6 py-2.5 rounded-full font-body-md flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined">add</span>
              Thêm khách hàng
            </button>
          </>
        }
      />

      <div className="glass-card p-0 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant/30 text-[#8B8375] font-label-sm uppercase tracking-wider">
              <th className="p-container-padding">Khách hàng</th>
              <th className="p-container-padding">Công ty / Tổ chức</th>
              <th className="p-container-padding">Phân khúc</th>
              <th className="p-container-padding">Sản phẩm quan tâm</th>
              <th className="p-container-padding">Giá trị dự kiến</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c, i) => (
              <tr 
                key={i} 
                onClick={() => setSelectedCustomer(c)}
                className="border-b border-outline-variant/20 hover:bg-surface-container-low transition-colors cursor-pointer"
              >
                <td className="p-container-padding flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-outline-variant/20 flex items-center justify-center text-on-surface">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <span className="font-semibold text-[#3F3A33]">{c.name}</span>
                </td>
                <td className="p-container-padding text-[#8B8375]">{c.company}</td>
                <td className="p-container-padding">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase text-white ${c.segment === 'VIP' ? 'bg-[#C89A3D]' : c.segment === 'Đại lý' ? 'bg-[#8B8375]' : 'bg-[#3F3A33]'}`}>
                    {c.segment}
                  </span>
                </td>
                <td className="p-container-padding text-[#8B8375]">{c.product}</td>
                <td className="p-container-padding font-semibold text-primary">{c.val}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Slide-out Panel for Customer Detail */}
      <div className={`fixed top-0 right-0 h-full w-[400px] bg-white/95 backdrop-blur-md shadow-2xl border-l border-outline-variant/30 z-[100] transform transition-transform duration-300 ${selectedCustomer ? 'translate-x-0' : 'translate-x-full'}`}>
        {selectedCustomer && (
          <div className="h-full flex flex-col">
            <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-lowest">
              <h2 className="font-h2 text-h2 font-bold text-[#3F3A33]">Chi tiết Khách hàng</h2>
              <button onClick={() => setSelectedCustomer(null)} className="p-2 hover:bg-surface-container-low rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 flex-1 overflow-y-auto">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary text-2xl">
                  <span className="material-symbols-outlined text-[32px]">person</span>
                </div>
                <div>
                  <h3 className="font-h1 text-[20px] font-bold text-[#3F3A33]">{selectedCustomer.name}</h3>
                  <p className="text-[#8B8375]">{selectedCustomer.company}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="glass-card p-4 rounded-xl">
                  <p className="text-[12px] text-[#8B8375] uppercase tracking-wider mb-1">Thông tin liên hệ</p>
                  <p className="flex items-center gap-2 text-[#3F3A33] mb-2"><span className="material-symbols-outlined text-[16px] text-outline">call</span> {selectedCustomer.phone}</p>
                  <p className="flex items-center gap-2 text-[#3F3A33]"><span className="material-symbols-outlined text-[16px] text-outline">mail</span> {selectedCustomer.email}</p>
                </div>
                
                <div className="glass-card p-4 rounded-xl">
                  <p className="text-[12px] text-[#8B8375] uppercase tracking-wider mb-1">Cơ hội bán hàng</p>
                  <p className="font-bold text-primary text-lg">{selectedCustomer.val}</p>
                  <p className="text-sm text-[#3F3A33] mt-1">{selectedCustomer.product}</p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-outline-variant/30 bg-surface-container-lowest flex gap-4">
              <button className="flex-1 py-2.5 bg-primary text-white rounded-lg font-semibold hover:opacity-90">Sửa thông tin</button>
            </div>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="bg-white/95 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-outline-variant/30">
            <h3 className="text-h2 font-bold text-[#3F3A33] mb-4">Thêm khách hàng mới</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-label-sm text-[#8B8375] mb-1">Họ và tên</label>
                <input type="text" className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary" placeholder="VD: Nguyễn Văn A" />
              </div>
              <div>
                <label className="block text-label-sm text-[#8B8375] mb-1">Số điện thoại</label>
                <input type="text" className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary" placeholder="VD: 0901234567" />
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
                  Lưu khách hàng
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-[#3F3A33] text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2 z-[100] animate-bounce">
          <span className="material-symbols-outlined text-[20px]">download_done</span>
          <span>Đang tải xuống tệp CSV...</span>
        </div>
      )}
    </div>
  );
}
