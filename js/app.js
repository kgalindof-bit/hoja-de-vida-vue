// js/app.js
const { createApp, ref, reactive } = Vue;

createApp({
    setup() {
        // Datos personales
        const nombre = ref("Kevin Andrés Galindo Flórez");
        const titulo = ref("Ingeniería de Software - IV Semestre");
        const email = ref("kevinandresgalindo70@gmail.com");
        const telefono = ref("302 455 4719");
        const direccion = ref("Planeta Rica, Córdoba");
        const sobreMi = ref("Soy una persona responsable con muchas ganas de aprender. Me gusta trabajar en equipo y ayudar a los demás. He hecho cursos en el SENA y tengo experiencia en atención al cliente.");

        // Experiencias (esto se cargará desde la API)
        const experiencias = ref([
            { id: 1, cargo: "Preparador de Comida Rápida", fecha_inicio: "2022", fecha_fin: "2024", descripcion: "Trabajé 2 años preparando pedidos y atendiendo clientes. Aprendí a trabajar bajo presión." },
            { id: 2, cargo: "Trabajos de la Universidad", fecha_inicio: "2024", fecha_fin: "", descripcion: "He hecho proyectos académicos como páginas web básicas y trabajos en equipo." }
        ]);

        // Educación
        const educaciones = ref([
            { id: 1, titulo: "Ingeniería de Software", institucion: "Universidad de Cartagena", fecha: "2023 - Actualidad" },
            { id: 2, titulo: "Bachiller", institucion: "Institución Educativa Santa Isabel", fecha: "Graduado en 2023" },
            { id: 3, titulo: "Curso SENA", institucion: "Sistemas Agropecuarios y Ecológicos", fecha: "2024" }
        ]);

        // Habilidades
        const habilidades = ref(["HTML", "CSS", "Office", "Excel", "Atención al cliente", "Trabajo en equipo", "Responsabilidad"]);

        // Formulario de contacto
        const mensajeForm = reactive({
            nombre: "",
            email: "",
            mensaje: ""
        });

        const enviarMensaje = () => {
            if (mensajeForm.nombre && mensajeForm.email && mensajeForm.mensaje) {
                alert(`✅ Mensaje enviado\nDe: ${mensajeForm.nombre}\nCorreo: ${mensajeForm.email}\nMensaje: ${mensajeForm.mensaje}`);
                mensajeForm.nombre = "";
                mensajeForm.email = "";
                mensajeForm.mensaje = "";
            } else {
                alert("❌ Por favor complete todos los campos");
            }
        };

        // Función para cargar experiencias desde la API
        const cargarExperiencias = async () => {
            try {
                const response = await fetch('http://localhost:5000/api/experiencias');
                if (response.ok) {
                    experiencias.value = await response.json();
                }
            } catch (error) {
                console.log("API no disponible, usando datos locales");
            }
        };

        // Cargar experiencias al iniciar
        cargarExperiencias();

        return {
            nombre,
            titulo,
            email,
            telefono,
            direccion,
            sobreMi,
            experiencias,
            educaciones,
            habilidades,
            mensajeForm,
            enviarMensaje
        };
    }
}).mount('#app');