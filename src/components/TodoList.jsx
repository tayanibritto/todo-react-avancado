import { useMemo } from 'react';
import { useTarefas } from '../hooks/useTarefas';
import TodoItem from './TodoItem';
import EmptyState from './EmptyState';

const TodoList = () => {
    const { tarefas, filtro, toggleTarefa, removeTarefa } = useTarefas();

    // Filtra as tarefas com base no filtro selecionado
    const filtroTarefas = useMemo(() => {
        switch (filtro) {
            case 'completa':
                return tarefas.filter((tar) => tar.completa);
            case 'pendente':
                return tarefas.filter((tar) => !tar.completa);
            case 'todas':
            default:
                return tarefas;
        }
    }, [tarefas, filtro]);

    // Contagem memorizada
    const qtdeTarefas = useMemo(() => {
        const total = tarefas.length;
        const completa = tarefas.filter((tar) => tar.completa).length;
        const pendente = total - completa;
        return { total, completa, pendente };
    }, [tarefas]);

    if (!filtroTarefas.length) {
        return <EmptyState message="Nenhuma tarefa encontrada." />;
    }

    return (
        <div className="mt-5 mb-5 mx-2">

            <div className="fs-4 mt-4 mb-4 d-flex justify-content-center gap-3 flex-wrap">
                <p className="text-secondary">♦ Total: {qtdeTarefas.total}</p>
                <p className="text-success">✔ Completas: {qtdeTarefas.completa}</p>
                <p className="text-danger">✘ Pendentes: {qtdeTarefas.pendente}</p>
            </div>

            <div className="mt-4 mb-4 d-flex justify-content-center">
                <p className="text-dark fs-5">Para marcar/desmarcar uma tarefa como completa, clique no checkbox ao lado da tarefa.</p>
            </div>

            <ul className="list-group">
                {filtroTarefas.map((tarefa) => (
                    <TodoItem
                        key={tarefa.id}
                        tarefa={tarefa}
                        onToggle={() => toggleTarefa(tarefa.id)}
                        onRemove={() => removeTarefa(tarefa.id)}
                    />
                ))}
            </ul>

        </div>
    );
};

export default TodoList;