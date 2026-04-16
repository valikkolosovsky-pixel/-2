// Логіка бургер-меню
const burger = document.getElementById('burger');
const navLinks = document.getElementById('nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('active'); // 
});

// Робота кнопок "Додати в кошик"
const buttons = document.querySelectorAll('.buy-btn');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        button.textContent = 'Додано! ✓';
        button.style.backgroundColor = '#4CAF50';
        
        // Повертаємо назад через 2 секунди
        setTimeout(() => {
            button.textContent = 'Додати в кошик';
            button.style.backgroundColor = '#ff9800';
        }, 2000);
    });
});

// Обробка форми
document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Дякуємо! Ваше повідомлення відправлено.');
    e.target.reset();
});