import { useState, useEffect } from 'preact/hooks';

export function Inicio() {
  // 1. Creamos los estados para guardar los alumnos y controlar la carga
  const [alumnos, setAlumnos] = useState([]);
  const [cargando, setCargando] = useState(true);

  // 2. useEffect ejecuta la petición HTTP al cargar el componente
  useEffect(() => {
    // Reemplazá esta URL por la ruta real de tu archivo de PHP (ej: api.php o listar.php)
    fetch('http://localhost/mi_proyecto_react_db/backend/api.php')
      .then(response => {
        if (!response.ok) throw new Error('Error al conectar con el servidor');
        return response.json();
      })
      .then(data => {
        setAlumnos(data); // Guardamos la lista de alumnos en el estado
        setCargando(false); // Apagamos el indicador de carga
      })
      .catch(error => {
        console.error("Error al traer alumnos:", error);
        setCargando(false);
      });
  }, []); // El array vacío asegura que solo se ejecute UNA vez al iniciar

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h1 className="text-primary mb-3">Inicio</h1>
        <p className="text-muted">
          Bienvenido a la gestión de alumnos. Abajo podés ver el listado actual en la base de datos:
        </p>

        <hr />

        {/* 3. Renderizado condicional: si está cargando muestra un mensaje, sino muestra la tabla */}
        {cargando ? (
          <div className="text-center my-3">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
            <p className="mt-2">Buscando alumnos en la base de datos...</p>
          </div>
        ) : alumnos.length === 0 ? (
          <div className="alert alert-warning">No hay alumnos registrados actualmente.</div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover table-striped align-middle">
              <thead className="table-dark">
                <tr>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Modalidad</th>
                </tr>
              </thead>
              <tbody>
                {alumnos.map((alumno, index) => (
                  <tr key={index}>
                    <td>{alumno.nombre}</td>
                    <td>{alumno.apellido}</td>
                    <td>
                      <span className="badge bg-info text-dark">
                        {alumno.modalidad}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
      </div>
    </div>
  );
}