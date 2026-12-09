import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { RegistroHistorias } from "./historias";
import TextoEnlazado from "./TextoEnlazado";

function PersonajeDetalle() {
  const { id } = useParams();
  const [personaje, setPersonaje] = useState(null);
  const [noEncontrado, setNoEncontrado] = useState(false);
  const [indiceWiki, setIndiceWiki] = useState({});

  // 1. Cargar los datos del personaje actual
  useEffect(() => {
    setPersonaje(null);
    setNoEncontrado(false);

    fetch(`http://localhost:8080/api/personajes/${id}`)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("Expediente no encontrado");
        }
        return respuesta.json();
      })
      .then((datos) => setPersonaje(datos))
      .catch(() => setNoEncontrado(true));
  }, [id]);

  // 2. Construir el diccionario global de enlaces existentes para TextoEnlazado
  useEffect(() => {
    const fetchSeguro = (url) =>
      fetch(url)
        .then((res) => (res.ok ? res.json() : []))
        .catch(() => []);

    Promise.all([
      fetchSeguro("http://localhost:8080/api/personajes"),
      fetchSeguro("http://localhost:8080/api/artefactos"),
      fetchSeguro("http://localhost:8080/api/ubicaciones"),
      fetchSeguro("http://localhost:8080/api/materiales"),
      fetchSeguro("http://localhost:8080/api/organizaciones")
    ]).then(([pers, arts, ubis, mats, orgs]) => {
      const mapa = {};

      pers.forEach((p) => {
        if (p.alias) mapa[p.alias.toLowerCase()] = `/personaje/${p.alias.toLowerCase()}`;
        if (p.nombreCompleto) mapa[p.nombreCompleto.toLowerCase()] = `/personaje/${p.idPersonaje}`;
      });
      arts.forEach((a) => {
        if (a.nombre) mapa[a.nombre.toLowerCase()] = `/artefacto/${a.slug}`;
      });
      ubis.forEach((u) => {
        if (u.nombreLugar) mapa[u.nombreLugar.toLowerCase()] = `/ubicacion/${u.slug}`;
      });
      mats.forEach((m) => {
        if (m.nombre) mapa[m.nombre.toLowerCase()] = `/material/${m.slug}`;
      });
      orgs.forEach((o) => {
        if (o.nombre) mapa[o.nombre.toLowerCase()] = `/faccion/${o.slug}`;
      });

      setIndiceWiki(mapa);
    });
  }, []);

  if (noEncontrado) {
    return (
      <div className="detalle-container" style={{ textAlign: "center", marginTop: "60px" }}>
        <h2 style={{ color: "#d4af37" }}>Expediente aún no registrado en los archivos</h2>
        <p style={{ color: "#ccc", marginBottom: "20px" }}>
          Este personaje fue mencionado en la historia, pero su ficha oficial todavía no ha sido creada o aprobada.
        </p>
        <Link to="/" className="btn-regresar">⬅ Volver al Catálogo</Link>
      </div>
    );
  }

  if (!personaje) {
    return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Cargando engranajes...</h2>;
  }

  // Capítulos escritos manualmente en src/components/historias/
  const capitulosManuales = RegistroHistorias[personaje.alias] || [];

  // Secciones enviadas desde el formulario web (formato "## Título\nPárrafos")
  const seccionesFormulario =
    capitulosManuales.length === 0 && personaje.loreDetallado
      ? personaje.loreDetallado
          .split(/^##\s+/m)
          .filter(Boolean)
          .map((bloque, idx) => {
            const [titulo, ...parrafos] = bloque.split("\n");
            return {
              id: `seccion-${idx}`,
              titulo: titulo.trim(),
              parrafos: parrafos.filter((p) => p.trim())
            };
          })
      : [];

  return (
    <div className="detalle-container">
      <Link to="/" className="btn-regresar">⬅ Volver al Catálogo</Link>

      <div className="wiki-layout">
        {/* COLUMNA 1: Índice Dinámico */}
        <nav className="wiki-indice">
          <h3>Contenido</h3>
          <ul>
            <li><a href="#resumen">Resumen</a></li>
            {capitulosManuales.map((cap) => (
              <li key={cap.id}>
                <a href={`#${cap.id}`}>{cap.titulo}</a>
              </li>
            ))}
            {seccionesFormulario.map((sec) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`}>{sec.titulo}</a>
              </li>
            ))}
          </ul>
        </nav>

        {/* COLUMNA 2: Historia Completa (Centro) */}
        <div className="wiki-contenido">
          <h1>{personaje.nombreCompleto || personaje.nombre}</h1>

          <h2 id="resumen">Resumen</h2>
          <div className="texto-resumen">
            <em>
              <TextoEnlazado
                texto={personaje.biografia || personaje.descripcion}
                indiceWiki={indiceWiki}
              />
            </em>
          </div>

          {capitulosManuales.length > 0 ? (
            capitulosManuales.map((cap) => (
              <div key={cap.id} className="texto-largo">
                <h2 id={cap.id}>{cap.titulo}</h2>
                {cap.contenido}
              </div>
            ))
          ) : seccionesFormulario.length > 0 ? (
            seccionesFormulario.map((sec) => (
              <div key={sec.id} className="texto-largo">
                <h2 id={sec.id}>{sec.titulo}</h2>
                {sec.parrafos.map((parrafo, idx) => (
                  <TextoEnlazado key={idx} texto={parrafo} indiceWiki={indiceWiki} />
                ))}
              </div>
            ))
          ) : (
            <p style={{ marginTop: "20px", color: "#a9a9a9" }}>
              Los registros detallados de este personaje aún están siendo investigados...
            </p>
          )}
        </div>

        {/* COLUMNA 3: Ficha Técnica (Tarjeta de la Derecha) */}
        <aside className="wiki-ficha">
          <div className="ficha-imagen">
            <img
              src={personaje.imagenUrl || `/personajes/${(personaje.alias || "default").toLowerCase()}.jpg`}
              alt={`Fotografía de ${personaje.nombreCompleto}`}
              onError={(e) => {
                e.target.src = "https://via.placeholder.com/300x400?text=Sin+Fotografía";
              }}
            />
          </div>

          <div className="ficha-datos">
            <h3>Expediente Técnico</h3>
            <p><strong>Alias:</strong> {personaje.alias || "Ninguno"}</p>
            {personaje.especie && (
              <p><strong>Especie:</strong> {personaje.especie.nombre}</p>
            )}
            <p><strong>Ocupación:</strong> {personaje.ocupacion || "Desconocida"}</p>
            <p><strong>Estatura:</strong> {personaje.estaturaCm ? `${personaje.estaturaCm} cm` : "Desconocida"}</p>
            <p><strong>Estado Civil:</strong> {personaje.estadoCivil || "Desconocido"}</p>

            {/* Ubicación Actual */}
            {personaje.ubicacionActual && (
              <p>
                <strong>Ubicación Base:</strong>{" "}
                <Link to={`/ubicacion/${personaje.ubicacionActual.slug}`} className="link-lore">
                  {personaje.ubicacionActual.nombreLugar}
                </Link>
              </p>
            )}

            {/* Organizaciones / Facciones */}
            {personaje.organizaciones && personaje.organizaciones.length > 0 && (
              <div style={{ marginTop: "15px", borderTop: "1px solid #555", paddingTop: "10px" }}>
                <h4 style={{ color: "#d4af37", marginBottom: "8px" }}>Facciones / Afiliación</h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.95rem" }}>
                  {personaje.organizaciones.map((org) => (
                    <li key={org.idOrganizacion} style={{ marginBottom: "6px" }}>
                      <Link to={`/faccion/${org.slug}`} className="link-lore">
                        {org.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Artefactos Dinámicos */}
            {personaje.artefactos && personaje.artefactos.length > 0 && (
              <div style={{ marginTop: "15px", borderTop: "1px solid #555", paddingTop: "10px" }}>
                <h4 style={{ color: "#d4af37", marginBottom: "8px" }}>Artefactos Vinculados</h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.95rem" }}>
                  {personaje.artefactos.map((art) => (
                    <li key={art.idArtefacto} style={{ marginBottom: "6px" }}>
                      <Link to={`/artefacto/${art.slug}`} className="link-lore">
                        {art.nombre}
                      </Link>{" "}
                      <span style={{ color: "#a9a9a9", fontSize: "0.85rem" }}>({art.tipo})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Relaciones Dinámicas */}
            {personaje.relaciones && Object.keys(personaje.relaciones).length > 0 && (
              <div style={{ marginTop: "15px", borderTop: "1px solid #555", paddingTop: "10px" }}>
                <h4 style={{ color: "#d4af37", marginBottom: "8px" }}>Relaciones Conocidas</h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, fontSize: "0.95rem" }}>
                  {Object.entries(personaje.relaciones).map(([nombreRelacionado, tipoVinculo]) => (
                    <li key={nombreRelacionado} style={{ marginBottom: "6px" }}>
                      <strong>
                        <Link to={`/personaje/${nombreRelacionado.toLowerCase()}`} className="link-lore">
                          {nombreRelacionado}
                        </Link>
                        :
                      </strong>{" "}
                      {tipoVinculo}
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

export default PersonajeDetalle;