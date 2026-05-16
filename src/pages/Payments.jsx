import { useState } from 'react';
import PageHeader from '../components/PageHeader';

export default function Payments() {
  const [showAddModal, setShowAddModal] = useState(false);

  return (
    <div>
      <PageHeader 
        title="Quản lý Thanh toán" 
        breadcrumb="Thanh toán"
        subtitle="Theo dõi các khoản thanh toán từ khách hàng"
        action={
          <button 
            onClick={() => setShowAddModal(true)}
            className="bg-primary text-white px-6 py-2.5 rounded-full font-body-md flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span className="material-symbols-outlined">add</span>
            Ghi nhận thanh toán
          </button>
        }
      />

      <div className="glass-card p-0 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-outline-variant/30 text-[#8B8375] font-label-sm uppercase tracking-wider">
              <th className="p-container-padding">Khách hàng</th>
              <th className="p-container-padding">Số tiền</th>
              <th className="p-container-padding">Hình thức</th>
              <th className="p-container-padding">Ngày thanh toán</th>
              <th className="p-container-padding">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-outline-variant/20 hover:bg-surface-container-low transition-colors cursor-pointer">
              <td className="p-container-padding font-semibold text-[#3F3A33]">Tập đoàn Sen Vàng</td>
              <td className="p-container-padding font-semibold text-primary">500.000.000 VND</td>
              <td className="p-container-padding text-[#8B8375]">Chuyển khoản</td>
              <td className="p-container-padding text-[#8B8375]">15/05/2026</td>
              <td className="p-container-padding">
                <span className="px-3 py-1 rounded-full text-[12px] font-bold bg-[#2ECC71]/10 text-[#2ECC71]">
                  Đã thanh toán
                </span>
              </td>
            </tr>
            <tr className="border-b border-outline-variant/20 hover:bg-surface-container-low transition-colors cursor-pointer">
              <td className="p-container-padding font-semibold text-[#3F3A33]">Lê Bảo Anh</td>
              <td className="p-container-padding font-semibold text-primary">65.000.000 VND</td>
              <td className="p-container-padding text-[#8B8375]">Thẻ tín dụng</td>
              <td className="p-container-padding text-[#8B8375]">14/05/2026</td>
              <td className="p-container-padding">
                <span className="px-3 py-1 rounded-full text-[12px] font-bold bg-[#E3D7C8] text-[#4c463a]">
                  Chờ xử lý
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="bg-white/95 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-outline-variant/30">
            <h3 className="text-h2 font-bold text-[#3F3A33] mb-4">Ghi nhận thanh toán mới</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-label-sm text-[#8B8375] mb-1">Khách hàng</label>
                <select className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary">
                  <option>Tập đoàn Sen Vàng</option>
                  <option>Lê Bảo Anh</option>
                </select>
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-label-sm text-[#8B8375] mb-1">Số tiền (VND)</label>
                  <input type="text" className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary" placeholder="VD: 10.000.000" />
                </div>
                <div className="flex-1">
                  <label className="block text-label-sm text-[#8B8375] mb-1">Hình thức</label>
                  <select className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary">
                    <option>Chuyển khoản</option>
                    <option>Tiền mặt</option>
                    <option>Thẻ tín dụng</option>
                  </select>
                </div>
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
                  Ghi nhận
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
