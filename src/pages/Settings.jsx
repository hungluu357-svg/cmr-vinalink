import { useState } from 'react';
import PageHeader from '../components/PageHeader';

export default function Settings() {
  const [activeTab, setActiveTab] = useState(2);

  const tabs = ['Người dùng', 'Vai trò & nhóm', 'Quy trình bán hàng', 'Sản phẩm', 'Hệ thống'];

  const renderContent = () => {
    switch(activeTab) {
      case 0:
        return (
          <div>
            <h2 className="font-h2 text-h2 text-[#3F3A33] mb-6">Quản lý Người dùng</h2>
            <p className="text-[#8B8375] mb-4">Danh sách các tài khoản trong hệ thống.</p>
            <div className="glass-card p-4 rounded-xl flex justify-between items-center">
              <div>
                <p className="font-bold text-[#3F3A33]">Nguyễn Văn Quản Trị</p>
                <p className="text-sm text-[#8B8375]">admin@vinhhung.vn</p>
              </div>
              <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase">Admin</span>
            </div>
          </div>
        );
      case 2:
        return (
          <div>
            <h2 className="font-h2 text-h2 text-[#3F3A33] mb-6">Quy trình bán hàng (Pipeline)</h2>
            <div className="space-y-4">
              {[
                { name: 'Mới', color: 'bg-[#E3D7C8]' },
                { name: 'Đang tư vấn', color: 'bg-[#C89A3D]' },
                { name: 'Gửi báo giá', color: 'bg-[#8B8375]' },
                { name: 'Đàm phán', color: 'bg-[#D96C3F]' },
                { name: 'Chốt đơn', color: 'bg-[#2ECC71]' },
                { name: 'Thất bại', color: 'bg-[#E74C3C]' },
              ].map((stage, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border border-outline-variant/30 rounded-lg bg-surface-container-lowest">
                  <span className="material-symbols-outlined text-outline cursor-grab">drag_indicator</span>
                  <span className={`w-4 h-4 rounded-full ${stage.color}`}></span>
                  <input 
                    type="text" 
                    defaultValue={stage.name}
                    className="flex-1 bg-transparent border-none focus:ring-0 text-[#3F3A33] font-semibold focus:outline-none"
                  />
                  <button className="text-outline hover:text-error transition-colors">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              ))}
            </div>
            <button className="mt-6 text-primary font-body-md flex items-center gap-2 hover:underline">
              <span className="material-symbols-outlined">add</span>
              Thêm giai đoạn
            </button>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-64 opacity-50">
            <span className="material-symbols-outlined text-4xl text-[#8B8375] mb-2">construction</span>
            <p className="text-[#8B8375]">Tính năng đang được cập nhật</p>
          </div>
        );
    }
  };

  return (
    <div>
      <PageHeader 
        title="Cài đặt hệ thống" 
        breadcrumb="Cài đặt"
        subtitle="Cấu hình hệ thống CRM"
      />

      <div className="flex gap-stack-lg">
        <div className="w-64 flex flex-col gap-2">
          {tabs.map((tab, i) => (
            <div 
              key={i} 
              onClick={() => setActiveTab(i)}
              className={`px-4 py-3 rounded-lg cursor-pointer transition-colors ${activeTab === i ? 'bg-primary/10 text-primary font-bold' : 'text-[#8B8375] hover:bg-surface-container-low'}`}
            >
              {tab}
            </div>
          ))}
        </div>

        <div className="flex-1 glass-card p-container-padding min-h-[500px]">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
