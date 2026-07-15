// js/dashboard.js
document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('oes_current_user'));
    const allResults = JSON.parse(localStorage.getItem('oes_results') || "[]");

    if (!user) {
        window.location.href = 'login.html';
        return;
    }

    // Set UI Details
    document.getElementById('userName').innerText = user.name;
    document.getElementById('welcomeText').innerText = `Welcome back, ${user.name.split(' ')[0]}`;
    document.getElementById('userAvatar').src = `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`;

    // Calculate Highest Score for this specific user
    const myResults = allResults.filter(r => r.userName === user.name);
    
    const scoreEl = document.getElementById('highScore');
    if (myResults.length > 0) {
        const bestScore = Math.max(...myResults.map(r => r.percentage || 0));
        
        // Count-up animation
        let current = 0;
        const interval = setInterval(() => {
            if (current >= bestScore) {
                scoreEl.innerText = bestScore + "%";
                clearInterval(interval);
            } else {
                current++;
                scoreEl.innerText = current + "%";
            }
        }, 15);
    } else {
        scoreEl.innerText = "0%";
    }
});