<template>
  <div class="persona-list">
    <h2>Lista de Personas</h2>
    <div v-if="personas.length === 0" class="no-data">
      No hay personas registradas
    </div>
    <table v-else>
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
        <tr v-for="persona in personas" :key="persona.id">
          <td>{{ persona.dni }}</td>
          <td>{{ persona.nombres }}</td>
          <td>{{ persona.apellidos }}</td>
          <td>{{ formatDate(persona.fecha_nacimiento) }}</td>
          <td>{{ persona.genero }}</td>
          <td>{{ persona.ciudad }}</td>
          <td class="actions">
            <button @click="$emit('edit', persona)" class="btn-edit">
              Editar
            </button>
            <button @click="$emit('delete', persona.id)" class="btn-delete">
              Eliminar
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'PersonaList',
  props: {
    personas: {
      type: Array,
      required: true
    }
  },
  emits: ['edit', 'delete'],
  setup() {
    const formatDate = (dateString) => {
      // Separar la fecha sin conversión de zona horaria
      const [year, month, day] = dateString.split('T')[0].split('-');
      return `${day}/${month}/${year}`;
    };

    return {
      formatDate
    };
  }
};
</script>

<style scoped>
.persona-list {
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.persona-list h2 {
  margin-bottom: 20px;
  color: #333;
}

table {
  width: 100%;
  border-collapse: collapse;
}

table th, table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

table th {
  background: #f5f5f5;
  font-weight: 600;
  color: #333;
}

.actions {
  display: flex;
  gap: 5px;
}

.btn-edit, .btn-delete {
  padding: 5px 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s;
}

.btn-edit {
  background: #4caf50;
  color: white;
}

.btn-edit:hover {
  background: #45a049;
}

.btn-delete {
  background: #f44336;
  color: white;
}

.btn-delete:hover {
  background: #da190b;
}

.no-data {
  text-align: center;
  color: #999;
  padding: 20px;
}
</style>