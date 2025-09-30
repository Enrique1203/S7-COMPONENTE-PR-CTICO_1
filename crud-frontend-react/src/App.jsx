import { useState, useEffect } from 'react';
import PersonaForm from './components/PersonaForm';
import PersonaList from './components/PersonaList';
import { getPersonas, createPersona, updatePersona, deletePersona } from './services/api';
import './App.css';

function App() {
  const [personas, setPersonas] = useState([]);
  const [personaEdit, setPersonaEdit] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPersonas();
  }, []);

  const fetchPersonas = async () => {
    try {
      setLoading(true);
      const data = await getPersonas();
      setPersonas(data);
    } catch (error) {
      showMessage('Error al cargar las personas', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
  try {
    setLoading(true);
    if (personaEdit) {
      await updatePersona(personaEdit.id, formData);
      showMessage('Persona actualizada exitosamente', 'success');
      setPersonaEdit(null); // Esto limpia el formulario
    } else {
      await createPersona(formData);
      showMessage('Persona creada exitosamente', 'success');
    }
    fetchPersonas();
  } catch (error) {
    showMessage(error.response?.data?.error || 'Error al guardar', 'error');
  } finally {
    setLoading(false);
  }
};

  const handleEdit = (persona) => {
    setPersonaEdit(persona);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta persona?')) {
      try {
        setLoading(true);
        await deletePersona(id);
        showMessage('Persona eliminada exitosamente', 'success');
        fetchPersonas();
      } catch (error) {
        showMessage('Error al eliminar', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setPersonaEdit(null);
  };

  const showMessage = (text, type) => {
    setMessage({ text, type });
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="App">
      <header>
        <h1>Sistema CRUD de Personas - React + Vite</h1>
      </header>

      {message && (
        <div className={`message ${message.type}`}>
          {message.text}
        </div>
      )}

      {loading && <div className="loading">Cargando...</div>}

      <div className="container">
        <PersonaForm 
          onSubmit={handleSubmit} 
          personaEdit={personaEdit}
          onCancel={handleCancel}
        />
        <PersonaList 
          personas={personas} 
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
}

export default App;