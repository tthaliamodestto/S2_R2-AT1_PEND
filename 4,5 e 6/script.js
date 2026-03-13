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

    const checkbox = document.createElement('input');
        checkbox.type = "checkbox";
    
        checkbox.className = "form-check-input m-0";

    const spanTexto = document.createElement('span');
   
    spanTexto.textContent = texto;

    const btnRemover = document.createElement('button');
   
    btnRemover.textContent = "Remover";
  
    btnRemover.className = "btn btn-danger btn-sm";

    checkbox.addEventListener('change', () => {
     
        if (checkbox.checked) {
        
            spanTexto.style.textDecoration = "line-through";
        
            spanTexto.classList.add("text-muted");
      
        } else {
           
            spanTexto.style.textDecoration = "none";
           
           
         spanTexto.classList.remove("text-muted");
        
        }
    });

    btnRemover.addEventListener('click', () => {
        li.remove();
    });

    containerEsquerdo.appendChild(checkbox);
    containerEsquerdo.appendChild(spanTexto);
    li.appendChild(containerEsquerdo);
    li.appendChild(btnRemover);
    listaTarefas.appendChild(li);

    inputTarefa.value = "";
    mensagem.textContent = "Tarefa adicionada com sucesso!";
    mensagem.className = "fw-bold text-success mt-3";
});