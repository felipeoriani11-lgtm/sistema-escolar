document.getElementById('formLogin').addEventListener('submit', function(event) {
    event.preventDefault();

    const usuario = document.getElementById('usuario').value.trim();
    const senha = document.getElementById('senha').value.trim();
    const mensagemErro = document.getElementById('mensagemErro');

    if (usuario === 'admin' && senha === '1234') {
        localStorage.setItem('usuarioLogado', usuario);
        window.location.href = 'dashboard.html';
    } else {
        mensagemErro.textContent = 'Usuário ou senha inválidos!';
    }
});
