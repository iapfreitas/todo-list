
const listaTarefas = document.getElementById('lista-tarefas');
const contadorTexto = document.getElementById('contador');

const barraProgresso = document.getElementById('barra-progresso');

const inputTarefa = document.getElementById('input-tarefa');
const btnAdicionar = document.getElementById('btn-adicionar');

// contador das checkbox
function atualizarContador() {
    const todas = document.querySelectorAll('.check-tarefa');
    const marcadas = document.querySelectorAll('.check-tarefa:checked');
    const total = todas.length;
    const concluidas = marcadas.length;


    // Escreve o novo resultado na tela
    contadorTexto.textContent = `${concluidas}/${total} feito`;
    // concluidas + "/" + total + "done"

    //operador ternário para não dividir por 0 caso apague as tarefas
    const porcentagem = total === 0 ? 0 : (concluidas/total) * 100;
    
    barraProgresso.style.width = `${porcentagem}%`;
    }

listaTarefas.addEventListener('change', atualizarContador);

function adicionarTarefa() {
    const texto = inputTarefa.value.trim();

    if (texto === '') {
        return;
    }

    const novoItem = document.createElement('li');
    novoItem.classList.add('item-tarefa');
    novoItem.innerHTML = `
        <label class="checkbox-container">
            <input type="checkbox" class="check-tarefa">
            <span class="bolinha"></span>
            <span class="texto-tarefa">${texto}</span>
        </label>
    `;

    listaTarefas.appendChild(novoItem);
    inputTarefa.value = '';
    atualizarContador();

}

btnAdicionar.addEventListener('click', adicionarTarefa);