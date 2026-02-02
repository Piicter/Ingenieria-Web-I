let valoraciones = [];
let seleccionActual = null;

document.addEventListener("DOMContentLoaded", () => {

    const contenedor = document.getElementById("valoraciones");
    const contador = document.getElementById("contador");

    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modalImg");
    const modalTitulo = document.getElementById("modalTitulo");
    const modalStars = document.getElementById("modalStars");
    const modalOpinion = document.getElementById("modalOpinion");

    const btnEditarModal = document.getElementById("modalEditar");
    const btnEliminarModal = document.getElementById("modalEliminar");
    const cerrarModal = document.getElementById("cerrarModal");

    const filtroTipo = document.getElementById("filtroTipo");
    const ordenSelect = document.getElementById("orden");
    const buscador = document.getElementById("buscador");

    const form = document.getElementById("formValoracion");
    const botonGuardar = form.querySelector("button[type='submit']");
    const cancelar = document.getElementById("cancelar");
    const tituloForm = document.getElementById("titulo-form");

    const inputId = document.getElementById("id");
    const inputTitulo = document.getElementById("titulo");
    const inputTipo = document.getElementById("tipo");
    const inputImagen = document.getElementById("imagen");
    const inputOpinion = document.getElementById("opinion");
    const inputValoracion = document.getElementById("valoracion");

    const estrellas = document.querySelectorAll("#estrellas span");

    estrellas.forEach(e => {
        e.onclick = () => {
            const v = Number(e.dataset.value);
            inputValoracion.value = v;
            estrellas.forEach(s =>
                s.classList.toggle("activa", Number(s.dataset.value) <= v)
            );
        };
    });

    filtroTipo.value = localStorage.getItem("filtroTipo") || "todas";
    ordenSelect.value = localStorage.getItem("orden") || "desc";
    buscador.value = localStorage.getItem("buscador") || "";

    filtroTipo.onchange = guardarEstado;
    ordenSelect.onchange = guardarEstado;
    buscador.oninput = guardarEstado;

    function guardarEstado() {
        localStorage.setItem("filtroTipo", filtroTipo.value);
        localStorage.setItem("orden", ordenSelect.value);
        localStorage.setItem("buscador", buscador.value);
        aplicarFiltros();
    }

    cargar();

    function cargar() {
        fetch("backend/listar.php")
            .then(r => r.json())
            .then(d => {
                valoraciones = Array.isArray(d) ? d : [];
                aplicarFiltros();
            });
    }

    function aplicarFiltros() {
        let lista = [...valoraciones];

        if (buscador.value) {
            lista = lista.filter(v =>
                v.titulo.toLowerCase().includes(buscador.value.toLowerCase())
            );
        }

        if (filtroTipo.value !== "todas") {
            lista = lista.filter(v => v.tipo === filtroTipo.value);
        }

        lista.sort((a, b) =>
            ordenSelect.value === "desc"
                ? b.valoracion - a.valoracion
                : a.valoracion - b.valoracion
        );

        contador.textContent = `Mostrando ${lista.length} resultados`;
        pintar(lista);
    }

    function pintar(lista) {
        contenedor.innerHTML = "";

        if (!lista.length) {
            contenedor.innerHTML = "<p>No hay valoraciones.</p>";
            return;
        }

        lista.forEach(v => {
            const div = document.createElement("div");
            div.className = "item";
            div.innerHTML = `
                <span class="badge ${v.tipo}">
                    ${v.tipo === "serie" ? "SERIE" : "PELÍCULA"}
                </span>
                <img src="${v.imagen || 'https://via.placeholder.com/300x450'}">
            `;
            div.onclick = () => abrirModal(v);
            contenedor.appendChild(div);
        });
    }

    function abrirModal(v) {
        seleccionActual = v;

        modalImg.src = v.imagen || "https://via.placeholder.com/300x450";
        modalTitulo.textContent = v.titulo;
        modalStars.className = `stars-${v.valoracion}`;
        modalStars.textContent =
            "★".repeat(v.valoracion) + "☆".repeat(5 - v.valoracion);
        modalOpinion.textContent = v.opinion;

        modal.style.display = "flex";
        requestAnimationFrame(() => modal.classList.add("activo"));
    }

    function cerrar() {
        modal.classList.remove("activo");
        setTimeout(() => modal.style.display = "none", 250);
    }

    cerrarModal.onclick = cerrar;
    modal.onclick = e => { if (e.target === modal) cerrar(); };

    btnEditarModal.onclick = () => {
        cerrar();

        inputId.value = seleccionActual.id;
        inputTitulo.value = seleccionActual.titulo;
        inputTipo.value = seleccionActual.tipo;
        inputImagen.value = seleccionActual.imagen;
        inputOpinion.value = seleccionActual.opinion;
        inputValoracion.value = seleccionActual.valoracion;

        estrellas.forEach(e =>
            e.classList.toggle(
                "activa",
                Number(e.dataset.value) <= seleccionActual.valoracion
            )
        );

        tituloForm.textContent = "Editar valoración";
        cancelar.style.display = "inline";
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    btnEliminarModal.onclick = () => {
        if (!confirm("¿Eliminar esta valoración?")) return;

        const d = new FormData();
        d.append("id", seleccionActual.id);

        fetch("backend/eliminar.php", { method: "POST", body: d })
            .then(() => { cerrar(); cargar(); });
    };

    form.onsubmit = e => {
        e.preventDefault();

        if (!inputTitulo.value.trim()) {
            alert("El título no puede estar vacío");
            return;
        }

        if (!inputValoracion.value) {
            alert("Selecciona una valoración");
            return;
        }

        botonGuardar.disabled = true;

        fetch("backend/guardar.php", {
            method: "POST",
            body: new FormData(form)
        })
        .then(r => r.json())
        .then(() => {
            resetForm();
            cargar();
        })
        .finally(() => botonGuardar.disabled = false);
    };

    cancelar.onclick = resetForm;

    function resetForm() {
        form.reset();
        inputId.value = "";
        inputValoracion.value = "";
        estrellas.forEach(e => e.classList.remove("activa"));
        cancelar.style.display = "none";
        tituloForm.textContent = "Añadir valoración";
    }
});


