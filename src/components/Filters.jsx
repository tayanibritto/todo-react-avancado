import { useMemo } from 'react';
import { useTarefas } from '../hooks/useTarefas';

const Filters = () => {
    const { filtro, setFiltro } = useTarefas();

    // Memoriza os botões do filtro para evitar recriações desnecessárias
    const opcoesFiltro = useMemo( () => [
            { key: 'todas', label: 'Todas' },
            { key: 'pendente', label: 'Pendentes' },
            { key: 'completa', label: 'Completas' },
        ], []
    );

    return (
        <div aria-label="Filtrar tarefas" className="mt-5 mb-5 mx-5 d-flex justify-content-center gap-3 flex-wrap" role="tablist">
            <h3 className="text-center text-primary">Filtrar tarefas:</h3>
            {opcoesFiltro.map((opcao) => (
                <button
                    key={ opcao.key }
                    type="button"
                    onClick={() => setFiltro(opcao.key)}
                    aria-pressed={ filtro === opcao.key}
                    role="tab"
                    className="btn btn-outline-info me-2"
                >
                    {opcao.label}
                </button>
            ))}
        </div>
    );
};

export default Filters;