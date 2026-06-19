import "../styles/CategoryFilter.css";

const categories = [
  "All",
  "Woody",
  "Floral",
  "Fresh",
  "Amber",
];

function CategoryFilter({ category, setCategory }) {
  return (
    <div className="categories">
      {categories.map((item) => (
        <button
          key={item}
          className={category === item ? "active" : ""}
          onClick={() => setCategory(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;