import axios from "axios";

const API = "http://localhost:5000";

export function getCurrentUser() {
  const user = localStorage.getItem("mcge_user");
  if (!user) return null;

  try {
    return JSON.parse(user);
  } catch (err) {
    localStorage.removeItem("mcge_user");
    return null;
  }
}

export function saveCurrentUser(user) {
  localStorage.setItem("mcge_user", JSON.stringify(user));
}

export function clearCurrentUser() {
  localStorage.removeItem("mcge_user");
}

export function getUserConfig() {
  const user = getCurrentUser();

  return {
    headers: {
      "user-id": user ? user.UserID : ""
    }
  };
}

export default API;
