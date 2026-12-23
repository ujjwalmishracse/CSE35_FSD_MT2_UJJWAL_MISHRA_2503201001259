export default function Toolbar({ text, setText, category, setCategory, categories, sort, setSort, count }) {
  return (
    <header>
      <h1>Mini Mart</h1>
      <input aria-label="Search" placeholder="Search for phone, laptop…" value={text} onChange={(e) => setText(e.target.value)} />
      <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All categories</option>
        {categories.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="default">Featured</option>
        <option value="low">Price: low to high</option>
        <option value="high">Price: high to low</option>
        <option value="rating">Top rated</option>
      </select>
      <a href="#basket">Cart: {count}</a>
    </header>
  );
}
