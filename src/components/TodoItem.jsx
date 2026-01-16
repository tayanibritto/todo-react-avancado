const TodoItem = ({ tarefa, onToggle, onRemove }) => {
    return (
        <div className="mt-3">
            <li className="list-group-item d-flex justify-content-between rounded-3">

                <div className="form-check form-switch d-flex align-items-center gap-3">

                    <div className="form-check form-switch">

                        <input
                            className="form-check-input"
                            type="checkbox"
                            role="switch"
                            id={`switch-${tarefa.id}`}
                            checked={tarefa.completa}
                            onChange={onToggle}
                            aria-label={'Marcar tarefa como ' + (tarefa.completa ? 'pendente' : 'completa')}
                        />

                    </div>

                    <label
                        className="form-check-label fs-5 text-break"
                        htmlFor={`switch-${tarefa.id}`}
                    >
                        {tarefa.nome}
                    </label>

                </div>

                <button onClick={onRemove} aria-label={'Remover tarefa'} className="btn btn-danger ms-2">X</button>

            </li>
            
        </div>
    );
};

export default TodoItem;