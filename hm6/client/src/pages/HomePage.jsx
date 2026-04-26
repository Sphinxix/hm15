import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAll } from '../api/newsposts';

export default function HomePage() {
  const [news, setNews] = useState([]);
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    getAll(page, size).then((data) => {
      setNews(data.items);
      setTotal(data.total);
    });
  }, [page, size]);

  const totalPages = Math.ceil(total / size);

  return (
    <div>
      <div className="actions" style={{ marginBottom: '20px' }}>
        <Link className="button" to="/new">
          Add News
        </Link>
      </div>

      {news.length === 0 ? (
        <p>No news yet</p>
      ) : (
        <div className="cards">
          {news.map((item) => (
            <Link key={item.id} to={`/news/${item.id}`} className="card">
              <h2>{item.header}</h2>
              <p className="clamp-text">{item.text}</p>
              <div style={{ marginTop: '8px', fontSize: '14px', color: '#6b7280' }}>
                Author: {item.author?.email ?? 'Unknown'}
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="actions" style={{ marginTop: '20px' }}>
        <button
          className="button secondary"
          onClick={() => setPage((prev) => Math.max(prev - 1, 0))}
          disabled={page === 0}
        >
          Prev
        </button>

        <span>
          Page {page + 1} of {Math.max(totalPages, 1)}
        </span>

        <button
          className="button secondary"
          onClick={() => setPage((prev) => prev + 1)}
          disabled={page + 1 >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}