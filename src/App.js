import React from 'react';
import Formulario from './components/Formulario';
import ListaRegistros from './components/ListaRegistros';
import { useCrud } from './hooks/useCrud';

// Opcional: Importar Bootstrap para estilos
// Si usas Vite: importa el archivo css en tu main.jsx
// Si usas CRA: instala y luego importa el css aquí o en main.jsx
// npm install bootstrap
// import 'bootstrap/dist/css/bootstrap.min.css'; 

function App() {
  // Usa la lógica del CRUD
  const { registros, agregarRegistro, eliminarRegistro } = useCrud();

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-5">CRUD de Registro de Usuarios con Validaciones</h1>
      
      <div className="row">
        <div className="col-lg-4">
          <Formulario agregarRegistro={agregarRegistro} />
        </div>
        <div className="col-lg-8">
          <ListaRegistros 
            registros={registros} 
            eliminarRegistro={eliminarRegistro} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;