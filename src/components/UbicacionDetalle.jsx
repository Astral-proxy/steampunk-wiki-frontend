import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function UbicacionDetalle() {
  const { id } = useParams();
  const [ubicacion, setUbicacion] = useState(null);

  useEffect(() => {
    setUbicacion(null);
    fetch(`http://localhost:8080/api/ubicaciones/${id}`)
      .then((res) => res.json())
      .then((datos) => setUbicacion(datos))
      .catch((err) => console.error("Error al cargar ubicación:", err));
  }, [id]);

  if (!ubicacion) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Consultando mapas cartográficos...</h2>;

  return (
    <div className="detalle-container">
      <Link to="/" className="btn-regresar">⬅ Volver al Buscador</Link>

      <div className="wiki-layout">
        <nav className="wiki-indice">
          <h3>Contenido</h3>
          <ul>
            <li><a href="#descripcion">Descripción</a></li>
            <li><a href="#sublugares">Lugares en esta Zona</a></li>
            <li><a href="#habitantes">Personajes y Materiales</a></li>
          </ul>
        </nav>

        <div className="wiki-contenido">
          <h1>{ubicacion.nombreLugar}</h1>
          <p className="texto-resumen"><em>{ubicacion.tipoLugar || "Ubicación"}</em></p>

          <div className="texto-largo">
            <h2 id="descripcion">Descripción</h2>
            <p>{ubicacion.descripcion}</p>

            {ubicacion.subUbicaciones && ubicacion.subUbicaciones.length > 0 && (
              <>
                <h2 id="sublugares">Lugares dentro de {ubicacion.nombreLugar}</h2>
                <ul>
                  {ubicacion.subUbicaciones.map((sub) => (
                    <li key={sub.idUbicacion}>
                      <Link to={`/ubicacion/${sub.slug}`} className="link-lore">{sub.nombreLugar}</Link>{" "}
                      <span style={{ color: "#a9a9a9" }}>({sub.tipoLugar})</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 id="habitantes">Recursos y Habitantes</h2>
            {ubicacion.materialesEncontrados && ubicacion.materialesEncontrados.length > 0 && (
              <>
                <h4 style={{ color: "#d4af37" }}>Materiales disponibles:</h4>
                <ul>
                  {ubicacion.materialesEncontrados.map((mat) => (
                    <li key={mat.idMaterial}>
                      <Link to={`/material/${mat.slug}`} className="link-lore">{mat.nombre}</Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>

        <aside className="wiki-ficha">
          <div className="ficha-imagen">
            <img
              src={`/ubicaciones/${ubicacion.slug}.jpg`}
              alt={ubicacion.nombreLugar}
              onError={(e) => { e.target.src = "https://via.placeholder.com/300x400?text=Mapa+del+Lugar"; }}
            />
          </div>

          <div className="ficha-datos">
            <h3>Datos Geográficos</h3>
            <p><strong>Categoría:</strong> {ubicacion.tipoLugar || "Desconocida"}</p>
            {ubicacion.ubicacionPadre && (
              <p>
                <strong>Ubicado en:</strong>{" "}
                <Link to={`/ubicacion/${ubicacion.ubicacionPadre.slug}`} className="link-lore">
                  {ubicacion.ubicacionPadre.nombreLugar}
                </Link>
              </p>
            )}

            {ubicacion.personajesResidentes && ubicacion.personajesResidentes.length > 0 && (
              <div style={{ marginTop: "15px", borderTop: "1px solid #555", paddingTop: "10px" }}>
                <h4 style={{ color: "#d4af37", marginBottom: "8px" }}>Personajes en esta Zona</h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {ubicacion.personajesResidentes.map((p) => (
                    <li key={p.idPersonaje} style={{ marginBottom: "6px" }}>
                      <Link to={`/personaje/${p.idPersonaje}`} className="link-lore">
                        {p.alias || p.nombreCompleto}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default UbicacionDetalle;