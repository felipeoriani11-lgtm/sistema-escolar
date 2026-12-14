const usuarioLogado = localStorage.getItem('usuarioLogado');
if (!usuarioLogado) {
    window.location.href = 'index.html';
}
document.getElementById('boasVindas').textContent = `Olá, ${usuarioLogado}`;
const alunos = JSON.parse(localStorage.getItem('alunos')) || [];
document.getElementById('totalAlunos').textContent = alunos.length;
document.getElementById('btnSair').addEventListener('click', function() {
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'index.html';
});
