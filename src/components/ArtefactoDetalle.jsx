import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { RegistroLoreArtefactos } from "./historias";

function ArtefactoDetalle() {
  const { id } = useParams();
  const [artefacto, setArtefacto] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/artefactos/${id}`)
      .then((res) => res.json())
      .then((datos) => setArtefacto(datos))
      .catch((error) => console.error("Error al cargar artefacto:", error));
  }, [id]);

  if (!artefacto) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Calibrando planos del artefacto...</h2>;
  }

  // Buscamos si este artefacto tiene capítulos detallados registrados por su slug
  const capitulosLore = RegistroLoreArtefactos[artefacto.slug];

  return (
    <div className="detalle-container">
      <Link to="/" className="btn-regresar">⬅ Volver al Buscador</Link>

      <div className="wiki-layout">
        {/* COLUMNA 1: Índice Dinámico */}
        <nav className="wiki-indice">
          <h3>Contenido</h3>
          <ul>
            {capitulosLore ? (
              capitulosLore.map((cap) => (
                <li key={cap.id}>
                  <a href={`#${cap.id}`}>{cap.titulo}</a>
                </li>
              ))
            ) : (
              <li><a href="#resumen">Descripción General</a></li>
            )}
            <li><a href="#composicion">Composición y Materiales</a></li>
          </ul>
        </nav>

        {/* COLUMNA 2: Contenido Central */}
        <div className="wiki-contenido">
          <h1>{artefacto.nombre}</h1>
          <p className="texto-resumen"><em>{artefacto.tipo || "Artefacto"}</em></p>

          <div className="texto-largo">
            {capitulosLore ? (
              capitulosLore.map((cap) => (
                <section key={cap.id} style={{ marginBottom: "28px" }}>
                  <h2 id={cap.id}>{cap.titulo}</h2>
                  {cap.contenido}
                </section>
              ))
            ) : (
              <section style={{ marginBottom: "28px" }}>
                <h2 id="resumen">Descripción General</h2>
                <p>{artefacto.descripcion}</p>
              </section>
            )}

            {/* Lista de Materiales desde PostgreSQL */}
            <section>
              <h2 id="composicion">Composición y Materiales</h2>
              {artefacto.materiales && artefacto.materiales.length > 0 ? (
                <ul>
                  {artefacto.materiales.map((mat) => (
                    <li key={mat.idMaterial}>
                      <strong>{mat.nombre}</strong>
                    </li>
                  ))}
                </ul>
              ) : (
                <p style={{ color: "#a9a9a9" }}>Composición de materiales sin registrar.</p>
              )}
            </section>
          </div>
        </div>

        {/* COLUMNA 3: Ficha Técnica */}
        <aside className="wiki-ficha">
          <div className="ficha-imagen">
            <img
              src={`/artefactos/${artefacto.slug}.jpg`}
              alt={`Plano de ${artefacto.nombre}`}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/300x400?text=Plano+Clasificado";
              }}
            />
          </div>

          <div className="ficha-datos">
            <h3>Expediente Técnico</h3>
            <p><strong>Tipo:</strong> {artefacto.tipo || "Desconocido"}</p>
            <p><strong>Creación:</strong> {artefacto.fechaCreacion || "Desconocida"}</p>
            <p><strong>Peso:</strong> {artefacto.pesoKg != null ? `${artefacto.pesoKg} kg` : "Desconocido"}</p>

            {artefacto.duenos && artefacto.duenos.length > 0 && (
              <div style={{ marginTop: "15px", borderTop: "1px solid #555", paddingTop: "10px" }}>
                <h4 style={{ color: "#d4af37", marginBottom: "8px" }}>
                  {artefacto.duenos.length > 1 ? "Dueños / Portadores" : "Dueño / Portador"}
                </h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.95rem" }}>
                  {artefacto.duenos.map((dueno) => (
                    <li key={dueno.idPersonaje} style={{ marginBottom: "6px" }}>
                      <Link to={`/personaje/${dueno.idPersonaje}`} className="link-lore">
                        {dueno.alias || dueno.nombreCompleto}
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

export default ArtefactoDetalle;