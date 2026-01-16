import { useContext } from 'react';
import { TodoContext } from '../contexts/TodoContext';

// Hook customizado para usar o contexto de tarefas
export const useTarefas = () => {
    const context = useContext(TodoContext);

    // Verifica se o hook está sendo usado dentro do provider
    if (!context) {
        throw new Error('useTarefas precisa ser usado dentro do TodoProvider');
    }

    return context;
}