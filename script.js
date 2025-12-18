// Tema o‘zgartirish (light/dark)
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const btn = document.getElementById('themeBtn');
    btn.textContent = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
}

// Ism bilan salomlashuv (agar kerak bo‘lsa)
function setUsername() {
    const input = document.getElementById('usernameInput');
    const greet = document.getElementById('usernameGreet');
    let name = input.value.trim();
    if (name.length > 0) {
        greet.style.display = 'inline';
        greet.textContent = `Salom, ${name}! Xush kelibsiz!`;
        input.style.display = "none";
        input.nextElementSibling.style.display = "none";
    }
}

// Modal oynani ochish/yopish (agar kerak bo‘lsa)
function showInfo() {
    document.getElementById('infoModal').style.display = 'block';
}
function closeInfo() {
    document.getElementById('infoModal').style.display = 'none';
}
window.onclick = function (event) {
    if (event.target == document.getElementById('infoModal')) closeInfo();
}

// Onlayn ariza formasi (demo, backend yo‘q)
document.getElementById('applyForm').onsubmit = function (e) {
    e.preventDefault();
    document.getElementById('formMsg').textContent = "Arizangiz qabul qilindi! Tez orada aloqaga chiqamiz.";
    this.reset();
    setTimeout(() => { document.getElementById('formMsg').textContent = ""; }, 6000);
}

// TALABALAR FIKRLARI SLAYDERI
const testimonials = [
    {
        text: "EduMarkaz yordamida IELTS 6.5 oldim va chet elda o‘qish orzum amalga oshdi!",
        name: "Ziyoda K."
    },
    {
        text: "Dasturlash kursi juda amaliy va qiziqarli. Portfolio loyihamni birga yaratdik!",
        name: "Abdulaziz N."
    },
    {
        text: "O‘qituvchilarimiz har bir o‘quvchiga individual yondashadi. Natijadan xursandman.",
        name: "Malika S."
    },
    {
        text: "Matematika kursidan keyin testlardan 90% dan yuqori natija oldim!",
        name: "Baxtiyor J."
    },
    {
        text: "Speak-up klublari orqali ingliz tilida bemalol so‘zlasha boshladim.",
        name: "Sardor T."
    }
];
let testimonialIndex = 0;
function showTestimonial() {
    const data = testimonials[testimonialIndex];
    document.getElementById('testimonialSlider').innerHTML = `
        <span>"${data.text}"</span>
        <span class="testimonial-name">– ${data.name}</span>
    `;
}
function prevTestimonial() {
    testimonialIndex = (testimonialIndex - 1 + testimonials.length) % testimonials.length;
    showTestimonial();
}
function nextTestimonial() {
    testimonialIndex = (testimonialIndex + 1) % testimonials.length;
    showTestimonial();
}
// Avtomatik aylanadi (ixtiyoriy)
// setInterval(nextTestimonial, 9000);
showTestimonial();