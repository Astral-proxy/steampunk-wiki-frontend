import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function MaterialDetalle() {
  const { id } = useParams();
  const [material, setMaterial] = useState(null);

  useEffect(() => {
    setMaterial(null);
    fetch(`http://localhost:8080/api/materiales/${id}`)
      .then((res) => res.json())
      .then((datos) => setMaterial(datos))
      .catch((err) => console.error("Error al cargar material:", err));
  }, [id]);

  if (!material) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Analizando muestras del material...</h2>;

  return (
    <div className="detalle-container">
      <Link to="/" className="btn-regresar">⬅ Volver al Buscador</Link>

      <div className="wiki-layout">
        <nav className="wiki-indice">
          <h3>Contenido</h3>
          <ul>
            <li><a href="#que-es">¿Qué es?</a></li>
            <li><a href="#propiedades">Propiedades</a></li>
            <li><a href="#extraccion">Dónde se Encuentra</a></li>
          </ul>
        </nav>

        <div className="wiki-contenido">
          <h1>{material.nombre}</h1>
          <p className="texto-resumen"><em>{material.tipo || "Material"}</em></p>

          <div className="texto-largo">
            <h2 id="que-es">¿Qué es?</h2>
            <p>{material.descripcion || "Sin descripción detallada registrada."}</p>

            <h2 id="propiedades">Propiedades</h2>
            <p>{material.propiedades || "Sin propiedades registradas."}</p>

            <h2 id="extraccion">Dónde se Encuentra</h2>
            {material.ubicaciones && material.ubicaciones.length > 0 ? (
              <ul>
                {material.ubicaciones.map((u) => (
                  <li key={u.idUbicacion}>
                    <Link to={`/ubicacion/${u.slug}`} className="link-lore">{u.nombreLugar}</Link>{" "}
                    <span style={{ color: "#a9a9a9" }}>({u.tipoLugar})</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ color: "#a9a9a9" }}>Ubicación de extracción desconocida.</p>
            )}
          </div>
        </div>

        <aside className="wiki-ficha">
          <div className="ficha-imagen">
            <img
              src={`/materiales/${material.slug}.jpg`}
              alt={material.nombre}
              onError={(e) => { e.target.src = "https://via.placeholder.com/300x400?text=Muestra+de+Material"; }}
            />
          </div>

          <div className="ficha-datos">
            <h3>Ficha de Alquimia y Forja</h3>
            <p><strong>Clasificación:</strong> {material.tipo || "General"}</p>

            {material.artefactos && material.artefactos.length > 0 && (
              <div style={{ marginTop: "15px", borderTop: "1px solid #555", paddingTop: "10px" }}>
                <h4 style={{ color: "#d4af37", marginBottom: "8px" }}>Usado en Artefactos</h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {material.artefactos.map((art) => (
                    <li key={art.idArtefacto} style={{ marginBottom: "6px" }}>
                      <Link to={`/artefacto/${art.slug}`} className="link-lore">{art.nombre}</Link>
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

export default MaterialDetalle;