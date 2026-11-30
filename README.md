# 🎀 To Do List — Lista de Tarefas Interativa

![Prévia do projeto To Do List](./assets/preview.png)

Uma aplicação web de lista de tarefas com visual delicado em tons pastéis, desenvolvida do zero para praticar **manipulação do DOM com JavaScript puro (Vanilla JS)**, estruturação semântica em HTML5 e estilização com variáveis CSS.

## ✨ Funcionalidades
- **Adição dinâmica de tarefas:** cria novos itens diretamente na tela a partir do campo de texto.
- **Contagem e barra de progresso em tempo real:** recalcula automaticamente a porcentagem de conclusão a cada clique.
- **Feedback visual:** risca o texto e preenche o marcador circular assim que a tarefa é concluída.

## 🧠 Como funciona o JavaScript do projeto

Toda a interatividade da página foi construída em JavaScript puro, dividida em três partes principais:

1. **Manipulação dinâmica do DOM (`createElement` e `appendChild`):**
   Quando o usuário digita uma tarefa e clica no botão `+`, a função `adicionarTarefa()` valida se o campo não está vazio (`.trim()`), fabrica um novo elemento `<li>` na memória com a estrutura do checkbox personalizado e o insere na lista `<ul>` sem precisar recarregar a página.

2. **Delegação de eventos (`addEventListener`):**
   Em vez de criar um ouvinte de clique separado para cada nova tarefa adicionada, a lista mãe (`#lista-tarefas`) escuta o evento `change`. Assim, qualquer checkbox criado dinamicamente já dispara a atualização do progresso automaticamente.

3. **Cálculo de progresso em tempo real (`querySelectorAll`):**
   A função `atualizarContador()` conta quantos checkboxes existem no total e quantos estão marcados (`:checked`), calcula a porcentagem concluída (usando um operador ternário para evitar divisão por zero) e atualiza tanto o texto do contador quanto a largura (`style.width`) da barra de progresso.

## 🛠️ Tecnologias utilizadas
- **JavaScript (ES6+):** manipulação do DOM, eventos, template literals e lógica de estado.
- **HTML5:** estrutura semântica (`<header>`, `<main>`, `<section>`, `<time>`).
- **CSS3:** paleta de cores centralizada no `:root`, Flexbox e pseudo-classe `:checked`.