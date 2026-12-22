// "Amélie" -> "amelie": así no importan las tildes ni las mayúsculas
function limpiar(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export default function filtrarPeliculas(peliculas, busqueda) {
  const texto = limpiar(busqueda);
  if (!texto) return peliculas;
  return peliculas.filter((p) => limpiar(p.titulo).includes(texto));
}
