import GlassBtn from "./GlassBtn";
const TabsNav = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="flex gap-4 mb-12 mt-8 pb-6">
      {tabs.map((tab) => (
        <GlassBtn
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          variant={activeTab === tab.id ? "dark" : "ghost"}
          className="min-w-[200px]"
        >
          {tab.label}
          {tab.count != null && (
            <span
              className={`ml-2 px-2 py-0.5 rounded-full text-[9px] ${
                activeTab === tab.id
                  ? (tab.countActiveBg ?? "bg-white text-neutral-900")
                  : (tab.countInactiveBg ?? "bg-neutral-900 text-white")
              }`}
            >
              {tab.count}
            </span>
          )}
        </GlassBtn>
      ))}
    </div>
  );
};
export default TabsNav;
