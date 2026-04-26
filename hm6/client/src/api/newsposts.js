const API = '/api/newsposts';

export async function getAll(page = 0, size = 10) {
  const res = await fetch(`${API}?page=${page}&size=${size}`);
  if (!res.ok) {
    throw new Error('Failed to fetch news');
  }
  return res.json();
}

export async function getNewsById(id) {
  const res = await fetch(`${API}/${id}`);
  if (!res.ok) {
    throw new Error('Failed to fetch news item');
  }
  return res.json();
}

export async function createNews(data) {
  const token = localStorage.getItem('token');

  const response = await fetch('/api/newsposts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: token || '',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to create news');
  }

  return result;
}

export async function updateNews(id, data) {
  const token = localStorage.getItem('token');

  const response = await fetch(`/api/newsposts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: token || '',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Failed to update news');
  }

  return result;
}

export async function deleteNews(id) {
  const res = await fetch(`${API}/${id}`, {
    method: 'DELETE',
  });

  if (!res.ok) {
    throw new Error('Failed to delete news');
  }
}