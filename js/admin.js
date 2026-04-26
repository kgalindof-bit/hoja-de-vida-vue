// js/admin.js
const { createApp, ref, reactive } = Vue;

const API_URL = 'http://localhost:5000/api/experiencias';

createApp({
    setup() {
        const experiencias = ref([]);
        const editando = ref(false);
        const form = reactive({
            id: null,
            cargo: "",
            fecha_inicio: "",
            fecha_fin: "",
            descripcion: ""
        });

        // Cargar experiencias desde la API
        const cargarExperiencias = async () => {
            try {
                const response = await fetch(API_URL);
                if (response.ok) {
                    experiencias.value = await response.json();
                } else {
                    // Si no hay API, usar datos de ejemplo
                    experiencias.value = [
                        { id: 1, cargo: "Preparador de Comida Rápida", fecha_inicio: "2022", fecha_fin: "2024", descripcion: "Trabajé 2 años preparando pedidos y atendiendo clientes." },
                        { id: 2, cargo: "Trabajos de la Universidad", fecha_inicio: "2024", fecha_fin: "", descripcion: "He hecho proyectos académicos como páginas web básicas." }
                    ];
                }
            } catch (error) {
                console.log("API no disponible, usando datos locales");
                experiencias.value = [
                    { id: 1, cargo: "Preparador de Comida Rápida", fecha_inicio: "2022", fecha_fin: "2024", descripcion: "Trabajé 2 años preparando pedidos y atendiendo clientes." },
                    { id: 2, cargo: "Trabajos de la Universidad", fecha_inicio: "2024", fecha_fin: "", descripcion: "He hecho proyectos académicos como páginas web básicas." }
                ];
            }
        };

        // Guardar (crear o actualizar)
        const guardarExperiencia = async () => {
            if (!form.cargo || !form.fecha_inicio || !form.descripcion) {
                Swal.fire("Error", "Complete los campos obligatorios", "error");
                return;
            }

            const experiencia = {
                cargo: form.cargo,
                fecha_inicio: form.fecha_inicio,
                fecha_fin: form.fecha_fin || "",
                descripcion: form.descripcion
            };

            try {
                let response;
                if (editando.value) {
                    response = await fetch(`${API_URL}/${form.id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(experiencia)
                    });
                } else {
                    response = await fetch(API_URL, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(experiencia)
                    });
                }

                if (response.ok) {
                    Swal.fire("Éxito", editando.value ? "Experiencia actualizada" : "Experiencia agregada", "success");
                    cancelarEdicion();
                    cargarExperiencias();
                } else {
                    // Si la API no está disponible, trabajar con localStorage
                    guardarLocal();
                }
            } catch (error) {
                guardarLocal();
            }
        };

        const guardarLocal = () => {
            let lista = JSON.parse(localStorage.getItem('experiencias') || '[]');
            if (editando.value) {
                const index = lista.findIndex(e => e.id === form.id);
                if (index !== -1) {
                    lista[index] = { ...form };
                }
            } else {
                const nuevoId = Date.now();
                lista.push({ ...form, id: nuevoId });
            }
            localStorage.setItem('experiencias', JSON.stringify(lista));
            Swal.fire("Éxito", editando.value ? "Experiencia actualizada" : "Experiencia agregada", "success");
            cancelarEdicion();
            cargarExperiencias();
        };

        const editarExperiencia = (exp) => {
            editando.value = true;
            form.id = exp.id;
            form.cargo = exp.cargo;
            form.fecha_inicio = exp.fecha_inicio;
            form.fecha_fin = exp.fecha_fin || "";
            form.descripcion = exp.descripcion;
        };

        const eliminarExperiencia = async (id) => {
            const result = await Swal.fire({
                title: "¿Eliminar experiencia?",
                text: "Esta acción no se puede deshacer",
                icon: "warning",
                showCancelButton: true,
                confirmButtonColor: "#d33",
                confirmButtonText: "Sí, eliminar"
            });

            if (result.isConfirmed) {
                try {
                    const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                    if (response.ok) {
                        Swal.fire("Eliminada", "Experiencia eliminada", "success");
                        cargarExperiencias();
                    } else {
                        eliminarLocal(id);
                    }
                } catch (error) {
                    eliminarLocal(id);
                }
            }
        };

        const eliminarLocal = (id) => {
            let lista = JSON.parse(localStorage.getItem('experiencias') || '[]');
            lista = lista.filter(e => e.id !== id);
            localStorage.setItem('experiencias', JSON.stringify(lista));
            Swal.fire("Eliminada", "Experiencia eliminada", "success");
            cargarExperiencias();
        };

        const cancelarEdicion = () => {
            editando.value = false;
            form.id = null;
            form.cargo = "";
            form.fecha_inicio = "";
            form.fecha_fin = "";
            form.descripcion = "";
        };

        cargarExperiencias();

        return {
            experiencias,
            editando,
            form,
            guardarExperiencia,
            editarExperiencia,
            eliminarExperiencia,
            cancelarEdicion
        };
    }
}).mount('#adminApp');