<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <title>Valoración de Películas y Series</title>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="public/css/styles.css">
</head>
<body>

<header>
    <h1>🎬 Valoración de Películas y Series</h1>
    <p>Valora lo que has visto y ordénalo según tu opinión</p>
</header>

<main>

<section id="formulario">
    <h2 id="titulo-form">Añadir valoración</h2>

    <form id="formValoracion">
        <input type="hidden" id="id" name="id">

        <label>Título</label>
        <input type="text" id="titulo" name="titulo" required>

        <label>Tipo</label>
        <select id="tipo" name="tipo">
            <option value="pelicula">Película</option>
            <option value="serie">Serie</option>
        </select>

        <label>URL imagen</label>
        <input type="url" id="imagen" name="imagen">

        <label>Valoración</label>
        <div id="estrellas" class="estrellas">
            <span data-value="1">★</span>
            <span data-value="2">★</span>
            <span data-value="3">★</span>
            <span data-value="4">★</span>
            <span data-value="5">★</span>
        </div>

        <input type="hidden" id="valoracion" name="valoracion">

        <label>Opinión</label>
        <textarea id="opinion" name="opinion" rows="4"></textarea>

        <button type="submit">Guardar</button>
        <button type="button" id="cancelar" style="display:none;">Cancelar</button>
    </form>
</section>

<section id="lista">
    <h2>Mis valoraciones</h2>

    <!-- BUSCADOR -->
    <input
        type="text"
        id="buscador"
        placeholder="Buscar por título..."
        style="width:100%; margin-bottom:10px;"
    >

    <!-- FILTROS -->
    <div style="display:flex; gap:10px; margin-bottom:10px;">
        <select id="filtroTipo">
            <option value="todas">Todas</option>
            <option value="pelicula">Películas</option>
            <option value="serie">Series</option>
        </select>

        <select id="orden">
            <option value="desc">Mejor valoradas</option>
            <option value="asc">Peor valoradas</option>
        </select>
    </div>

    <!-- CONTADOR (CLAVE) -->
    <p id="contador" style="margin-bottom:15px; color:#b3b3b3;"></p>

    <!-- CARDS -->
    <div id="valoraciones"></div>
</section>

</main>

<!-- MODAL -->
<div id="modal" class="modal">
    <div class="modal-contenido">
        <span id="cerrarModal">✕</span>

        <div class="modal-grid">
            <img id="modalImg">

            <div class="modal-info">
                <h2 id="modalTitulo"></h2>
                <div id="modalStars"></div>
                <p id="modalOpinion"></p>

                <div class="acciones">
                    <button id="modalEditar">Editar</button>
                    <button id="modalEliminar">Eliminar</button>
                </div>
            </div>
        </div>
    </div>
</div>

<footer>
    <p>Proyecto Ingeniería Web I</p>
</footer>

<script src="public/js/script.js"></script>
</body>
</html>
