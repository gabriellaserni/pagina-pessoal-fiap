// ── 1. MENU MOBILE ──
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.textContent = isOpen ? '✕' : '☰';
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.textContent = '☰';
    });
});


// ── 2. ACCORDION ──
document.querySelectorAll('.accordion').forEach(acc => {
    acc.addEventListener('toggle', () => {
        const summary = acc.querySelector('summary');
        summary.textContent = acc.open
            ? '▼ Ver Habilidades'
            : '▶ Ver Habilidades';
    });
});


// ── 3. BOTÃO VOLTAR AO TOPO ──
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 300);
});

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ── 4. VALIDAÇÃO DO FORMULÁRIO ──
const form = document.querySelector('.contact-form');

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome');
    const email = document.getElementById('email');
    const mensagem = document.getElementById('mensagem');

    // Remove erros anteriores
    document.querySelectorAll('.erro-msg').forEach(el => el.remove());
    document.querySelectorAll('.campo-erro').forEach(el => el.classList.remove('campo-erro'));

    let valido = true;

    // Valida nome (mínimo 3 caracteres, só letras)
    if (!/^[a-zA-ZÀ-ÿ\s]{3,}$/.test(nome.value.trim()) || /\d/.test(nome.value)) {
        mostrarErro(nome, 'Nome deve ter pelo menos 3 caracteres e conter apenas letras');
        valido = false;
    }

    // Valida e-mail
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        mostrarErro(email, 'Digite um e-mail válido (exemplo@dominio.com)');
        valido = false;
    }

    // Valida mensagem (mínimo 10 caracteres)
    if (mensagem.value.trim().length < 10) {
        mostrarErro(mensagem, 'Mensagem deve ter pelo menos 10 caracteres');
        valido = false;
    }

    if (valido) {
        // Console.log com os dados
        console.log('Dados enviados:', {
            nome: nome.value.trim(),
            email: email.value.trim(),
            mensagem: mensagem.value.trim()
        });

        // Exibe mensagem de sucesso no lugar do form
        form.innerHTML = `
            <div class="sucesso-msg">
                <p>✔ <strong>Mensagem enviada com sucesso!</strong></p>
                <p>Obrigado por entrar em contato, ${nome.value.trim()}! Retornarei em breve.</p>
            </div>
        `;
    }
});

function mostrarErro(campo, mensagem) {
    campo.classList.add('campo-erro');
    const erro = document.createElement('span');
    erro.classList.add('erro-msg');
    erro.textContent = '⚠ ' + mensagem;
    campo.parentElement.appendChild(erro);
}
