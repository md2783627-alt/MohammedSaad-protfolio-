// window.load ইভেন্ট: পুরো পেজ লোড হওয়ার পর ফাংশনগুলো চালাবে
window.addEventListener('load', () => {
    // টাইপিং অ্যানিমেশনের জন্য ফাংশন কল
    typeWriter();
    
    // সেকশনগুলোকে অ্যানিমেশনের সাথে দেখানোর জন্য
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.classList.add('show');
        }, 120 * index); // প্রতিটি সেকশন পর্যায়ক্রমে দেখাবে
    });
});

// টাইপিং অ্যানিমেশন
const text = 'Student at Pahartali College, Chattogram';
const typedEl = document.getElementById('typed');
let idx = 0;

function typeWriter() {
    if (idx < text.length) {
        typedEl.textContent = text.slice(0, idx + 1);
        idx++;
        setTimeout(typeWriter, 60); // প্রতি 60 মিলিসেকেন্ডে একটি করে অক্ষর টাইপ হবে
    } else {
        // টাইপিং শেষ হলে কার্সরটি অদৃশ্য হয়ে যাবে
        typedEl.style.borderRight = '2px solid transparent';
    }
}

// ডার্ক/লাইট মোড টগল
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// ব্যবহারকারীর আগের পছন্দ localStorage থেকে লোড করা
const preferredTheme = localStorage.getItem('theme') || 'dark';
if (preferredTheme === 'light') {
    body.setAttribute('data-theme', 'light');
    themeToggle.checked = true;
} else {
    body.setAttribute('data-theme', 'dark');
    themeToggle.checked = false;
}

// টগল বাটনে ক্লিক করলে থিম পরিবর্তন এবং পছন্দ সেভ করা
themeToggle.addEventListener('change', () => {
    if (themeToggle.checked) {
        body.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    }
});
