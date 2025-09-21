import React from 'react';

const FilaRegistro = ({ registro, eliminarRegistro }) => {
  return (
    <tr>
      <td>{registro.nombre}</td>
      <td>{registro.apellido}</td>
      <td>{registro.telefono}</td>
      <td>{registro.correo}</td>
      <td>
        {/* En un CRUD completo, aquí iría el botón de editar */}
        <button 
          className="btn btn-danger btn-sm"
          onClick={() => eliminarRegistro(registro.id)}
        >
          Eliminar
        </button>
      </td>
    </tr>
  );
};

export default FilaRegistro;