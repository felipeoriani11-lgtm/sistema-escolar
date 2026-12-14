const usuarioLogado = localStorage.getItem('usuarioLogado');
if (!usuarioLogado) window.location.href = 'index.html';
document.getElementById('boasVindas').textContent = `Olá, ${usuarioLogado}`;

document.getElementById('btnSair').addEventListener('click', function() {
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'index.html';
});

function renderizarTabela() {
    const tbody = document.getElementById('tabelaAlunos');
    const alunos = JSON.parse(localStorage.getItem('alunos')) || [];

    if (alunos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="vazio">Nenhum aluno cadastrado ainda.</td></tr>';
        return;
    }

    tbody.innerHTML = alunos.map(aluno => `
        <tr>
            <td>${aluno.matricula}</td>
            <td>${aluno.nome}</td>
            <td>${aluno.curso}</td>
            <td>${aluno.email}</td>
            <td>
                <button class="btn-excluir" onclick="excluirAluno(${aluno.id})">Excluir</button>
            </td>
        </tr>
    `).join('');
}

function excluirAluno(id) {
    if (confirm('Deseja realmente excluir este aluno?')) {
        let alunos = JSON.parse(localStorage.getItem('alunos')) || [];
        alunos = alunos.filter(aluno => aluno.id !== id);
        localStorage.setItem('alunos', JSON.stringify(alunos));
        renderizarTabela();
    }
}

renderizarTabela();
