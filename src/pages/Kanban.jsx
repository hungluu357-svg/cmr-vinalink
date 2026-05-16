import { useState } from 'react';
import PageHeader from '../components/PageHeader';

export default function Kanban() {
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedOpp, setSelectedOpp] = useState(null);

  const columns = [
    {
      id: 'new',
      title: 'Mới (3)',
      color: 'bg-[#E3D7C8]',
      cards: [
        {
          title: 'Yến Sào Tinh Chế Thượng Hạng 500g',
          client: 'Nguyễn Minh Anh',
          value: '125.000.000 VND',
          tag: 'Khách lẻ',
          date: 'Dự kiến: 12/10',
          desc: 'Khách hàng quan tâm mua biếu sếp nhân dịp kỷ niệm công ty.'
        },
        {
          title: 'Combo Quà Tặng Doanh Nghiệp - Tết 2025',
          client: 'Công ty TNHH Hưng Thịnh',
          value: '450.000.000 VND',
          tag: 'VIP',
          date: 'Dự kiến: 15/10',
          tagColor: 'bg-primary/10 text-primary',
          desc: '100 phần quà Tết cho đối tác VIP.'
        }
      ]
    },
    {
      id: 'consulting',
      title: 'Đang tư vấn (4)',
      color: 'bg-[#C89A3D]',
      cards: [
        {
          title: 'Hợp đồng đại lý miền Bắc Q4',
          client: 'Đại lý Yến Sào Hà Nội',
          value: '1.280.000.000 VND',
          tag: 'Đại lý',
          date: 'Dự kiến: 20/10',
          tagColor: 'bg-[#E3D7C8] text-[#4c463a]',
          desc: 'Mở rộng kênh phân phối ở các tỉnh miền Bắc.'
        }
      ]
    },
    {
      id: 'quoting',
      title: 'Gửi báo giá (2)',
      color: 'bg-[#8B8375]',
      cards: [
        {
          title: 'Yến Sào Nguyên Tổ Đặc Biệt',
          client: 'Phạm Gia Bảo',
          value: '85.000.000 VND',
          tag: 'Khách lẻ',
          date: 'Dự kiến: 05/11',
          desc: 'Mua định kỳ sử dụng gia đình.'
        }
      ]
    },
    {
      id: 'negotiating',
      title: 'Đàm phán (1)',
      color: 'bg-[#D96C3F]',
      cards: [
        {
          title: 'Cung cấp Yến Sào - Hệ thống Nhà hàng VIP',
          client: 'Tập đoàn Sen Vàng',
          value: '2.500.000.000 VND',
          tag: 'VIP',
          date: 'Dự kiến: 18/10',
          tagColor: 'bg-primary/10 text-primary',
          borderL: 'border-l-4 border-l-[#D96C3F]',
          desc: 'Chốt giá cung cấp dài hạn 1 năm cho hệ thống nhà hàng 5 sao.'
        }
      ]
    },
    {
      id: 'won',
      title: 'Chốt đơn (5)',
      color: 'bg-[#2ECC71]',
      cards: [
        {
          title: 'Đơn hàng quà biếu trung thu',
          client: 'Ngân hàng ABC',
          value: '620.000.000 VND',
          tag: 'Đại lý',
          date: 'Hoàn tất',
          tagColor: 'bg-[#E3D7C8] text-[#4c463a]',
          desc: 'Đã hoàn tất giao hàng và thanh toán đợt 1.'
        }
      ]
    },
    {
      id: 'lost',
      title: 'Thất bại (1)',
      color: 'bg-[#E74C3C]',
      cards: [
        {
          title: 'Cung cấp Yến Sào tươi xuất khẩu',
          client: 'Global Trade Co.',
          value: '1.500.000.000 VND',
          date: 'Lý do: Cạnh tranh về giá',
          failed: true,
          desc: 'Đối tác đã chọn nhà cung cấp khác có giá thấp hơn.'
        }
      ]
    }
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-100px)] relative">
      <section className="mb-stack-lg">
        <PageHeader 
          title="Quản lý Cơ hội" 
          breadcrumb="Cơ hội bán hàng"
          subtitle="Theo dõi và chuyển đổi các cơ hội kinh doanh."
          action={
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-[#C89A3D] text-white px-6 py-2.5 rounded-full font-body-md flex items-center gap-2 hover:opacity-90 transition-opacity"
            >
              <span className="material-symbols-outlined">add</span>
              Thêm cơ hội
            </button>
          }
        />
        <div className="flex items-center gap-stack-md text-[#8B8375]">
          {['Nhân viên', 'Phân khúc', 'Sản phẩm', 'Tháng này'].map((filter, i) => (
            <div key={i} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
              <span className="font-body-md">{filter}</span>
              <span className="material-symbols-outlined text-[18px]">expand_more</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex-1 overflow-x-auto overflow-y-hidden flex gap-stack-md hide-scrollbar pb-4">
        {columns.map(col => (
          <div key={col.id} className="min-w-[320px] max-w-[320px] flex flex-col gap-stack-md h-full">
            <div className="flex items-center justify-between px-2 mb-2">
              <div className="flex items-center gap-2">
                {col.id !== 'new' && col.id !== 'quoting' && <span className={`w-2.5 h-2.5 rounded-full ${col.color}`}></span>}
                <h3 className="font-h2 text-body-lg font-bold text-on-surface">{col.title}</h3>
              </div>
              <span className="material-symbols-outlined text-outline">more_horiz</span>
            </div>
            
            <div className={`flex flex-col gap-3 overflow-y-auto hide-scrollbar pb-10 ${col.id === 'lost' ? 'opacity-60 grayscale-[0.5]' : ''}`}>
              {col.cards.map((card, i) => (
                <div 
                  key={i} 
                  onClick={() => setSelectedOpp({...card, stage: col.title.split(' (')[0]})}
                  className={`glass-card p-4 rounded-[16px] flex flex-col gap-2 group cursor-pointer hover:ring-2 hover:ring-primary/30 transition-all ${card.borderL || ''}`}
                >
                  <h4 className="font-bold text-[#3F3A33] text-body-md truncate">{card.title}</h4>
                  <p className="text-[12px] text-[#8B8375]">{card.client}</p>
                  <div className="flex justify-between items-center mt-1">
                    <span className={`font-bold ${card.failed ? 'text-[#8B8375] line-through' : 'text-primary'}`}>{card.value}</span>
                    {card.tag && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${card.tagColor || 'bg-surface-container text-[#8B8375]'}`}>
                        {card.tag}
                      </span>
                    )}
                  </div>
                  <div className="flex justify-between items-center mt-3 pt-3 border-t border-outline-variant/20">
                    {!card.failed ? (
                      <div className="w-6 h-6 rounded-full bg-outline-variant/20 flex items-center justify-center">
                        <span className="material-symbols-outlined text-[14px]">person</span>
                      </div>
                    ) : (
                      <div></div>
                    )}
                    <span className={`text-[10px] ${card.failed ? 'text-error font-medium italic' : 'text-[#8B8375]'}`}>
                      {card.date}
                    </span>
                  </div>
                </div>
              ))}
              {col.id === 'consulting' && (
                <div 
                  onClick={() => setShowAddModal(true)}
                  className="glass-card p-4 rounded-[16px] border-dashed border-2 border-outline-variant/30 bg-transparent shadow-none hover:bg-surface-container-low transition-colors flex items-center justify-center py-6 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-outline">add_circle</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </section>

      {/* Slide-out Panel for Opp Detail */}
      <div className={`fixed top-0 right-0 h-full w-[400px] bg-white/95 backdrop-blur-md shadow-2xl border-l border-outline-variant/30 z-[100] transform transition-transform duration-300 ${selectedOpp ? 'translate-x-0' : 'translate-x-full'}`}>
        {selectedOpp && (
          <div className="h-full flex flex-col">
            <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-lowest">
              <h2 className="font-h2 text-h2 font-bold text-[#3F3A33]">Chi tiết Cơ hội</h2>
              <button onClick={() => setSelectedOpp(null)} className="p-2 hover:bg-surface-container-low rounded-full transition-colors">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 flex-1 overflow-y-auto">
              <div className="mb-6">
                <h3 className="font-h1 text-[20px] font-bold text-[#3F3A33] mb-2">{selectedOpp.title}</h3>
                <span className="px-3 py-1 bg-surface-container-high text-on-surface-variant rounded-full text-[12px] font-bold">
                  Giai đoạn: {selectedOpp.stage}
                </span>
              </div>
              
              <div className="space-y-4">
                <div className="glass-card p-4 rounded-xl">
                  <p className="text-[12px] text-[#8B8375] uppercase tracking-wider mb-1">Khách hàng</p>
                  <p className="font-bold text-[#3F3A33] text-lg">{selectedOpp.client}</p>
                </div>
                
                <div className="glass-card p-4 rounded-xl">
                  <p className="text-[12px] text-[#8B8375] uppercase tracking-wider mb-1">Giá trị dự kiến</p>
                  <p className={`font-bold text-xl ${selectedOpp.failed ? 'text-[#8B8375] line-through' : 'text-primary'}`}>{selectedOpp.value}</p>
                  <p className="text-[12px] text-[#8B8375] mt-1">{selectedOpp.date}</p>
                </div>

                <div className="glass-card p-4 rounded-xl">
                  <p className="text-[12px] text-[#8B8375] uppercase tracking-wider mb-2">Mô tả chi tiết</p>
                  <p className="text-sm text-[#3F3A33] leading-relaxed">{selectedOpp.desc}</p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-outline-variant/30 bg-surface-container-lowest flex gap-4">
              <button className="flex-1 py-2.5 border border-outline-variant/60 rounded-lg font-semibold hover:bg-surface-container-low">Chuyển giai đoạn</button>
              <button className="flex-1 py-2.5 bg-primary text-white rounded-lg font-semibold hover:opacity-90">Sửa thông tin</button>
            </div>
          </div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="bg-white/95 w-full max-w-md rounded-2xl p-6 shadow-2xl border border-outline-variant/30">
            <h3 className="text-h2 font-bold text-[#3F3A33] mb-4">Thêm cơ hội mới</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-label-sm text-[#8B8375] mb-1">Tên cơ hội</label>
                <input type="text" className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary" placeholder="VD: Hợp đồng Yến sào Q1" />
              </div>
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-label-sm text-[#8B8375] mb-1">Giá trị (VND)</label>
                  <input type="text" className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary" placeholder="VD: 50.000.000" />
                </div>
                <div className="flex-1">
                  <label className="block text-label-sm text-[#8B8375] mb-1">Khách hàng</label>
                  <select className="w-full px-3 py-2 border border-outline-variant/60 rounded-lg focus:outline-none focus:border-primary">
                    <option>Chọn khách...</option>
                    <option>Nguyễn Thùy Linh</option>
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
                  Lưu cơ hội
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
