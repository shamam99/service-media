function CategoryChips({ categories, activeCategoryId, onCategoryChange }) {
  return (
    <div className="ASChips" aria-label="تصنيفات العروض">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          className={`ASChip ${
            activeCategoryId === category.id ? 'ASChip--active' : ''
          }`}
          onClick={() => onCategoryChange(category.id)}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}

export default CategoryChips