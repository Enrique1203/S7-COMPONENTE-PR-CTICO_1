<template>
  <div class="persona-form">
    <h2>{{ personaEdit ? 'Editar Persona' : 'Nueva Persona' }}</h2>
    
    <form @submit.prevent="handleSubmit">
      <div class="form-group">
        <label>DNI:</label>
        <input
          v-model="formData.dni"
          type="text"
          maxlength="10"
          :class="{ error: errors.dni }"
        />
        <span v-if="errors.dni" class="error-message">{{ errors.dni }}</span>
      </div>

      <div class="form-group">
        <label>Nombres:</label>
        <input
          v-model="formData.nombres"
          type="text"
          :class="{ error: errors.nombres }"
        />
        <span v-if="errors.nombres" class="error-message">{{ errors.nombres }}</span>
      </div>

      <div class="form-group">
        <label>Apellidos:</label>
        <input
          v-model="formData.apellidos"
          type="text"
          :class="{ error: errors.apellidos }"
        />
        <span v-if="errors.apellidos" class="error-message">{{ errors.apellidos }}</span>
      </div>

      <div class="form-group">
        <label>Fecha de Nacimiento:</label>
        <input
          v-model="formData.fecha_nacimiento"
          type="date"
          :class="{ error: errors.fecha_nacimiento }"
        />
        <span v-if="errors.fecha_nacimiento" class="error-message">{{ errors.fecha_nacimiento }}</span>
      </div>

      <div class="form-group">
        <label>Género:</label>
        <div class="radio-group">
          <label>
            <input
              v-model="formData.genero"
              type="radio"
              value="masculino"
            />
            Masculino
          </label>
          <label>
            <input
              v-model="formData.genero"
              type="radio"
              value="femenino"
            />
            Femenino
          </label>
          <label>
            <input
              v-model="formData.genero"
              type="radio"
              value="otro"
            />
            Otro
          </label>
        </div>
      </div>

      <div class="form-group">
        <label>Ciudad:</label>
        <select
          v-model="formData.ciudad"
          :class="{ error: errors.ciudad }"
        >
          <option value="">Seleccione una ciudad</option>
          <option v-for="ciudad in ciudades" :key="ciudad" :value="ciudad">
            {{ ciudad }}
          </option>
        </select>
        <span v-if="errors.ciudad" class="error-message">{{ errors.ciudad }}</span>
      </div>

      <div class="form-buttons">
        <button type="submit" class="btn-submit">
          {{ personaEdit ? 'Actualizar' : 'Guardar' }}
        </button>
        <button v-if="personaEdit" type="button" @click="$emit('cancel')" class="btn-cancel">
          Cancelar
        </button>
      </div>
    </form>
  </div>
</template>

<script>
import { ref, watch } from 'vue';

export default {
  name: 'PersonaForm',
  props: {
    personaEdit: {
      type: Object,
      default: null
    }
  },
  emits: ['submit', 'cancel'],
  setup(props, { emit }) {
    const formData = ref({
      dni: '',
      nombres: '',
      apellidos: '',
      fecha_nacimiento: '',
      genero: 'masculino',
      ciudad: ''
    });

    const errors = ref({});

    const ciudades = [
      'Guayaquil', 'Quito', 'Cuenca', 'Santo Domingo', 
      'Machala', 'Manta', 'Portoviejo', 'Loja'
    ];

    watch(() => props.personaEdit, (newVal) => {
      if (newVal) {
        // Formatear la fecha correctamente para el input type="date"
        const fechaFormateada = newVal.fecha_nacimiento.split('T')[0];
        formData.value = {
          ...newVal,
          fecha_nacimiento: fechaFormateada
        };
      } else {
        resetForm();
      }
    });

    const validateForm = () => {
      const newErrors = {};

      if (!formData.value.dni) {
        newErrors.dni = 'El DNI es obligatorio';
      } else if (!/^\d{10}$/.test(formData.value.dni)) {
        newErrors.dni = 'El DNI debe tener 10 dígitos';
      }

      if (!formData.value.nombres || formData.value.nombres.trim().length < 2) {
        newErrors.nombres = 'Los nombres deben tener al menos 2 caracteres';
      }

      if (!formData.value.apellidos || formData.value.apellidos.trim().length < 2) {
        newErrors.apellidos = 'Los apellidos deben tener al menos 2 caracteres';
      }

      if (!formData.value.fecha_nacimiento) {
        newErrors.fecha_nacimiento = 'La fecha de nacimiento es obligatoria';
      } else {
        const edad = calcularEdad(formData.value.fecha_nacimiento);
        if (edad < 18) {
          newErrors.fecha_nacimiento = 'Debe ser mayor de 18 años';
        }
      }

      if (!formData.value.ciudad) {
        newErrors.ciudad = 'Debe seleccionar una ciudad';
      }

      errors.value = newErrors;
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

    const handleSubmit = () => {
      if (validateForm()) {
        emit('submit', { ...formData.value });
        if (!props.personaEdit) {
          resetForm();
        }
      }
    };

    const resetForm = () => {
      formData.value = {
        dni: '',
        nombres: '',
        apellidos: '',
        fecha_nacimiento: '',
        genero: 'masculino',
        ciudad: ''
      };
      errors.value = {};
    };

    return {
      formData,
      errors,
      ciudades,
      handleSubmit
    };
  }
};
</script>

<style scoped>
.persona-form {
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.persona-form h2 {
  margin-bottom: 20px;
  color: #333;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: 600;
  color: #555;
}

.form-group input[type="text"],
.form-group input[type="date"],
.form-group select {
  width: 100%;
  padding: 10px;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  font-size: 14px;
  transition: border 0.3s;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #667eea;
}

.form-group input.error,
.form-group select.error {
  border-color: #f44336;
}

.error-message {
  color: #f44336;
  font-size: 12px;
  margin-top: 5px;
  display: block;
}

.radio-group {
  display: flex;
  gap: 15px;
}

.radio-group label {
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: normal;
}

.form-buttons {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.btn-submit, .btn-cancel {
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
  flex: 1;
}

.btn-submit {
  background: #667eea;
  color: white;
}

.btn-submit:hover {
  background: #5568d3;
}

.btn-cancel {
  background: #999;
  color: white;
}

.btn-cancel:hover {
  background: #777;
}
</style>