import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { deleteNews, getNewsById } from '../api/newsposts';

export default function NewsDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [news, setNews] = useState(null);

  useEffect(() => {
    getNewsById(id).then(setNews);
  }, [id]);

  async function handleDelete() {
    await deleteNews(id);
    navigate('/');
  }

  if (!news) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <h1>{news.header}</h1>
      <div style={{ marginBottom: '12px', color: '#6b7280' }}>
        Author: {news.author?.email ?? 'Unknown'}
      </div>
      <p>{news.text}</p>

      <div className="actions">
        <Link className="button" to={`/edit/${news.id}`}>
          Edit
        </Link>
        <button className="button danger" onClick={handleDelete}>
          Delete
        </button>
        <Link className="button secondary" to="/">
          Back
        </Link>
      </div>
    </div>
  );
}