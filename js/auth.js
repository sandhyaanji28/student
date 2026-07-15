// auth.js
class AuthService {
    static register(name, email, password) {
        const users = StorageService.getData('oes_users');
        if (users.find(u => u.email === email)) {
            throw new Error('Email already exists');
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password, // In a real app, hash this
            role: 'student',
            joined: new Date().toISOString()
        };

        users.push(newUser);
        StorageService.saveData('oes_users', users);
        return newUser;
    }

    static login(email, password) {
        const users = StorageService.getData('oes_users');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (!user) {
            throw new Error('Invalid email or password');
        }

        StorageService.setCurrentUser(user);
        return user;
    }

    static checkAuth() {
        const user = StorageService.getCurrentUser();
        const path = window.location.pathname;
        
        if (!user && !path.includes('login.html') && !path.includes('register.html') && !path.includes('index.html')) {
            window.location.href = 'login.html';
        }
        
        if (user && (path.includes('login.html') || path.includes('register.html'))) {
            window.location.href = 'dashboard.html';
        }
    }
}

AuthService.checkAuth();