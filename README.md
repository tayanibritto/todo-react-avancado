Título: Lista de Tarefas - To-Do List

Descrição: Aplicação de lista de tarefas (To-do list) que utiliza recursos avançados de React. Foram aplicados hooks, hooks customizados, memoization e Context API, promovendo organização, reuso de lógica e performance.

Tecnologias utilizadas: React.js · JSX (JavaScript eXtension) · Node.js
- useState: é utilizado para gerenciar o estado global da lista de tarefas em TodoContext.jsx
- useEffect: é utilizado para persistir dados no localStorage em TodoContext.jsx, garantindo a persistência sempre que é alterado algum estado das "tarefas".
- Context API: O TodoProvider fornece variáveis e funções para toda a aplicação via TodoContext.jsx.
- useContext: O useTarefas encapsula useContext em TodoContext e é usado em outros componentes (TodoList, TodoInput e Filters).
- Hooks customizados: useTarefas (encapsula acesso ao contexto) e useInput (encapsula controle de input).
- Memoization: Utilizado useMemo em TodoList (para filtrar tarefas e calcular a quantidade de tarefas) e em Filters.jsx (para memoizar opções de filtro).

Pré-requisitos: Navegador atualizado (projeto foi testado e funciona no Google Chrome Versão 143.0.7499.193 64 bits - Caso utilize este navegador, recomenda-se tal versão ou superior).

Instalação:

Passos para clonar e rodar: git clone https://github.com/tayanibritto/todo-react-avancado.git · cd todo-react-avancado · npm install · npm run dev · copiar e colar a URL que o terminal mostrar (geralmente http://localhost:5173) · É necessário ter o Node.js instalado.

Como usar: Digitar uma tarefa no campo e clicar em Adicionar ou apertar a tecla Enter. Você pode clicar no checkbox de cada tarefa para marcá-la como concluída ou para desmarcar, que vai devolvê-la como pendente. Você pode utilizar os filtros para filtrar as tarefas pendentes ou completas (concluídas), bem como voltar para a lista de todas as tarefas.

Estrutura do Projeto:
- src/
    - components/
        - EmptyState.jsx
        - Filters.jsx
        - TodoInput.jsx
        - TodoItem.jsx
        - TodoList.jsx
    - contexts/
        - TodoContext.jsx
    - hooks/
        - useInput.jsx
        - useTarefas.jsx
    - App.jsx
    - main.jsx
- .gitignore
- index.html
- package-lock.json
- package.json
- vite.config.js


Observações: É necessário ter o Node.js instalado para o projeto funcionar.
