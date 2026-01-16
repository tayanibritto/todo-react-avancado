const EmptyState = ({ message = 'Nenhuma tarefa encontrada.', details }) => {
    return (
        <div className="mt-3 mx-5">
            <p className="text-center text-danger fs-5">{message}</p>
            {details && <p className="text-center text-danger fs-5">{details}</p>}
        </div>
    );
};

export default EmptyState;