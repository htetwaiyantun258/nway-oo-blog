document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = mainNav.querySelectorAll('a');

    // 1. Mobile Menu Toggle Functionality
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            
            // Icon ကို ပြောင်းလဲပေးရန်
            const icon = menuToggle.querySelector('i');
            if (mainNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times'); // Close Icon (X)
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars'); // Menu Icon
            }
        });
    }

    // 2. Mobile Menu ဖွင့်ထားစဉ် Link တစ်ခုနှိပ်ပြီးပါက ပိတ်ရန်
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                menuToggle.querySelector('i').classList.remove('fa-times');
                menuToggle.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    // 3. Simple Form Submission Handling (For testing purposes)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('စုံစမ်းမေးမြန်းမှုကို ပေးပို့ပြီးပါပြီ။ မကြာခင် ဆက်သွယ်ပါမည်။ (This is a demo)');
            // Production အတွက် ဒီနေရာမှာ Laravel Backend/API ကို ခေါ်ရပါမယ်
            contactForm.reset();
        });
    }
});