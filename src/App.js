import React, { useState } from 'react';

function App() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');

  const [errores, setErrores] = useState({
    nombre: '',
    correo: '',
    contrasena: ''
  });

  const validarNombre = (valor) => {
    if (valor.trim() === '') return 'El nombre es obligatorio.';
    if (valor.trim().length < 3) return 'El nombre debe tener al menos 3 caracteres.';
    return '';
  };

  const validarCorreo = (valor) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (valor.trim() === '') return 'El correo es obligatorio.';
    if (!regex.test(valor)) return 'El correo no tiene un formato válido.';
    return '';
  };

  const validarContrasena = (valor) => {
    if (valor === '') return 'La contraseña es obligatoria.';
    if (valor.length < 8) return 'La contraseña debe tener al menos 8 caracteres.';
    return '';
  };

  const handleNombre = (e) => {
    const valor = e.target.value;
    setNombre(valor);
    setErrores((prev) => ({ ...prev, nombre: validarNombre(valor) }));
  };

  const handleCorreo = (e) => {
    const valor = e.target.value;
    setCorreo(valor);
    setErrores((prev) => ({ ...prev, correo: validarCorreo(valor) }));
  };

  const handleContrasena = (e) => {
    const valor = e.target.value;
    setContrasena(valor);
    setErrores((prev) => ({ ...prev, contrasena: validarContrasena(valor) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errorNombre = validarNombre(nombre);
    const errorCorreo = validarCorreo(correo);
    const errorContrasena = validarContrasena(contrasena);

    setErrores({
      nombre: errorNombre,
      correo: errorCorreo,
      contrasena: errorContrasena
    });

    if (!errorNombre && !errorCorreo && !errorContrasena) {
      alert(`¡Formulario enviado con éxito!\nNombre: ${nombre}\nCorreo: ${correo}`);
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-body">
              <h2 className="card-title text-center mb-4">Registro de Usuario</h2>

              <form onSubmit={handleSubmit} noValidate>

                {/* Campo Nombre */}
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input
                    type="text"
                    className={`form-control ${errores.nombre ? 'is-invalid' : nombre ? 'is-valid' : ''}`}
                    placeholder="Ingresa tu nombre"
                    value={nombre}
                    onChange={handleNombre}
                  />
                  {errores.nombre && (
                    <div className="invalid-feedback">{errores.nombre}</div>
                  )}
                </div>

                {/* Campo Correo */}
                <div className="mb-3">
                  <label className="form-label">Correo electrónico</label>
                  <input
                    type="email"
                    className={`form-control ${errores.correo ? 'is-invalid' : correo ? 'is-valid' : ''}`}
                    placeholder="ejemplo@correo.com"
                    value={correo}
                    onChange={handleCorreo}
                  />
                  {errores.correo && (
                    <div className="invalid-feedback">{errores.correo}</div>
                  )}
                </div>

                {/* Campo Contraseña */}
                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <input
                    type="password"
                    className={`form-control ${errores.contrasena ? 'is-invalid' : contrasena ? 'is-valid' : ''}`}
                    placeholder="Mínimo 8 caracteres"
                    value={contrasena}
                    onChange={handleContrasena}
                  />
                  {errores.contrasena && (
                    <div className="invalid-feedback">{errores.contrasena}</div>
                  )}
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    Enviar
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;