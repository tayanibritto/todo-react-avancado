import { useState, useCallback } from 'react';

// Hook customizado para gerenciar o estado dos inputs
// Retorna: value, setValue, onChange, reset
const useInput = (initialValue = '') => {
    const [value, setValue] = useState(initialValue);

    const onChange = useCallback((e) => {
        setValue(e.target.value);
    }, []);

    const reset = useCallback(() => {
        setValue(initialValue); // Reseta para o valor inicial
    }, []);

    return { value, setValue, onChange, reset };

};

export default useInput;
