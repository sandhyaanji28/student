// storage.js
class StorageService {
    static init() {
        if (!localStorage.getItem('oes_users')) {
            localStorage.setItem('oes_users', JSON.stringify([]));
        }
        if (!localStorage.getItem('oes_results')) {
            localStorage.setItem('oes_results', JSON.stringify([]));
        }
        // Admin Seed
        const users = JSON.parse(localStorage.getItem('oes_users'));
        if (!users.find(u => u.email === 'admin@system.com')) {
            users.push({
                id: Date.now(),
                name: 'Admin User',
                email: 'admin@system.com',
                password: 'admin',
                role: 'admin',
                joined: new Date().toISOString()
            });
            localStorage.setItem('oes_users', JSON.stringify(users));
        }
    }

    static getData(key) {
        return JSON.parse(localStorage.getItem(key)) || [];
    }

    static saveData(key, data) {
        localStorage.setItem(key, JSON.stringify(data));
    }

    static setCurrentUser(user) {
        localStorage.setItem('oes_current_user', JSON.stringify(user));
    }

    static getCurrentUser() {
        return JSON.parse(localStorage.getItem('oes_current_user'));
    }

    static logout() {
        localStorage.removeItem('oes_current_user');
        window.location.href = 'login.html';
    }
}

StorageService.init();