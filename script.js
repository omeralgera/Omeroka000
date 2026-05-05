// التنقل السلس
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// القائمة للموبايل
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// إغلاق القائمة بعد الضغط على رابط
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// معالجة الفورم
const form = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    if (name && phone && message) {
        formMsg.style.color = '#198754';
        formMsg.textContent = 'تم استلام طلبك بنجاح! سنتواصل معك خلال دقائق.';
        form.reset();
        
        // رابط واتساب محدث
        // window.open(`https://wa.me/249123456789?text=الاسم: ${name}%0Aالهاتف: ${phone}%0Aالرسالة: ${message}`);
    } else {
        formMsg.style.color = '#dc3545';
        formMsg.textContent = 'الرجاء ملء جميع الحقول';
    }
});

// تغيير لون النافبار عند السكرول
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = '#0a58ca';
    } else {
        navbar.style.background = '#0d6efd';
    }
});