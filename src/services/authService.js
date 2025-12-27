export const authService = {
  register: (userData) => {
    localStorage.setItem("finmind_user", JSON.stringify(userData));
    return userData;
  },
  getUser: () => JSON.parse(localStorage.getItem("finmind_user")),
  logout: () => localStorage.removeItem("finmind_user")
};