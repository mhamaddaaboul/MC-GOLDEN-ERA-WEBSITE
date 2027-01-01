const API = process.env.REACT_APP_API_URL || "http://localhost:5000";

// All frontend requests use fetch(), as shown in the CSCI426 backend/React examples.
export async function apiRequest(path, method = "GET", body = null, user = null) {
  const headers = {
    "Content-Type": "application/json"
  };

  // Protected administrator routes check both the ID and password in the users table.
  if (user) {
    headers["user-id"] = user.UserID;
    headers["user-password"] = user.LoginPassword;
  }

  const options = {
    method,
    headers
  };

  if (body !== null) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(API + path, options);
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "The request could not be completed.");
  }

  return data;
}

export default API;
