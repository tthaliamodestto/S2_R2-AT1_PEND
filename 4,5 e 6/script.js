
// * Tarefa 4: Adicionar e Validar
const inputTarefa = document.getElementById('inputTarefa');
const btnAdicionar = document.getElementById('btnAdicionar');
const mensagem = document.getElementById('mensagem');
const listaTarefas = document.getElementById('listaTarefas');

btnAdicionar.addEventListener('click', () => {
    const texto = inputTarefa.value.trim();

    if (texto === "") {
        mensagem.textContent = "Tarefa vazia!";
        mensagem.className = "fw-bold text-danger mt-3";
        return;
    }

    const li = document.createElement('li');
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    const containerEsquerdo = document.createElement('div');
    containerEsquerdo.className = "d-flex align-items-center gap-2";

    const spanTexto = document.createElement('span');
    spanTexto.textContent = texto;

    // * Conectando com o tarefa6.js
    adicionarCheckbox(li, spanTexto, containerEsquerdo);
    
    containerEsquerdo.appendChild(spanTexto);
    li.appendChild(containerEsquerdo);

    // * Conectando com o tarefa5.js
    adicionarBotaoRemover(li);

    listaTarefas.appendChild(li);

    inputTarefa.value = "";
    mensagem.textContent = "Tarefa adicionada com sucesso";
    mensagem.className = "fw-bold text-success mt-3";
});

// *Tarefa 5: Botão de Remover
function adicionarBotaoRemover(elementoLi) {
    const btnRemover = document.createElement('button');
    btnRemover.textContent = "Remover";
    btnRemover.className = "btn btn-danger btn-sm";

    btnRemover.addEventListener('click', () => {
        elementoLi.remove();
    });

    elementoLi.appendChild(btnRemover);
}

// * Tarefa 6: Marcar como Concluída
function adicionarCheckbox(elementoLi, spanTexto, container) {
    const checkbox = document.createElement('input');
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input m-0";

    checkbox.addEventListener('change', () => {
        if (checkbox.checked) {
            spanTexto.style.textDecoration = "line-through";
            spanTexto.classList.add("text-muted");
        } else {
            spanTexto.style.textDecoration = "none";
            spanTexto.classList.remove("text-muted");
        }
    });

    container.appendChild(checkbox);
}