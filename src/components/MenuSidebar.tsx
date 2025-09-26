interface MenuSidebarProps {
  categories: string[];
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const MenuSidebar = ({ categories, activeCategory, onCategoryChange }: MenuSidebarProps) => {
  return (
    <div className="w-64 bg-white border-r sticky top-20 h-fit">
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-4">Menu</h3>
        <nav className="space-y-1">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`block w-full text-left px-3 py-2 text-sm rounded-md transition-colors ${
                activeCategory === category
                  ? "bg-red-50 text-red-700 border-l-4 border-red-500 font-medium"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
};

export default MenuSidebar;