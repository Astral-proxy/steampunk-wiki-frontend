import { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";
import Header from "./components/Header";
import WikiCard from "./components/WikiCard";
import PersonajeDetalle from "./components/PersonajeDetalle";
import ArtefactoDetalle from "./components/ArtefactoDetalle";
import UbicacionDetalle from "./components/UbicacionDetalle";
import MaterialDetalle from "./components/MaterialDetalle";
import OrganizacionDetalle from "./components/OrganizacionDetalle";
import CrearPersonaje from "./components/CrearPersonaje";
import AdminModeracion from "./components/AdminModeracion";

function HomeSearch() {
  const [busqueda, setBusqueda] = useState("");
  const [personajes, setPersonajes] = useState([]);
  const [artefactos, setArtefactos] = useState([]);
  const [ubicaciones, setUbicaciones] = useState([]);
  const [materiales, setMateriales] = useState([]);
  const [organizaciones, setOrganizaciones] = useState([]);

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
    ]).then(([datosPersonajes, datosArtefactos, datosUbicaciones, datosMateriales, datosOrganizaciones]) => {
      setPersonajes(datosPersonajes);
      setArtefactos(datosArtefactos);
      setUbicaciones(datosUbicaciones);
      setMateriales(datosMateriales);
      setOrganizaciones(datosOrganizaciones);
    });
  }, []);

  const termino = busqueda.trim().toLowerCase();

  // Detección de palabras clave por categoría
  const soloPersonajes = termino === "personaje" || termino === "personajes";
  const soloArtefactos = termino === "artefacto" || termino === "artefactos";
  const soloUbicaciones =
    termino === "ubicacion" || termino === "ubicaciones" || termino === "lugar" || termino === "lugares";
  const soloMateriales = termino === "material" || termino === "materiales";
  const soloOrganizaciones =
    termino === "faccion" || termino === "facciones" || termino === "organizacion" || termino === "organizaciones";

  const hayFiltroDeCategoria =
    soloPersonajes || soloArtefactos || soloUbicaciones || soloMateriales || soloOrganizaciones;

  const coincideTag = (tags) => {
    if (!Array.isArray(tags)) return false;
    return tags.some((tag) => {
      const textoTag = typeof tag === "string" ? tag : tag?.nombre || "";
      return textoTag.toLowerCase().includes(termino);
    });
  };

  const personajesFiltrados = soloPersonajes
    ? personajes
    : hayFiltroDeCategoria
      ? []
      : personajes.filter(
          (p) =>
            (p.nombreCompleto && p.nombreCompleto.toLowerCase().includes(termino)) ||
            (p.alias && p.alias.toLowerCase().includes(termino)) ||
            (p.ocupacion && p.ocupacion.toLowerCase().includes(termino)) ||
            coincideTag(p.tags)
        );

  const artefactosFiltrados = soloArtefactos
    ? artefactos
    : hayFiltroDeCategoria
      ? []
      : artefactos.filter(
          (a) =>
            (a.nombre && a.nombre.toLowerCase().includes(termino)) ||
            (a.tipo && a.tipo.toLowerCase().includes(termino)) ||
            (a.descripcion && a.descripcion.toLowerCase().includes(termino)) ||
            (Array.isArray(a.materiales) &&
              a.materiales.some((m) => m.nombre?.toLowerCase().includes(termino))) ||
            (Array.isArray(a.duenos) &&
              a.duenos.some(
                (d) =>
                  d.alias?.toLowerCase().includes(termino) ||
                  d.nombreCompleto?.toLowerCase().includes(termino)
              ))
        );

  const ubicacionesFiltradas = soloUbicaciones
    ? ubicaciones
    : hayFiltroDeCategoria
      ? []
      : ubicaciones.filter(
          (u) =>
            (u.nombreLugar && u.nombreLugar.toLowerCase().includes(termino)) ||
            (u.tipoLugar && u.tipoLugar.toLowerCase().includes(termino)) ||
            (u.descripcion && u.descripcion.toLowerCase().includes(termino))
        );

  const materialesFiltrados = soloMateriales
    ? materiales
    : hayFiltroDeCategoria
      ? []
      : materiales.filter(
          (m) =>
            (m.nombre && m.nombre.toLowerCase().includes(termino)) ||
            (m.tipo && m.tipo.toLowerCase().includes(termino)) ||
            (m.descripcion && m.descripcion.toLowerCase().includes(termino)) ||
            (m.propiedades && m.propiedades.toLowerCase().includes(termino))
        );

  const organizacionesFiltradas = soloOrganizaciones
    ? organizaciones
    : hayFiltroDeCategoria
      ? []
      : organizaciones.filter(
          (o) =>
            (o.nombre && o.nombre.toLowerCase().includes(termino)) ||
            (o.ideologia && o.ideologia.toLowerCase().includes(termino)) ||
            (o.fundadorNombre && o.fundadorNombre.toLowerCase().includes(termino))
        );

  const totalResultados =
    personajesFiltrados.length +
    artefactosFiltrados.length +
    ubicacionesFiltradas.length +
    materialesFiltrados.length +
    organizacionesFiltradas.length;

  return (
    <div className="home-container">
      <div className="hero-background">
        <div className="blob oro"></div>
        <div className="blob purpura"></div>
        <div className="blob azul"></div>
      </div>

      <div className="search-wrapper">
        <h1 className="home-title">Wiki Steampunk</h1>
        <p className="home-subtitle">Explora el multiverso: personajes, artefactos, facciones y ciudades.</p>

        <input
          type="text"
          className="home-search-input"
          placeholder="Ej. Ansus, ingeniero, artefactos, ubicaciones, Latón..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
          autoFocus
        />

        {/* Botón para enviar OC y atajos rápidos de exploración */}
        <div
          style={{
            marginTop: "22px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "14px"
          }}
        >
          <Link
            to="/crear-personaje"
            style={{
              padding: "12px 24px",
              background: "linear-gradient(135deg, #d4af37, #b8860b)",
              color: "#111",
              fontWeight: "bold",
              borderRadius: "25px",
              textDecoration: "none",
              boxShadow: "0 4px 15px rgba(212, 175, 55, 0.3)"
            }}
          >
            ✒️ Registrar un Nuevo Personaje (OC)
          </Link>

          {termino.length === 0 && (
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
              {[
                { label: "Personajes", query: "personajes" },
                { label: "Artefactos", query: "artefactos" },
                { label: "Ubicaciones", query: "ubicaciones" },
                { label: "Materiales", query: "materiales" },
                { label: "Facciones", query: "facciones" }
              ].map((cat) => (
                <button
                  key={cat.query}
                  type="button"
                  onClick={() => setBusqueda(cat.query)}
                  style={{
                    background: "rgba(255, 255, 255, 0.07)",
                    border: "1px solid rgba(212, 175, 55, 0.35)",
                    color: "#e0e0e0",
                    padding: "5px 12px",
                    borderRadius: "15px",
                    fontSize: "0.85rem",
                    cursor: "pointer"
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {termino.length > 0 && (
          <div className="product-grid search-results">
            {totalResultados > 0 ? (
              <>
                {personajesFiltrados.map((personaje) => (
                  <WikiCard
                    key={`p-${personaje.idPersonaje}`}
                    id={personaje.idPersonaje}
                    tipo="personaje"
                    titulo={personaje.nombreCompleto || personaje.alias}
                    subtitulo={personaje.ocupacion || "Personaje"}
                    descripcion={personaje.biografia}
                  />
                ))}

                {artefactosFiltrados.map((artefacto) => (
                  <WikiCard
                    key={`a-${artefacto.idArtefacto}`}
                    id={artefacto.slug}
                    tipo="artefacto"
                    titulo={artefacto.nombre}
                    subtitulo={artefacto.tipo || "Artefacto"}
                    descripcion={artefacto.descripcion}
                  />
                ))}

                {ubicacionesFiltradas.map((ubicacion) => (
                  <WikiCard
                    key={`u-${ubicacion.idUbicacion}`}
                    id={ubicacion.slug}
                    tipo="ubicacion"
                    titulo={ubicacion.nombreLugar}
                    subtitulo={ubicacion.tipoLugar || "Ubicación"}
                    descripcion={ubicacion.descripcion}
                  />
                ))}

                {materialesFiltrados.map((material) => (
                  <WikiCard
                    key={`m-${material.idMaterial}`}
                    id={material.slug}
                    tipo="material"
                    titulo={material.nombre}
                    subtitulo={material.tipo || "Material"}
                    descripcion={material.descripcion || material.propiedades}
                  />
                ))}

                {organizacionesFiltradas.map((org) => (
                  <WikiCard
                    key={`o-${org.idOrganizacion}`}
                    id={org.slug}
                    tipo="faccion"
                    titulo={org.nombre}
                    subtitulo="Facción / Organización"
                    descripcion={org.ideologia || org.historiaFundacion}
                  />
                ))}
              </>
            ) : (
              <p className="sin-resultados">No se encontraron registros en los archivos...</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<HomeSearch />} />
        <Route path="/personaje/:id" element={<PersonajeDetalle />} />
        <Route path="/artefacto/:id" element={<ArtefactoDetalle />} />
        <Route path="/ubicacion/:id" element={<UbicacionDetalle />} />
        <Route path="/material/:id" element={<MaterialDetalle />} />
        <Route path="/faccion/:id" element={<OrganizacionDetalle />} />
        <Route path="/organizacion/:id" element={<OrganizacionDetalle />} />
        <Route path="/crear-personaje" element={<CrearPersonaje />} />
        <Route path="/admin" element={<AdminModeracion />} />
      </Routes>
    </div>
  );
}

export default App;