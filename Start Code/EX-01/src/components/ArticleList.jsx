import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);

  // Fetch all articles when component mounts
  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
    axios.get('http://localhost:5000/articles').then(res => setArticles(res.data));
  };

  const deleteArticle = async (id) => {
    // Delete an article by ID
    axios.delete(`http://localhost:5000/articles/${id}`)
      .then(() => {
        alert('Article deleted successfully!');
        fetchArticles(); // Refresh the article list after deletion
      })
      .catch(err => alert('Error deleting article: ' + err.message));
  };

  return (
    <div>
      {/* Navigation Links */}
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/" style={{ marginRight: '10px' }}>📄 View Articles</Link>
        <Link to="/add"> ➕ Add Article</Link>
      </nav>

      <h2>Articles</h2>
      <ul>
        {articles.map(article => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>By Journalist #{article.journalistId} | Category #{article.categoryId}</small><br />
            <button onClick={() => deleteArticle(article.id)}>Delete</button>
            <button onClick={() => {
              // Navigate to update article form with article ID /articles/update/${article.id}
              window.location.href = `/update/${article.id}`;
            }}>Update</button>
            <button onClick={() => {
              // Navigate to view article details with article ID /articles/${article.id}
              window.location.href = `/articles/${article.id}`;
            }}>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
