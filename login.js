function showNotification(message, type = 'info', duration = 3000){
    const notification = document.getElementById('notification');
    notification.className = 'notification show ' + type;
    notification.textContent = message;
    notification.classList.add('show');
    setTimeout(() => {
        notification.classList.remove('show');
    }, duration);
}
const validUsers = {
    'admin': 'password123',
    'user': 'user123',
    'test': 'test123',
    'mattu': '123456'
};

function handleLogin(){
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    if(!username){
        showNotification('⚠️ Please enter username', 'error', 3000);
        return;
    }
    
    if(!password){
        showNotification('⚠️ Please enter password', 'error', 3000);
        return;
    }
    
    // Login successful for any username and password combination
    showNotification('✅ Login successful! Welcome ' + username, 'success', 3000);
    usernameInput.value = '';
    passwordInput.value = '';
    setTimeout(() => {
        console.log('User logged in successfully');
    }, 2000);
}

document.addEventListener('DOMContentLoaded', function(){
    const loginBtn = document.getElementById('loginBtn');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    loginBtn.addEventListener('click', handleLogin);
    usernameInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleLogin();
    });

    passwordInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') handleLogin();
    });
    
    showNotification('ℹ️ Please login to continue', 'info', 2000);
});
