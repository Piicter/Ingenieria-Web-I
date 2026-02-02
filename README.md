# 🎬 Proyecto: Blog de valoración de Películas y Series

Este proyecto consiste en una aplicación web desarrollada como práctica de la asignatura **Ingeniería Web I**, cuyo objetivo es permitir al usuario **valorar películas y series**, añadir una **opinión personal** y **ordenarlas según la valoración otorgada**.

La aplicación combina **frontend (HTML, CSS y JavaScript)** con **backend en PHP** y una **base de datos MySQL**, de forma que las valoraciones se almacenan de manera persistente y no se pierden al recargar la página.



## 🛠️ Tecnologías utilizadas

- **HTML5**: estructura de la aplicación  
- **CSS3**: diseño y estilo visual (inspirado en la estética de Netflix)  
- **JavaScript**: lógica de la aplicación, gestión del DOM y valoraciones con estrellas  
- **PHP**: procesamiento del formulario y acceso a la base de datos  
- **MySQL**: almacenamiento persistente de las valoraciones  
- **XAMPP**: entorno de desarrollo local  



## ▶️ Cómo ejecutar el proyecto

1. Instalar **XAMPP** y arrancar los servicios **Apache** y **MySQL**.
2. Copiar la carpeta del proyecto en:
   xampp/htdocs/Proyecto_final_LauraCamilaSilva
3. Crear la base de datos en **phpMyAdmin** con el nombre:
4. Crear la tabla `valoraciones` con la estructura definida en el archivo `bd.sql`.
5. Abrir el navegador y acceder a:
http://localhost/Proyecto_final_LauraCamilaSilva/

A partir de ese momento la aplicación estará lista para su uso.



## 👤 Uso de la aplicación (nivel usuario)

1. El usuario accede a la página principal.
2. Rellena el formulario indicando:
- Título de la película o serie.
- Tipo (película o serie).
- URL de la portada.
- Valoración mediante estrellas (1 a 5).
- Opinión personal.
3. Al pulsar Guardar valoración, los datos se envían al servidor y se almacenan en la base de datos.
4. Las valoraciones se muestran en forma de tarjetas con imagen, título, opinión y estrellas.
5. Al recargar la página, las valoraciones no desaparecen, ya que se recuperan automáticamente desde la base de datos.



## 📁 Estructura del proyecto
Proyecto_final_LauraCamilaSilva

├── index.php

├── public

│ ├── css

│ │ └── styles.css

│ └── js

│ └── script.js

├── backend

│ ├── conexion.php

│ ├── guardar.php

│ ├── listar.php

│ └── bd.sql

└── README.md



## ✅ Funcionalidades principales

- Añadir valoraciones de películas y series.
- Valoración mediante estrellas.
- Opinión personalizada.
- Ordenación por puntuación.
- Persistencia de datos con MySQL.
- Interfaz clara y visual.

## 🗄️ Base de datos y datos de ejemplo

El proyecto incluye un archivo `bd.sql` dentro de la carpeta `backend` que contiene:

- La creación de la base de datos `peliculas_series`.
- La creación de la tabla `valoraciones`, con clave primaria y autoincremento.
- Un conjunto completo de **datos de ejemplo (29 registros)** con películas y series reales.

De esta forma, al importar el archivo `bd.sql` en MySQL mediante phpMyAdmin, la aplicación se puede ejecutar directamente con contenido ya cargado, facilitando la corrección y prueba del proyecto sin necesidad de introducir datos manualmente.

Los datos de la base de datos se recuperan desde PHP y se envían al frontend en formato JSON, permitiendo que las valoraciones se muestren automáticamente al cargar la página.


## 🎓 Observaciones finales

Este proyecto tiene como finalidad demostrar los conocimientos adquiridos en las distintas unidades didácticas de la asignatura, integrando frontend y backend en una aplicación web funcional y organizada.


   


🎓 Observaciones finales
Este proyecto tiene como finalidad demostrar los conocimientos adquiridos en las distintas unidades didácticas de la asignatura, integrando frontend y backend en una aplicación web funcional y organizada.
