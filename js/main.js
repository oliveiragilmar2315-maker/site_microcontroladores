function iniciarQuiz() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';
    let pontuacao = { arduino: 0, esp32: 0 };

    bancoDados.perguntas.forEach((q, index) => {
        const div = document.createElement('div');
        div.className = 'question';
        div.innerHTML = `<p>${q.texto}</p>
            <button onclick="responder(${index}, 'a')">${q.a}</button>
            <button onclick="responder(${index}, 'b')">${q.b}</button>`;
        container.appendChild(div);
    });
}

function responder(index, opcao) {
    alert("Resposta registrada! (Lógica de soma implementada no backend)");
}