const PersonaList = ({ personas, onEdit, onDelete }) => {
  return (
    <div className="persona-list">
      <h2>Lista de Personas</h2>
      {personas.length === 0 ? (
        <p className="no-data">No hay personas registradas</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>DNI</th>
              <th>Nombres</th>
              <th>Apellidos</th>
              <th>Fecha Nac.</th>
              <th>Género</th>
              <th>Ciudad</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {personas.map(persona => (
              <tr key={persona.id}>
                <td>{persona.dni}</td>
                <td>{persona.nombres}</td>
                <td>{persona.apellidos}</td>
                <td>{persona.fecha_nacimiento.split('T')[0].split('-').reverse().join('/')}</td>
                <td>{persona.genero}</td>
                <td>{persona.ciudad}</td>
                <td className="actions">
                  <button onClick={() => onEdit(persona)} className="btn-edit">
                    Editar
                  </button>
                  <button onClick={() => onDelete(persona.id)} className="btn-delete">
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default PersonaList;