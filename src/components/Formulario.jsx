import React, { useState } from 'react';

// Función de validación de correo simple
const validarEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

const Formulario = ({ agregarRegistro }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    telefono: '',
    correo: '',
  });
  const [errores, setErrores] = useState({});

  // Maneja los cambios en cualquier campo del formulario
  const handleChange = (e) => {
    const { name, value } = e.target;
    let error = '';
    let newValue = value; // Valor que se guardará en el estado

    if (name === 'nombre' || name === 'apellido') {
      // 1. Nombre/Apellido: Solo permite letras y espacios.
      if (!/^[a-zA-Z\s]*$/.test(value)) {
        // Limpiamos el valor, eliminando cualquier carácter que no sea letra o espacio
        newValue = value.replace(/[^a-zA-Z\s]/g, '');
        error = 'Solo se permiten letras y espacios.';
      }
    } else if (name === 'telefono') {
      // 2. Teléfono: Solo permite números.
      if (!/^\d*$/.test(value)) {
        // Limpiamos el valor, eliminando cualquier carácter que no sea dígito
        newValue = value.replace(/\D/g, '');
        error = 'Solo se permiten números.';
      } 
      
      // Mantenemos la longitud máxima a 10
      if (newValue.length > 10) {
          newValue = newValue.substring(0, 10);
      }
    }

    setFormData({ ...formData, [name]: newValue });
    setErrores({ ...errores, [name]: error });
  };

  // Función de validación final al enviar el formulario
  const validarFormulario = () => {
    let nuevosErrores = {};
    let esValido = true;

    // Validación de Nombre (Obligatorio y solo letras)
    if (!formData.nombre.trim() || !/^[a-zA-Z\s]+$/.test(formData.nombre)) {
      nuevosErrores.nombre = 'Nombre obligatorio (solo letras).';
      esValido = false;
    }
    // Validación de Apellido (Obligatorio y solo letras)
    if (!formData.apellido.trim() || !/^[a-zA-Z\s]+$/.test(formData.apellido)) {
      nuevosErrores.apellido = 'Apellido obligatorio (solo letras).';
      esValido = false;
    }
    
    // Validación de Teléfono: 10 dígitos exactos
    if (!formData.telefono || formData.telefono.length !== 10) {
      nuevosErrores.telefono = 'Teléfono obligatorio y debe tener 10 dígitos.';
      esValido = false;
    }

    // Validación de Correo (Formato válido)
    if (!formData.correo || !validarEmail(formData.correo)) {
      nuevosErrores.correo = 'Correo obligatorio y debe ser un formato válido.';
      esValido = false;
    }

    setErrores(nuevosErrores);
    return esValido;
  };

  // Maneja el envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validarFormulario()) {
      agregarRegistro(formData);
      // Limpia el formulario
      setFormData({ nombre: '', apellido: '', telefono: '', correo: '' });
      setErrores({});
    } else {
      console.log('Formulario no válido. Revise los errores.');
    }
  };

  return (
    <div className="card p-4 mb-4">
        <h2 className="mb-3">Nuevo Registro</h2>
        <form onSubmit={handleSubmit}>
            {/* Campo Nombre */}
            <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                    type="text"
                    name="nombre"
                    className={`form-control ${errores.nombre ? 'is-invalid' : ''}`}
                    value={formData.nombre}
                    onChange={handleChange}
                />
                {errores.nombre && <div className="invalid-feedback">{errores.nombre}</div>}
            </div>
            
            {/* Campo Apellido */}
            <div className="mb-3">
                <label className="form-label">Apellido</label>
                <input
                    type="text"
                    name="apellido"
                    className={`form-control ${errores.apellido ? 'is-invalid' : ''}`}
                    value={formData.apellido}
                    onChange={handleChange}
                />
                {errores.apellido && <div className="invalid-feedback">{errores.apellido}</div>}
            </div>

            {/* Campo Teléfono */}
            <div className="mb-3">
                <label className="form-label">Teléfono (10 dígitos)</label>
                <input
                    type="text"
                    name="telefono"
                    maxLength="10"
                    className={`form-control ${errores.telefono ? 'is-invalid' : ''}`}
                    value={formData.telefono}
                    onChange={handleChange}
                />
                {errores.telefono && <div className="invalid-feedback">{errores.telefono}</div>}
            </div>
            
            {/* Campo Correo */}
            <div className="mb-3">
                <label className="form-label">Correo</label>
                <input
                    type="text"
                    name="correo"
                    className={`form-control ${errores.correo ? 'is-invalid' : ''}`}
                    value={formData.correo}
                    onChange={handleChange}
                />
                {errores.correo && <div className="invalid-feedback">{errores.correo}</div>}
            </div>

            <button type="submit" className="btn btn-primary w-100">Registrar Usuario</button>
        </form>
    </div>
  );
};

export default Formulario;