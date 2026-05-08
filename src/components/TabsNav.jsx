import GlassBtn from "./GlassBtn";

const TabsNav = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="flex gap-4 border-b border-neutral-200 mb-12 mt-8 pb-6">
      {tabs.map((tab) => (
        <GlassBtn
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          variant={activeTab === tab.id ? "dark" : "ghost"}
        >
          {tab.label}
          {tab.count > 0 && (
            <span
              className={`ml-2 px-2 py-0.5 rounded-full text-[9px] ${
                activeTab === tab.id ? tab.countActiveBg : tab.countInactiveBg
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
