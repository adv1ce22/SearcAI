// Модуль авторизации через localStorage

const Auth = {
    // Получить всех пользователей
    getUsers() {
        return JSON.parse(localStorage.getItem('users') || '[]');
    },

    // Сохранить всех пользователей
    saveUsers(users) {
        localStorage.setItem('users', JSON.stringify(users));
    },

    // Получить текущего пользователя
    getCurrentUser() {
        return JSON.parse(localStorage.getItem('currentUser') || 'null');
    },

    // Сохранить текущего пользователя
    setCurrentUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
    },

    // Удалить текущего пользователя (выход)
    logout() {
        localStorage.removeItem('currentUser');
        window.location.reload();
    },

    // Регистрация нового пользователя
    register(name, email, password) {
        const users = this.getUsers();
        
        // Проверка существования email
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Этот email уже зарегистрирован' };
        }

        const newUser = {
            id: Date.now(),
            name: name.trim(),
            email: email.trim(),
            password: password,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        this.saveUsers(users);
        this.setCurrentUser(newUser);
        
        return { success: true, message: 'Регистрация успешна!' };
    },

    // Вход в аккаунт
    login(email, password) {
        const users = this.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (!user) {
            return { success: false, message: 'Неверный email или пароль' };
        }

        this.setCurrentUser(user);
        return { success: true, message: 'Вход выполнен!' };
    },

    // Обновить данные пользователя
    updateProfile(updates) {
        const currentUser = this.getCurrentUser();
        if (!currentUser) return;

        const users = this.getUsers();
        const index = users.findIndex(u => u.id === currentUser.id);

        if (index !== -1) {
            users[index] = { ...users[index], ...updates };
            this.saveUsers(users);
            this.setCurrentUser(users[index]);
        }
    },

    // Создать HTML профиля пользователя
    createProfileHTML(user) {
        return `
            <div class="user-profile" id="userProfile">
                <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
                <span class="user-name">${user.name}</span>
                <button class="btn-logout" onclick="Auth.logout()" title="Выйти">
                    <i class="fas fa-sign-out-alt"></i>
                </button>
            </div>
        `;
    },

    // Обновить UI шапки в зависимости от состояния авторизации
    updateHeader() {
        const user = this.getCurrentUser();
        const authContainer = document.getElementById('authContainer');
        const authButtons = document.getElementById('authButtons');
        
        // Если пользователь авторизован
        if (user) {
            const profileHTML = this.createProfileHTML(user);
            
            // Обновляем authContainer (для основных страниц)
            if (authContainer) {
                authContainer.innerHTML = profileHTML;
            }
            
            // Обновляем authButtons (для страниц входа/регистрации)
            if (authButtons) {
                authButtons.innerHTML = profileHTML;
            }
        } else {
            // Если пользователь не авторизован - показываем кнопки входа
            if (authContainer) {
                authContainer.innerHTML = `
                    <a href="sign.html" class="login-btn">Войти</a>
                `;
            }
            
            if (authButtons) {
                authButtons.innerHTML = `
                    <button class="btn btn-secondary" onclick="window.location.href='register.html'">
                        <i class="fas fa-user-plus"></i> Регистрация
                    </button>
                    <button class="btn btn-primary" onclick="window.location.href='sign.html'">
                        <i class="fas fa-sign-in-alt"></i> Войти
                    </button>
                `;
            }
        }
    }
};

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    Auth.updateHeader();
});
