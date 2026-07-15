// app.js
document.addEventListener('DOMContentLoaded', () => {
    // 1. Handle Shared Sidebar
    const nav = document.getElementById('sidebarNav');
    if (nav) {
        nav.innerHTML = `
            <div class="logo">
                <div class="logo-icon">O</div>
                <span>ExamPro</span>
            </div>
            <ul class="nav-links">
                <li class="${window.location.pathname.includes('dashboard') ? 'active' : ''}"><a href="dashboard.html">Dashboard</a></li>
                <li class="${window.location.pathname.includes('exam') ? 'active' : ''}"><a href="exam.html">Take Exam</a></li>
                <li class="${window.location.pathname.includes('leaderboard') ? 'active' : ''}"><a href="leaderboard.html">Leaderboard</a></li>
                <li class="${window.location.pathname.includes('profile') ? 'active' : ''}"><a href="profile.html">Profile</a></li>
                <li class="${window.location.pathname.includes('settings') ? 'active' : ''}"><a href="settings.html">Settings</a></li>
            </ul>
            <button onclick="StorageService.logout()" class="logout-btn">Logout</button>
        `;
    }

    // 2. Load Theme
    const savedTheme = localStorage.getItem('oes_theme') || 'light';
    document.body.setAttribute('data-theme', savedTheme);
});