
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5001";

// Shared API response handler.
async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || `Request failed with status ${response.status}`
    );
  }

  return data;
}

// Register a new student account.
export async function signupUser(username, email, password) {
  const response = await fetch(`${API_URL}/api/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ username, email, password })
  });

  return handleResponse(response);
}

// Log in an existing student.
export async function loginUser(email, password) {
  const response = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });

  return handleResponse(response);
}

// Retrieve protected dashboard information.
export async function getProtectedData(token) {
  const response = await fetch(`${API_URL}/api/protected`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json"
    }
  });

  if (response.status === 401) {
    throw new Error("401: Your session is invalid or has expired.");
  }

  if (response.status === 403) {
    throw new Error("403: You do not have permission to access this resource.");
  }

  return handleResponse(response);
}
