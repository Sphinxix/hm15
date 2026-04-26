export async function registerUser(data) {
  const response = await fetch('/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Registration failed');
  }

  return result;
}

export async function loginUser(data) {
  const response = await fetch('/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Login failed');
  }

  return result;
}

export async function getCurrentUser(token) {
  const response = await fetch('/user', {
    headers: {
      Authorization: token,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Unauthorized');
  }

  return result;
}