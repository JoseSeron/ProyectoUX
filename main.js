// IMPORTACION DE LIBRERIAS NECESARIAS PARA EL SERVIDOR
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const fs = require('fs');
const path = require('path');

// INICIALIZACION DE LA APLICACION EXPRESS Y MIDDLEWARES
const app = express();
app.use(cors());
app.use(express.json());

// CONFIGURACION DE PUERTO Y CREDENCIALES DE LA API DE TMDB
const PORT = process.env.PORT || 3000;
const TMDB_KEY = process.env.TMDB_API_KEY || '2bc6e0b86d49d74f8618dcc714a3fb60';
const TMDB_BASE = 'https://api.themoviedb.org/3';
const IMG_BASE = 'https://image.tmdb.org/t/p/w500';

// CONFIGURACION DEL ARCHIVO LOCAL PARA PERSISTENCIA DE FAVORITOS
const DB_FILE = path.join(__dirname, 'favoritos.json');
if (!fs.existsSync(DB_FILE)) fs.writeFileSync(DB_FILE, JSON.stringify({}));

// FUNCIONES AUXILIARES PARA LEER Y GUARDAR EN EL ARCHIVO JSON
const leerFavoritos = () => JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
const guardarFavoritos = (data) => fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));

// FUNCION PARA LIMPIAR Y ESTANDARIZAR LOS DATOS DE CADA PELICULA
const formatearPelicula = (m) => ({
    id: m.id,
    title: m.title,
    rating: m.vote_average ? Number(m.vote_average.toFixed(1)) : 0,
    overview: m.overview || 'Sin descripcion disponible.',
    poster: m.poster_path ? `${IMG_BASE}${m.poster_path}` : null,
    backdrop: m.backdrop_path ? `${IMG_BASE}${m.backdrop_path}` : null,
    releaseDate: m.release_date || ''
});

// RUTA 1: OBTENER CATALOGO POR CATEGORIAS (NOW PLAYING, UPCOMING Y TOP RATED)
app.get('/api/movies/categories', async (req, res) => {
    try {
        const params = { api_key: TMDB_KEY, language: 'es-MX', page: 1 };

        // PETICIONES EN PARALELO A TMDB PARA LAS TRES CATEGORIAS
        const [nowPlaying, upcoming, topRated] = await Promise.all([
            axios.get(`${TMDB_BASE}/movie/now_playing`, { params }),
            axios.get(`${TMDB_BASE}/movie/upcoming`, { params }),
            axios.get(`${TMDB_BASE}/movie/top_rated`, { params })
        ]);

        // RESPUESTA CON LAS LISTAS FORMATEADAS PARA EL FRONTEND
        res.json({
            nowPlaying: nowPlaying.data.results.map(formatearPelicula),
            upcoming: upcoming.data.results.map(formatearPelicula),
            topRated: topRated.data.results.map(formatearPelicula)
        });
    } catch (error) {
        console.error('DETALLE ERROR TMDB:', error.response?.data || error.message);
        res.status(500).json({ error: 'Error al consultar categorias en TMDB', detalle: error.message });
    }
});

// RUTA 2: OBTENER DETALLE DE PELICULA, TRAILER DE YOUTUBE Y GALERIA DE IMAGENES
app.get('/api/movies/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const params = {
            api_key: TMDB_KEY,
            language: 'es-MX',
            append_to_response: 'videos,images',
            include_image_language: 'es,en,null'
        };

        // CONSULTA DE DETALLES ESPECIFICOS POR ID DE PELICULA
        const { data } = await axios.get(`${TMDB_BASE}/movie/${id}`, { params });

        // FILTRADO PARA OBTENER EL TRAILER OFICIAL EN YOUTUBE
        const videos = data.videos?.results || [];
        const trailer = videos.find(v => v.site === 'YouTube' && v.type === 'Trailer') || videos[0];

        // EXTRACCION DE MAXIMO 6 IMAGENES PARA LA GALERIA
        const gallery = (data.images?.backdrops || []).slice(0, 6).map(img => `${IMG_BASE}${img.file_path}`);

        // RESPUESTA COMPLETA CON DETALLES, TRAILER Y GALERIA
        res.json({
            ...formatearPelicula(data),
            genres: data.genres?.map(g => g.name) || [],
            trailerKey: trailer ? trailer.key : null,
            trailerUrl: trailer ? `https://youtube.com{trailer.key}` : null,
            gallery
        });
    } catch (error) {
        console.error('DETALLE ERROR TMDB:', error.response?.data || error.message);
        res.status(500).json({ error: 'Error al obtener detalle de pelicula' });
    }
});

// RUTA 3: OBTENER LA LISTA DE PELICULAS FAVORITAS DE UN USUARIO
app.get('/api/favorites/:userId', (req, res) => {
    const db = leerFavoritos();
    res.json(db[req.params.userId] || []);
});

// RUTA 4: AGREGAR UNA PELICULA A LA LISTA DE FAVORITOS DEL USUARIO
app.post('/api/favorites', (req, res) => {
    const { userId, movie } = req.body;

    // VALIDACION DE DATOS OBLIGATORIOS EN LA PETICION
    if (!userId || !movie || !movie.id) {
        return res.status(400).json({ error: 'Faltan datos: userId y objeto movie son requeridos' });
    }

    const db = leerFavoritos();
    if (!db[userId]) db[userId] = [];

    // EVITAR DUPLICADOS ANTES DE GUARDAR EN EL ARCHIVO JSON
    if (!db[userId].some(item => item.id === movie.id)) {
        db[userId].push(movie);
        guardarFavoritos(db);
    }

    res.status(201).json({ message: 'Agregada a favoritos', favorites: db[userId] });
});

// RUTA 5: ELIMINAR UNA PELICULA DE LA LISTA DE FAVORITOS DEL USUARIO
app.delete('/api/favorites/:userId/:movieId', (req, res) => {
    const { userId, movieId } = req.params;
    const db = leerFavoritos();

    // FILTRADO PARA REMOVER LA PELICULA INDICADA
    if (db[userId]) {
        db[userId] = db[userId].filter(item => String(item.id) !== String(movieId));
        guardarFavoritos(db);
    }

    res.json({ message: 'Eliminada de favoritos', favorites: db[userId] || [] });
});

// ARRANQUE DEL SERVIDOR ESCUCHANDO EN EL PUERTO CONFIGURADO
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

process.on('uncaughtException', (err) => {
    console.error('ERROR NO CAPTURADO:', err);
});

setInterval(() => { }, 1000 * 60 * 60);
