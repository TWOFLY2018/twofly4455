const UserStorage = {
  saveUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  },
  getUser() {
    const u = localStorage.getItem('currentUser');
    return u ? JSON.parse(u) : null;
  },
  logout() {
    localStorage.removeItem('currentUser');
  },
  isLoggedIn() {
    return this.getUser() !== null;
  }
};