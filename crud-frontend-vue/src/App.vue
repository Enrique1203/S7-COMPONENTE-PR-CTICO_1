<template>
  <div id="app">
    <header>
      <h1>Sistema CRUD de Personas - Vue 3 + Vite</h1>
    </header>

    <div v-if="message" :class="['message', message.type]">
      {{ message.text }}
    </div>

    <div v-if="loading" class="loading">Cargando...</div>

    <div class="container">
      <PersonaForm 
        :personaEdit="personaEdit"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
      <PersonaList 
        :personas="personas"
        @edit="handleEdit"
        @delete="handleDelete"
      />
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import PersonaForm from './components/PersonaForm.vue';
import PersonaList from './components/PersonaList.vue';
import { getPersonas, createPersona, updatePersona, deletePersona } from './services/api';

export default {
  name: 'App',
  components: {
    PersonaForm,
    PersonaList
  },
  setup() {
    const personas = ref([]);
    const personaEdit = ref(null);
    const loading = ref(false);
    const message = ref(null);

    const fetchPersonas = async () => {
      try {
        loading.value = true;
        const data = await getPersonas();
        personas.value = data;
      } catch (error) {
        showMessage('Error al cargar las personas', 'error');
      } finally {
        loading.value = false;
      }
    };

    const handleSubmit = async (formData) => {
      try {
        loading.value = true;
        if (personaEdit.value) {
          await updatePersona(personaEdit.value.id, formData);
          showMessage('Persona actualizada exitosamente', 'success');
          personaEdit.value = null;
        } else {
          await createPersona(formData);
          showMessage('Persona creada exitosamente', 'success');
        }
        await fetchPersonas();
      } catch (error) {
        showMessage(error.response?.data?.error || 'Error al guardar', 'error');
      } finally {
        loading.value = false;
      }
    };

    const handleEdit = (persona) => {
      personaEdit.value = { ...persona };
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleDelete = async (id) => {
      if (confirm('¿Está seguro de eliminar esta persona?')) {
        try {
          loading.value = true;
          await deletePersona(id);
          showMessage('Persona eliminada exitosamente', 'success');
          await fetchPersonas();
        } catch (error) {
          showMessage('Error al eliminar', 'error');
        } finally {
          loading.value = false;
        }
      }
    };

    const handleCancel = () => {
      personaEdit.value = null;
    };

    const showMessage = (text, type) => {
      message.value = { text, type };
      setTimeout(() => {
        message.value = null;
      }, 3000);
    };

    onMounted(() => {
      fetchPersonas();
    });

    return {
      personas,
      personaEdit,
      loading,
      message,
      handleSubmit,
      handleEdit,
      handleDelete,
      handleCancel
    };
  }
};
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

#app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

header {
  background: white;
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 20px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  text-align: center;
}

header h1 {
  color: #667eea;
}

.container {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 20px;
}

.message {
  padding: 15px;
  border-radius: 5px;
  margin-bottom: 20px;
  text-align: center;
  font-weight: 600;
}

.message.success {
  background: #d4edda;
  color: #155724;
  border: 1px solid #c3e6cb;
}

.message.error {
  background: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}

.loading {
  text-align: center;
  padding: 20px;
  background: white;
  border-radius: 10px;
  margin-bottom: 20px;
  font-weight: 600;
  color: #667eea;
}

@media (max-width: 968px) {
  .container {
    grid-template-columns: 1fr;
  }
}
</style>