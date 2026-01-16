import { createContext, useState, useEffect } from 'react';

// Criando o contexto
export const TodoContext = createContext();

// Provedor do contexto
export const TodoProvider = ({ children }) => {
    // Carregando tarefas do localStorage (caso não tenha nenhuma, faz um array vazio)
    const [tarefas, setTarefas] = useState(() => {
        const tarefasSalvas = localStorage.getItem('tarefas');
        return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
    });

    const [filtro, setFiltro] = useState('todas'); 

    // Salva no localStorage toda vez que o usuário alterar tarefa
    useEffect(() => {
        localStorage.setItem('tarefas', JSON.stringify(tarefas));
    }, [tarefas]);

    // Função adicionar nova tarefa
    const adicionarTarefa = (nome) => {
        if (!nome.trim()) return; // Para não adicionar tarefa vazia
        const novaTarefa = {
            id: Date.now(),
            nome,
            completa: false,
        };
        setTarefas ((prev) => [...prev, novaTarefa]);
    };

    // Função para marcar/desmarcar tarefa como completa
    const toggleTarefa = (id) => {
        setTarefas((prev) =>
            prev.map((tar) =>
                tar.id === id ? { ...tar, completa: !tar.completa } : tar
            )
        );
    };

    // Função para remover tarefa
    const removeTarefa = (id) => {
        setTarefas((prev) => prev.filter((tar) => tar.id !== id));
    };

    return (
        <TodoContext.Provider
            value={{
                tarefas,
                filtro,
                setFiltro,
                adicionarTarefa,
                toggleTarefa,
                removeTarefa,
            }}
        >
            { children }
        </TodoContext.Provider>
    );
};