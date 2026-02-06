<template>
    <div class="typescript-test-page">
        <div class="card">
            <h1>{{ pageTitle }}</h1>
            <div class="info-box">
                <p class="success-message">✅ Esta página está usando TypeScript</p>
                <p class="description">{{ description }}</p>
            </div>

            <div class="details">
                <h2>Detalles de TypeScript:</h2>
                <ul>
                    <li><strong>Usuario:</strong> {{ user.name }}</li>
                    <li><strong>Rol:</strong> {{ user.role }}</li>
                    <li><strong>Contador:</strong> {{ counter }}</li>
                    <li><strong>Fecha:</strong> {{ currentDate }}</li>
                </ul>

                <button @click="incrementCounter" class="btn-primary">
                    Incrementar Contador
                </button>

                <button @click="showMessage" class="btn-secondary">
                    Mostrar Mensaje
                </button>
            </div>
        </div>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue';

// Definición de interfaz TypeScript
interface User {
    name: string;
    role: string;
    id: number;
}

export default defineComponent({
    name: 'TypeScriptTest',

    setup() {
        // Variables con tipos explícitos
        const pageTitle = ref<string>('Página de Prueba TypeScript');
        const description = ref<string>('Esta página Vue está completamente escrita en TypeScript con tipos estrictos.');
        const counter = ref<number>(0);

        // Objeto tipado con interfaz
        const user = ref<User>({
            name: 'Usuario de Prueba',
            role: 'Administrador',
            id: 1
        });

        // Computed property con tipo inferido
        const currentDate = computed<string>(() => {
            return new Date().toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        });

        // Función con tipos explícitos
        const incrementCounter = (): void => {
            counter.value++;
        };

        // Función con parámetro tipado
        const showMessage = (): void => {
            const message: string = `TypeScript funciona correctamente! Contador: ${counter.value}`;
            alert(message);
        };

        return {
            pageTitle,
            description,
            counter,
            user,
            currentDate,
            incrementCounter,
            showMessage
        };
    }
});
</script>

<style scoped>
.typescript-test-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 2rem;
}

.card {
    background: white;
    border-radius: 20px;
    padding: 3rem;
    max-width: 600px;
    width: 100%;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
}

h1 {
    color: #667eea;
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
    text-align: center;
    font-weight: 700;
}

h2 {
    color: #764ba2;
    font-size: 1.5rem;
    margin-top: 2rem;
    margin-bottom: 1rem;
}

.info-box {
    background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
    border-radius: 12px;
    padding: 1.5rem;
    margin-bottom: 2rem;
}

.success-message {
    font-size: 1.5rem;
    color: #10b981;
    font-weight: 600;
    margin-bottom: 1rem;
    text-align: center;
}

.description {
    color: #4b5563;
    font-size: 1rem;
    line-height: 1.6;
    text-align: center;
    margin: 0;
}

.details {
    background: #f9fafb;
    border-radius: 12px;
    padding: 1.5rem;
}

ul {
    list-style: none;
    padding: 0;
    margin-bottom: 1.5rem;
}

li {
    padding: 0.75rem;
    margin-bottom: 0.5rem;
    background: white;
    border-radius: 8px;
    border-left: 4px solid #667eea;
    color: #374151;
    font-size: 1rem;
}

strong {
    color: #667eea;
}

button {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-right: 1rem;
    margin-top: 0.5rem;
}

.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
}

.btn-secondary {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
}

.btn-secondary:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(245, 87, 108, 0.4);
}

@media (max-width: 640px) {
    .card {
        padding: 2rem;
    }

    h1 {
        font-size: 2rem;
    }

    button {
        width: 100%;
        margin-right: 0;
    }
}
</style>
