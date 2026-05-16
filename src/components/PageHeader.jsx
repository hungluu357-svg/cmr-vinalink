export default function PageHeader({ title, subtitle, breadcrumb, action }) {
  return (
    <header className="mb-stack-lg flex justify-between items-start">
      <div>
        {breadcrumb && (
          <div className="flex items-center gap-1 text-[13px] text-[#8B8375] mb-2 font-medium">
            <span>CRM</span>
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            <span className="text-primary">{breadcrumb}</span>
          </div>
        )}
        <h1 className="font-h1 text-h1 text-[#3F3A33] tracking-tight">{title}</h1>
        <p className="text-sm text-[#8B8375] mt-1">{subtitle}</p>
      </div>
      {action && <div className="flex items-center gap-3">{action}</div>}
    </header>
  );
}
