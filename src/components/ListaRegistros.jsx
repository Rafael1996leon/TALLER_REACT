import React from 'react';
import FilaRegistro from './FilaRegistro';

const ListaRegistros = ({ registros, eliminarRegistro }) => {
  return (
    <div className="card p-4">
      <h2 className="mb-3">Lista de Usuarios ({registros.length})</h2>
      {registros.length === 0 ? (
        <p className="alert alert-info">Aún no hay usuarios registrados.</p>
      ) : (
        <table className="table table-striped table-hover">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Teléfono</th>
              <th>Correo</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {registros.map((registro) => (
              <FilaRegistro 
                key={registro.id} 
                registro={registro} 
                eliminarRegistro={eliminarRegistro}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListaRegistros;