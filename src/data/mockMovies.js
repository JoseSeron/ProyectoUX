export const MOCK_PELICULAS = [
  {
    id: 101,
    titulo: "Dune: Part Two",
    puntuacion: 8.4,
    sinopsis:
      "Paul Atreides se une a Chani y a los Fremen mientras busca venganza contra los conspiradores que destruyeron a su familia.",
    fechaEstreno: "2024-02-27",
    duracion: 166,
    generos: ["Ciencia ficción", "Aventura"],
    poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
    trailerKey: "Way9Dexny3w",
    galeria: [
      "https://image.tmdb.org/t/p/w780/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
      "https://image.tmdb.org/t/p/w780/8uVKfOJUhmybNsVh089EqLHUYEG.jpg",
    ],
  },
  {
    id: 102,
    titulo: "Interstellar",
    puntuacion: 8.6,
    sinopsis:
      "Un grupo de exploradores aprovecha un agujero de gusano recién descubierto para superar las limitaciones de los viajes espaciales humanos.",
    fechaEstreno: "2014-11-05",
    duracion: 169,
    generos: ["Aventura", "Drama", "Ciencia ficción"],
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    trailerKey: "zSWdZVtXT7E",
    galeria: [
      "https://image.tmdb.org/t/p/w780/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    ],
  },
  {
    id: 103,
    titulo: "Spider-Man: Across the Spider-Verse",
    puntuacion: 8.5,
    sinopsis:
      "Miles Morales se embarca en una aventura épica a través del multiverso junto a Gwen Stacy y un nuevo equipo de Spider-Personas.",
    fechaEstreno: "2023-05-31",
    duracion: 140,
    generos: ["Animación", "Acción", "Aventura"],
    poster: "https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg",
    backdrop: "https://image.tmdb.org/t/p/w780/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    trailerKey: "cqGjhVJWtEg",
    galeria: [
      "https://image.tmdb.org/t/p/w780/4HodYYKEIsGOdinkGi2Ucz6X9i0.jpg",
    ],
  },
];

export const MOCK_CATALOGO = {
  nowPlaying: MOCK_PELICULAS,
  upcoming: [...MOCK_PELICULAS].reverse(),
  topRated: [MOCK_PELICULAS[1], MOCK_PELICULAS[2], MOCK_PELICULAS[0]],
};
