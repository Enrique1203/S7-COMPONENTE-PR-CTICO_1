import { useState, useEffect } from 'react';

const PersonaForm = ({ onSubmit, personaEdit, onCancel }) => {
  const [formData, setFormData] = useState({
    dni: '',
    nombres: '',
    apellidos: '',
    fecha_nacimiento: '',
    genero: 'masculino',
    ciudad: ''
  });

  const [errors, setErrors] = useState({});

  const ciudades = [
    'Guayaquil', 'Quito', 'Cuenca', 'Santo Domingo', 
    'Machala', 'Manta', 'Portoviejo', 'Loja'
  ];

  useEffect(() => {
  if (personaEdit) {
    // Formatear la fecha correctamente para el input type="date"
    const fechaFormateada = personaEdit.fecha_nacimiento.split('T')[0];
    setFormData({
      ...personaEdit,
      fecha_nacimiento: fechaFormateada
    });
  } else {
    // Limpiar formulario cuando no hay personaEdit
    setFormData({
      dni: '',
      nombres: '',
      apellidos: '',
      fecha_nacimiento: '',
      genero: 'masculino',
      ciudad: ''
    });
    setErrors({});
  }
}, [personaEdit]);

  const validateForm = () => {
    const newErrors = {};

    // Validar DNI (10 dígitos para Ecuador)
    if (!formData.dni) {
      newErrors.dni = 'El DNI es obligatorio';
    } else if (!/^\d{10}$/.test(formData.dni)) {
      newErrors.dni = 'El DNI debe tener 10 dígitos';
    }

    // Validar nombres
    if (!formData.nombres || formData.nombres.trim().length < 2) {
      newErrors.nombres = 'Los nombres deben tener al menos 2 caracteres';
    }

    // Validar apellidos
    if (!formData.apellidos || formData.apellidos.trim().length < 2) {
      newErrors.apellidos = 'Los apellidos deben tener al menos 2 caracteres';
    }

    // Validar fecha de nacimiento
    if (!formData.fecha_nacimiento) {
      newErrors.fecha_nacimiento = 'La fecha de nacimiento es obligatoria';
    } else {
      const edad = calcularEdad(formData.fecha_nacimiento);
      if (edad < 18) {
        newErrors.fecha_nacimiento = 'Debe ser mayor de 18 años';
      }
    }

    // Validar ciudad
    if (!formData.ciudad) {
      newErrors.ciudad = 'Debe seleccionar una ciudad';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const calcularEdad = (fecha) => {
    const hoy = new Date();
    const nacimiento = new Date(fecha);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mes = hoy.getMonth() - nacimiento.getMonth();
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
      edad--;
    }
    return edad;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      if (!personaEdit) {
        setFormData({
          dni: '',
          nombres: '',
          apellidos: '',
          fecha_nacimiento: '',
          genero: 'masculino',
          ciudad: ''
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="persona-form">
      <h2>{personaEdit ? 'Editar Persona' : 'Nueva Persona'}</h2>
      
      <div className="form-group">
        <label>DNI:</label>
        <input
          type="text"
          name="dni"
          value={formData.dni}
          onChange={handleChange}
          maxLength="10"
          className={errors.dni ? 'error' : ''}
        />
        {errors.dni && <span className="error-message">{errors.dni}</span>}
      </div>

      <div className="form-group">
        <label>Nombres:</label>
        <input
          type="text"
          name="nombres"
          value={formData.nombres}
          onChange={handleChange}
          className={errors.nombres ? 'error' : ''}
        />
        {errors.nombres && <span className="error-message">{errors.nombres}</span>}
      </div>

      <div className="form-group">
        <label>Apellidos:</label>
        <input
          type="text"
          name="apellidos"
          value={formData.apellidos}
          onChange={handleChange}
          className={errors.apellidos ? 'error' : ''}
        />
        {errors.apellidos && <span className="error-message">{errors.apellidos}</span>}
      </div>

      <div className="form-group">
        <label>Fecha de Nacimiento:</label>
        <input
          type="date"
          name="fecha_nacimiento"
          value={formData.fecha_nacimiento}
          onChange={handleChange}
          className={errors.fecha_nacimiento ? 'error' : ''}
        />
        {errors.fecha_nacimiento && <span className="error-message">{errors.fecha_nacimiento}</span>}
      </div>

      <div className="form-group">
        <label>Género:</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="genero"
              value="masculino"
              checked={formData.genero === 'masculino'}
              onChange={handleChange}
            />
            Masculino
          </label>
          <label>
            <input
              type="radio"
              name="genero"
              value="femenino"
              checked={formData.genero === 'femenino'}
              onChange={handleChange}
            />
            Femenino
          </label>
          <label>
            <input
              type="radio"
              name="genero"
              value="otro"
              checked={formData.genero === 'otro'}
              onChange={handleChange}
            />
            Otro
          </label>
        </div>
      </div>

      <div className="form-group">
        <label>Ciudad:</label>
        <select
          name="ciudad"
          value={formData.ciudad}
          onChange={handleChange}
          className={errors.ciudad ? 'error' : ''}
        >
          <option value="">Seleccione una ciudad</option>
          {ciudades.map(ciudad => (
            <option key={ciudad} value={ciudad}>{ciudad}</option>
          ))}
        </select>
        {errors.ciudad && <span className="error-message">{errors.ciudad}</span>}
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-submit">
          {personaEdit ? 'Actualizar' : 'Guardar'}
        </button>
        {personaEdit && (
          <button type="button" onClick={onCancel} className="btn-cancel">
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
};

export default PersonaForm;