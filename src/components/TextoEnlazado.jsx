import { Link } from "react-router-dom";

function TextoEnlazado({ texto, indiceWiki }) {
  if (!texto) return null;
  const claves = Object.keys(indiceWiki || {});
  if (claves.length === 0) return <p>{texto}</p>;

  // Ordenar de más larga a más corta ("Hacha Cargada" antes que "Hacha")
  const ordenadas = [...claves].sort((a, b) => b.length - a.length);
  const escapadas = ordenadas.map((c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`\\b(${escapadas.join("|")})\\b`, "gi");
  const partes = texto.split(regex);

  return (
    <p>
      {partes.map((parte, i) => {
        const ruta = indiceWiki[parte.toLowerCase()];
        return ruta ? (
          <Link key={i} to={ruta} className="link-lore">{parte}</Link>
        ) : (
          parte
        );
      })}
    </p>
  );
}

export default TextoEnlazado;