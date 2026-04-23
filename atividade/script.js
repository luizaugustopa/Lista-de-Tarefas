let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefas() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function renderizarTarefas() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    tarefas.forEach((tarefa, index) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = tarefa.texto;

        li.appendChild(span);

        if (tarefa.concluida) {
            li.classList.add("concluida");
        }

        // Marcar como concluída
        li.onclick = () => {
            tarefas[index].concluida = !tarefas[index].concluida;
            salvarTarefas();
            renderizarTarefas();
        };

        // Botão excluir
        const botao = document.createElement("button");
        botao.textContent = "X";
        botao.style.marginLeft = "10px";

        botao.onclick = (e) => {
            e.stopPropagation(); // evita marcar como concluída
            tarefas.splice(index, 1);
            salvarTarefas();
            renderizarTarefas();
        };

        li.appendChild(botao);
        lista.appendChild(li);
    });
}

function adicionarTarefa() {
    const input = document.getElementById("inputTarefa");
    const texto = input.value.trim();

    if (texto === "") {
        return;
    }

    tarefas.push({
        texto: texto,
        concluida: false
    });

    salvarTarefas();
    renderizarTarefas();

    input.value = "";


    // Carregar tarefas ao abrir o site


}

renderizarTarefas();
document.getElementById("inputTarefa").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        adicionarTarefa();
    }
});

function limparTarefas() {
    tarefas = [];
    salvarTarefas();
    renderizarTarefas();
}