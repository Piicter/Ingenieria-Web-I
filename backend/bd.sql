-- Base de datos: Valoración de Películas y Series
-- Ingeniería Web I

CREATE DATABASE IF NOT EXISTS peliculas_series
CHARACTER SET utf8mb4
COLLATE utf8mb4_general_ci;

USE peliculas_series;

DROP TABLE IF EXISTS valoraciones;

CREATE TABLE valoraciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    tipo VARCHAR(50),
    valoracion INT NOT NULL,
    opinion TEXT,
    imagen VARCHAR(500)
);

INSERT INTO valoraciones (id, titulo, tipo, valoracion, opinion, imagen) VALUES
(1,'Stranger Things','serie',4,'Es una serie que engancha fuerte porque mezcla muy bien nostalgia ochentera, terror ligero y aventura juvenil.','https://static.posters.cz/image/350/posters/stranger-things-one-sheet-i63329.jpg'),
(2,'Inception','pelicula',5,'Una película muy original que te mantiene pensando incluso después de terminarla.','https://m.media-amazon.com/images/I/91kFYg4fX3L._AC_SL1500_.jpg'),
(11,'Joker','pelicula',5,'Un clásico que cambió el cine de acción y ciencia ficción.','https://asturscore.com/wp-content/uploads/2019/09/Caratula-BSO-Joker-Hildur-Gugnadottir.jpg'),
(12,'Parasyte','pelicula',4,'Crítica social brillante con giros constantes.','https://pics.filmaffinity.com/Parasyte_Los_grises_Serie_de_TV-756718396-large.jpg'),
(13,'La La Land','pelicula',1,'Romántica y musical, visualmente preciosa.','https://www.movistarplus.es/recorte/n/caratula5/F4165457'),
(14,'Mad Max: Fury Road','pelicula',3,'Acción pura, ritmo constante y gran puesta en escena.','https://pics.filmaffinity.com/mad_max_fury_road-429261909-large.jpg'),
(15,'Breaking Bad','serie',5,'Evolución de personajes impecable y tensión constante.','https://m.media-amazon.com/images/M/MV5BMzU5ZGYzNmQtMTdhYy00OGRiLTg0NmQtYjVjNzliZTg1ZGE4XkEyXkFqcGc@._V1_.jpg'),
(16,'Dark','serie',4,'Compleja y muy bien construida. Requiere atención.','https://es.web.img3.acsta.net/pictures/17/11/10/12/27/3064798.jpg'),
(17,'The Mandalorian','serie',3,'Aventurera y visualmente atractiva, ideal para fans de Star Wars.','https://es.web.img3.acsta.net/pictures/19/08/23/15/39/2728562.jpg'),
(18,'Black Mirror','serie',1,'Episodios impactantes sobre tecnología y sociedad.','https://m.media-amazon.com/images/M/MV5BMGRjZDBjODMtMWQ1Zi00MWRkLTk5YTMtMDU1NTNkMzhkM2QwXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'),
(19,'Narcos','serie',2,'Interesante y tensa, basada en hechos reales.','https://m.media-amazon.com/images/I/91jkF8kLQqL._AC_UF894,1000_QL80_.jpg'),
(20,'One Piece','serie',5,'Una aventura larga pero increíblemente gratificante.','https://lafrikileria.com/171096/poster-one-piece-netflix-straw-hat-pirates.jpg'),
(21,'Made in Abyss','serie',5,'Una serie engañosa a primera vista, pero muy oscura y emotiva.','https://es.web.img3.acsta.net/pictures/23/12/07/19/11/5475242.jpg'),
(22,'Brooklyn Nine-Nine','serie',5,'Sitcom divertida que también toca temas sociales.','https://m.media-amazon.com/images/M/MV5BNzBiODQxZTUtNjc0MC00Yzc1LThmYTMtN2YwYTU3NjgxMmI4XkEyXkFqcGc@._V1_.jpg'),
(23,'Arcane','serie',3,'Serie de animación espectacular tanto visual como narrativamente.','https://cloudfront-eu-central-1.images.arcpublishing.com/diarioas/LSYYG7H3KBHNPP6ODN36AN3HHQ.jpg'),
(24,'American Horror Story','serie',5,'Muy buena aunque con algunos huecos argumentales.','https://images.justwatch.com/poster/19524624/s718/american-horror-story.jpg'),
(25,'Dune (2021)','pelicula',1,'Ciencia ficción épica, lenta pero muy bien construida.','https://es.web.img3.acsta.net/pictures/21/08/25/14/35/3349802.jpg'),
(26,'Expediente Warren','pelicula',3,'Primera película de los Warren con una historia sólida.','https://cineenserio.com/wp-content/uploads/2016/06/Expediente-Warren-El-caso-Enfield-cartel.jpg'),
(27,'La sociedad de la nieve','pelicula',2,'Impactante y muy bien dirigida.','https://images.ctfassets.net/4cd45et68cgf/4HXqHLksKw8jSBeULjWCk0/fdfa876a080b0bfdc91695a387ebc113/es-ES_sots_main_theatrical_vertical_27x40_cmyk_pre_1.jpg'),
(28,'Roma','pelicula',1,'Fotografía brutal y ritmo pausado.','https://www.ecartelera.com/carteles/14600/14657/006_p.jpg'),
(29,'El irlandés','pelicula',3,'Larga pero muy sólida.','https://hips.hearstapps.com/hmg-prod/images/irishman-vertical-rgb-spain-es-1572000686.jpg');
