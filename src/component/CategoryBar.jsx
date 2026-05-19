export default function CategoryBar({fun, activeCategory}) {
  const categories = ["general", "world", "nation", "business", "technology", "entertainment", "sports", "science", "health"];
  function handleClick(event) {
    const selectedCategory=event.target.textContent;
    // Compare in lowercase just to be safe, though textContent gives lowercase due to css
    fun(selectedCategory.toLowerCase());
  }
  return (
    <div className="category-bar">
      {categories.map((cat, index) => (
        <button 
          key={index} 
          className={`category-button ${activeCategory === cat ? 'active' : ''}`} 
          style={{textTransform: "capitalize"}} 
          onClick={handleClick}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}