import { useReducer } from 'react';

// 1. Estado Inicial
const initialState = {
  registros: [],
  idCounter: 1,
};

// 2. Reducer (Lógica para modificar el estado)
const crudReducer = (state, action) => {
  switch (action.type) {
    case 'AGREGAR_REGISTRO':
      const nuevoRegistro = {
        ...action.payload,
        id: state.idCounter, // Asigna el ID actual
      };
      return {
        ...state,
        registros: [...state.registros, nuevoRegistro],
        idCounter: state.idCounter + 1, // Incrementa el contador de ID
      };

    case 'ELIMINAR_REGISTRO':
      return {
        ...state,
        registros: state.registros.filter(r => r.id !== action.payload),
      };

    // Podríamos añadir 'ACTUALIZAR_REGISTRO' aquí, pero lo simplificaremos por ahora.
    
    default:
      return state;
  }
};

// 3. Custom Hook que expone el estado y las funciones
export const useCrud = () => {
  const [state, dispatch] = useReducer(crudReducer, initialState);

  const agregarRegistro = (datos) => {
    dispatch({ type: 'AGREGAR_REGISTRO', payload: datos });
  };

  const eliminarRegistro = (id) => {
    dispatch({ type: 'ELIMINAR_REGISTRO', payload: id });
  };

  return {
    registros: state.registros,
    agregarRegistro,
    eliminarRegistro,
  };
};