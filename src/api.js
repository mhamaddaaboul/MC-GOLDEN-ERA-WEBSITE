const API = "http://localhost:5000";
export function getUserConfig(user) {
  return { headers: { "user-id": user ? user.UserID : "" } };
}
export default API;
