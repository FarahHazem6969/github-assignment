const root = document.documentElement
root.classList.add('js');

// 1. Mobilenmenu toggle
const menu=document.getElementById('menu');
menu.addEventListener('click',()=>{
    const open = document.getElementById('nav').classList.toggle('open');
    menu.setAttribute('aria-expanded',open);
});

// 2. Saved theme
const themeButton = document.getElementById('theme');
function setTheme(theme) {
    root.dataset.theme = theme;
    themeButton.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
}
let saved = 'light';
try { saved = localStorage.getItem('theme') || 'light'; } catch(e) {}
setTheme(saved);    
themeButton.addEventListener('click',()=>{
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try { localStorage.setItem('theme',next); } catch(e) {}
});

// 3. Project filter
const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click',()=>{
filters.forEach(b => b.setAttribute('aria-pressed', b === button));
    document.querySelectorAll('.project-card').forEach(card => {
        card.hidden = button.dataset.filter !== 'all' && card.dataset.type !== button.dataset.filter;
    });
}));

// 4. Form validation
const form = document.getElementById('form')
if (form) form.addEventListener('submit',async event => {
    event.preventDefault();
    let valid = true;
    ['name','email', 'message'].forEach(id => {
        const field = document.getElementById(id);
        let error = '';
        if (!field.value.trim()) error = 'This field is required';
         else if (id === 'email' && !field.value.includes('@')) error = 'Please enter a valid email address';
            document.getElementById(id + '-error').textContent = error;
         field.setAttribute('aria-invalid', Boolean(error));
            if (error) valid = false;
        });
        const status = document.getElementById('status');
        status.textContent = '';
        if (!valid) return; 
            try {
                const response = await fetch('/',{method:'POST', body: new URLSearchParams(new FormData(form))});
                if (!response.ok) throw new Error();
                    form.reset();
                    status.textContent = 'Message sent successfully!';
                } catch (e) {
                    status.textContent = 'There was an error sending your message. Please try again later.';
                }
    });