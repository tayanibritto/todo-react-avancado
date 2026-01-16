import { useCallback } from 'react';
import useInput from '../hooks/useInput';
import { useTarefas } from '../hooks/useTarefas';

const TodoInput = () => {
    const { adicionarTarefa } = useTarefas();
    const nome = useInput('');

    const handleSubmit = useCallback(
        (e) => {
            e.preventDefault();
            const texto = nome.value.trim().replace(/\s+/g, ' '); // Aceita uso da barra de espaço
            if (!texto)
                return;
            adicionarTarefa(texto);
            nome.reset();
        },
        [adicionarTarefa, nome]
    );

    return (
        // Formulário aceita tanto o botão "Adicionar" quanto o Enter
        <div className="mt-5 mb-5 mx-5">
            <form onSubmit={handleSubmit} className="flex-wrap d-flex justify-content-center">
                <input
                    type="text"
                    placeholder="Digite uma tarefa e clique em Adicionar ou tecle Enter"
                    value={nome.value}
                    onChange={nome.onChange}
                    aria-label="Nova tarefa"
                    className="form-control mb-2"
                />
                <button type="submit" className="btn btn-outline-success align-items-center">Adicionar</button>
            </form>
        </div>
    );
};

export default TodoInput;