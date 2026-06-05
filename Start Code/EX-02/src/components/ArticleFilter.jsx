import { useEffect, useState } from 'react';
import axios from 'axios';

export default function ArticleFilter() {
  const [articles, setArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedJournalistId, setSelectedJournalistId] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');

  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
    fetchJournalists();
    fetchCategories();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
    axios.get('http://localhost:5000/articles').then(res => setArticles(res.data));
  };

  const fetchJournalists = async () => {
    // Fetch journalists from the API
    axios.get('http://localhost:5000/journalists').then(res => setJournalists(res.data));
  };

  const fetchCategories = async () => {
    // Fetch categories from the API
    axios.get('http://localhost:5000/categories').then(res => setCategories(res.data));
  };

  const applyFilters = () => {
    // Logic to apply filters
    if (selectedJournalistId) {
      axios
        .get(`http://localhost:5000/journalists/${selectedJournalistId}/articles`)
        .then(res => {
          const filteredArticles = selectedCategoryId
            ? res.data.filter(article => String(article.categoryId) === selectedCategoryId)
            : res.data;

          setArticles(filteredArticles);
        });
    } else if (selectedCategoryId) {
      axios
        .get(`http://localhost:5000/categories/${selectedCategoryId}/articles`)
        .then(res => setArticles(res.data));
    } else {
      fetchArticles();
    }
  };

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select
          id="journalistFilter"
          value={selectedJournalistId}
          onChange={e => setSelectedJournalistId(e.target.value)}
        >
          <option value="">All Journalists</option>
          {/* Options for journalists */}
          {journalists.map(journalist => (
            <option key={journalist.id} value={journalist.id}>
              {journalist.name}
            </option>
          ))}
        </select>

        <label htmlFor="categoryFilter">Filter by Category:</label>
        <select
          id="categoryFilter"
          value={selectedCategoryId}
          onChange={e => setSelectedCategoryId(e.target.value)}
        >
          <option value="">All Categories</option>
          {/* Options for categories */}
          {categories.map(category => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            applyFilters();
          }}
        >Apply Filters</button>
        <button
          onClick={() => {
            // Logic to reset filters
            setSelectedJournalistId('');
            setSelectedCategoryId('');
            fetchArticles();
          }}
        >Reset Filters</button>
      </div>

      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small><br />
            <button disabled>Delete</button>
            <button disabled>Update</button>
            <button disabled>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
