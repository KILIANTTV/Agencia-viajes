SET FOREIGN_KEY_CHECKS = 0;

TRUNCATE TABLE viajes1dia;
TRUNCATE TABLE ciudades;
TRUNCATE TABLE continentes;

SET FOREIGN_KEY_CHECKS = 1;

INSERT INTO continentes (id, nombre, imagen, descripcion, page_url) VALUES
(1, 'Europa', 'img/continents/Europa.avif', 'Historia, cultura y arquitectura en cada rincón.', 'europa.html'),
(2, 'Asia', 'img/continents/asia.jpg', 'Tradición milenaria, modernidad y paisajes exóticos.', 'asia.html'),
(3, 'América del Norte', 'img/continents/America_Norte.avif', 'Grandes metrópolis y parques naturales impresionantes.', 'norteamerica.html'),
(4, 'América del Sur', 'img/continents/America_sur.avif', 'Aventura, selvas vibrantes y culturas ancestrales.', 'sudamerica.html'),
(5, 'África', 'img/continents/Africa.jpg', 'Safaris inolvidables y naturaleza en estado puro.', 'africa.html'),
(6, 'Oceanía', 'img/continents/australia.gif', 'Playas paradisíacas, arrecifes y maravillas naturales.', 'oceania.html');


INSERT INTO ciudades (nombre, imagen, descripcion, continente_id, page_url) VALUES
('París', 'img/cities/paris.jpg', 'Visita la torre Eiffel y los museos del Louvre.', 1, 'ciudad_paris.html'),
('Roma', 'img/cities/Roma.jpg', 'Descubre el Coliseo y la Fontana di Trevi.', 1, 'ciudad_roma.html'),
('Londres', 'img/cities/Londres.jpg', 'Big Ben, el Palacio de Buckingham y mucho más.', 1, 'ciudad_londres.html'),
('Tokio', 'img/cities/Tokio.jpg', 'Tecnología punta y templos antiguos.', 2, 'ciudad_tokio.html'),
('Bangkok', 'img/cities/Bangkok.jpg', 'Templos dorados y una gastronomía increíble.', 2, 'ciudad_bangkok.html'),
('Bali', 'img/cities/Bali.jpg', 'Playas tropicales y arrozales infinitos.', 2, 'ciudad_bali.html'),
('Nueva York', 'img/cities/Nueva york.jpg', 'La ciudad que nunca duerme.', 3, 'ciudad_nueva_york.html'),
('Toronto', 'img/cities/Toronto.jpg', 'Diversidad cultural y la Torre CN.', 3, 'ciudad_toronto.html'),
('Cusco', 'img/cities/Cusco.jpg', 'La puerta de entrada a Machu Picchu.', 4, 'ciudad_cusco.html'),
('Río de Janeiro', 'img/cities/Rio de janeiro.jpg', 'Playas, carnaval y el Cristo Redentor.', 4, 'ciudad_rio.html'),
('Kenia', 'img/cities/Kenia.jpg', 'Safaris en el Masái Mara.', 5, 'ciudad_kenia.html'),
('El Cairo', 'img/cities/El cairo.jpg', 'Las pirámides y el Nilo.', 5, 'ciudad_cairo.html'),
('Sídney', 'img/cities/sidney.webp', 'La Ópera y surf en Bondi Beach.', 6, 'ciudad_sydney.html'),
('Auckland', 'img/cities/Auckland.jpg', 'Paisajes de película y cultura maorí.', 6, 'ciudad_auckland.html');

INSERT INTO viajes1dia (nombre, imagen, descripcion, precio, page_url, ciudad_id) VALUES
('Toledo', 'img/trips/Toledo.webp', 'La ciudad medieval con vistas espectaculares al río Tajo.', 'Desde 30€', 'viaje_1dia_toledo.html', NULL),
('Segovia', 'img/trips/Segovia.jpg', 'Castillo de cuento y acueducto romano milenario.', 'Desde 25€', 'viaje_1dia_segovia.html', NULL),
('Granada - La Alhambra', 'img/trips/granada.jpg', 'El palacio andaluz más espectacular de España.', 'Desde 45€', 'viaje_1dia_alhambra.html', NULL),
('Montserrat', 'img/trips/montserrat.jpg', 'Monasterio benedictino entre formaciones rocosas únicas.', 'Desde 35€', 'viaje_1dia_montserrat.html', NULL),
('Córdoba', 'img/trips/cordoba.jpg', 'La Mezquita y el barrio judío en la Andalucía medieval.', 'Desde 40€', 'viaje_1dia_cordoba.html', NULL),
('Cuenca', 'img/trips/cuenca.jpg', 'Las Casas Colgadas y paisajes de película.', 'Desde 28€', 'viaje_1dia_cuenca.html', NULL);
