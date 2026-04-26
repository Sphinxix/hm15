import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createNews, getNewsById, updateNews } from '../api/newsposts';

export default function NewsFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    header: '',
    text: '',
    genre: 'Other',
    isPrivate: false,
  });

  useEffect(() => {
    if (!isEdit) return;

    getNewsById(id).then((data) => {
      setForm({
        header: data.header ?? '',
        text: data.text ?? '',
        genre: data.genre ?? 'Other',
        isPrivate: data.isPrivate ?? false,
      });
    });
  }, [id, isEdit]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (isEdit) {
      await updateNews(id, form);
      navigate(`/news/${id}`);
      return;
    }

    const created = await createNews(form);
    navigate(`/news/${created.id}`);
  }

  return (
    <div className="container">
      <h1>{isEdit ? 'Edit News' : 'Create News'}</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          name="header"
          value={form.header}
          onChange={handleChange}
          placeholder="Header"
          required
        />

        <textarea
          name="text"
          value={form.text}
          onChange={handleChange}
          placeholder="Text"
          rows="10"
          required
        />

        <select
          name="genre"
          value={form.genre}
          onChange={handleChange}
        >
          <option value="Politic">Politic</option>
          <option value="Business">Business</option>
          <option value="Sport">Sport</option>
          <option value="Other">Other</option>
        </select>

        <label>
          <input
            type="checkbox"
            name="isPrivate"
            checked={form.isPrivate}
            onChange={handleChange}
          />
          {' '}Private
        </label>

        <div className="actions">
          <button className="button" type="submit">
            Save
          </button>
        </div>
      </form>
    </div>
  );
}