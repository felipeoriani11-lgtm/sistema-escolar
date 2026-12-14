const usuarioLogado = localStorage.getItem('usuarioLogado');
if (!usuarioLogado) window.location.href = 'index.html';
document.getElementById('boasVindas').textContent = `Olá, ${usuarioLogado}`;

document.getElementById('btnSair').addEventListener('click', function() {
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'index.html';
});

document.getElementById('formCadastro').addEventListener('submit', function(event) {
    event.preventDefault();

    const novoAluno = {
        id: Date.now(),
        nome: document.getElementById('nome').value.trim(),
        matricula: document.getElementById('matricula').value.trim(),
        curso: document.getElementById('curso').value,
        email: document.getElementById('email').value.trim()
    };

    const alunos = JSON.parse(localStorage.getItem('alunos')) || [];
    alunos.push(novoAluno);
    localStorage.setItem('alunos', JSON.stringify(alunos));

    document.getElementById('msgSucesso').textContent = 'Aluno cadastrado com sucesso!';
    this.reset();

    setTimeout(() => {
        document.getElementById('msgSucesso').textContent = '';
    }, 3000);
});
