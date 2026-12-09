import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function OrganizacionDetalle() {
  const { id } = useParams();
  const [org, setOrg] = useState(null);

  useEffect(() => {
    setOrg(null);
    fetch(`http://localhost:8080/api/organizaciones/${id}`)
      .then((res) => res.json())
      .then((datos) => setOrg(datos))
      .catch((err) => console.error("Error al cargar organización:", err));
  }, [id]);

  if (!org) return <h2 style={{ textAlign: "center", marginTop: "50px" }}>Descifrando archivos de la facción...</h2>;

  return (
    <div className="detalle-container">
      <Link to="/" className="btn-regresar">⬅ Volver al Buscador</Link>

      <div className="wiki-layout">
        <nav className="wiki-indice">
          <h3>Contenido</h3>
          <ul>
            <li><a href="#ideologia">Ideología</a></li>
            <li><a href="#fundacion">Historia de Fundación</a></li>
          </ul>
        </nav>

        <div className="wiki-contenido">
          <h1>{org.nombre}</h1>

          <h2 id="ideologia">Ideología</h2>
          <p className="texto-resumen"><em>{org.ideologia || "Sin ideología declarada"}</em></p>

          <div className="texto-largo">
            <h2 id="fundacion">Historia de Fundación</h2>
            <p>{org.historiaFundacion || "Los registros sobre su origen permanecen clasificados."}</p>
          </div>
        </div>

        <aside className="wiki-ficha">
          <div className="ficha-imagen">
            <img
              src={`/facciones/${org.slug}.png`}
              alt={`Emblema de ${org.nombre}`}
              onError={(e) => { e.target.src = "https://via.placeholder.com/300x300?text=Emblema+Facción"; }}
            />
          </div>

          <div className="ficha-datos">
            <h3>Registro de Facción</h3>
            <p>
              <strong>Fundador:</strong>{" "}
              {org.fundador ? (
                <Link to={`/personaje/${org.fundador.idPersonaje}`} className="link-lore">
                  {org.fundador.alias || org.fundador.nombreCompleto}
                </Link>
              ) : (
                org.fundadorNombre || "Desconocido"
              )}
            </p>

            {org.miembros && org.miembros.length > 0 && (
              <div style={{ marginTop: "15px", borderTop: "1px solid #555", paddingTop: "10px" }}>
                <h4 style={{ color: "#d4af37", marginBottom: "8px" }}>Integrantes Conocidos</h4>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {org.miembros.map((m) => (
                    <li key={m.idPersonaje} style={{ marginBottom: "6px" }}>
                      <Link to={`/personaje/${m.idPersonaje}`} className="link-lore">
                        {m.alias || m.nombreCompleto}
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

export default OrganizacionDetalle;