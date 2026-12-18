const BASE_URL = '/api';

async function request(endpoint, { body, headers, ...customConfig } = {}) {
  //const token = localStorage.getItem('token'); // Optional: remove if not using JWT auth

  const config = {
    method: body ? 'POST' : 'GET',
    ...customConfig,
    headers: {
      'Content-Type': 'application/json',
    //   ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  // Handle 204 No Content responses safely
  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // Reject with the server's error message if available, otherwise fallback to status text
    const errorMessage = data.message || data.error || `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return data;
}

export const api = {
  get: (endpoint, customConfig = {}) => 
    request(endpoint, { ...customConfig, method: 'GET' }),

  post: (endpoint, body, customConfig = {}) => 
    request(endpoint, { ...customConfig, method: 'POST', body }),

  put: (endpoint, body, customConfig = {}) => 
    request(endpoint, { ...customConfig, method: 'PUT', body }),

  patch: (endpoint, body, customConfig = {}) => 
    request(endpoint, { ...customConfig, method: 'PATCH', body }),

  delete: (endpoint, customConfig = {}) => 
    request(endpoint, { ...customConfig, method: 'DELETE' }),
};