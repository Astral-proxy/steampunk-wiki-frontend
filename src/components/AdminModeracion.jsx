import { useState } from "react";
import { Link } from "react-router-dom";

function AdminModeracion() {
  const [clave, setClave] = useState("");
  const [autenticado, setAutenticado] = useState(false);
  const [pestana, setPestana] = useState("pendientes"); // "pendientes" | "publicados"

  const [pendientes, setPendientes] = useState([]);
  const [publicados, setPublicados] = useState([]);
  const [ubicaciones, setUbicaciones] = useState([]);

  // Estado del personaje actualmente abierto en el editor
  const [editando, setEditando] = useState(null);
  const [seccionesEdit, setSeccionesEdit] = useState([]);
  const [relacionesEdit, setRelacionesEdit] = useState([]);
  const [subiendoImg, setSubiendoImg] = useState(false);

const iniciarSesion = async (e) => {
    if (e) e.preventDefault();
    const headers = { "X-Admin-Key": clave };

    try {
      const resPend = await fetch("http://localhost:8080/api/admin/pendientes", { headers });

      if (resPend.status === 401) {
        alert("Clave de administrador incorrecta (usa: STEAMPUNK-ADMIN-2026).");
        return;
      }
      if (!resPend.ok) {
        alert(`Error del servidor (${resPend.status}). Revisa la consola de Spring Boot.`);
        return;
      }

      const resPub = await fetch("http://localhost:8080/api/admin/personajes", { headers });
      const resUbi = await fetch("http://localhost:8080/api/ubicaciones");

      setPendientes(await resPend.json());
      if (resPub.ok) setPublicados(await resPub.json());
      if (resUbi.ok) setUbicaciones(await resUbi.json());
      setAutenticado(true);
    } catch (error) {
      alert("No se pudo conectar con Spring Boot (puerto 8080). Verifica que el backend esté corriendo.");
    }
  };

  const aprobar = async (personaje) => {
    const res = await fetch(`http://localhost:8080/api/admin/personajes/${personaje.idPersonaje}/aprobar`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Admin-Key": clave },
      body: JSON.stringify({
        biografia: personaje.biografia,
        loreDetallado: personaje.loreDetallado
      })
    });
    if (res.ok) {
      const aprobado = await res.json();
      setPendientes(pendientes.filter((p) => p.idPersonaje !== personaje.idPersonaje));
      setPublicados([...publicados, aprobado]);
    }
  };

  const eliminar = async (id, esPendiente) => {
    if (!window.confirm("¿Seguro que deseas eliminar este personaje permanentemente?")) return;
    const res = await fetch(`http://localhost:8080/api/admin/personajes/${id}/rechazar`, {
      method: "DELETE",
      headers: { "X-Admin-Key": clave }
    });
    if (res.ok) {
      if (esPendiente) {
        setPendientes(pendientes.filter((p) => p.idPersonaje !== id));
      } else {
        setPublicados(publicados.filter((p) => p.idPersonaje !== id));
        if (editando?.idPersonaje === id) setEditando(null);
      }
    }
  };

  // Cargar un personaje publicado en el formulario de edición
  const abrirEditor = (p) => {
    setEditando({
      idPersonaje: p.idPersonaje,
      nombreCompleto: p.nombreCompleto || "",
      alias: p.alias || "",
      ocupacion: p.ocupacion || "",
      especie: p.especie?.nombre || "Humano",
      edad: p.edad || "",
      estaturaCm: p.estaturaCm || "",
      estadoCivil: p.estadoCivil || "",
      idUbicacion: p.ubicacionActual?.idUbicacion || "",
      biografia: p.biografia || "",
      imagenUrl: p.imagenUrl || ""
    });

    // Descomponer loreDetallado ("## Título\nTexto") en bloques editables
    if (p.loreDetallado) {
      const bloques = p.loreDetallado
        .split(/^##\s+/m)
        .filter(Boolean)
        .map((b) => {
          const [titulo, ...resto] = b.split("\n");
          return { titulo: titulo.trim(), texto: resto.join("\n").trim() };
        });
      setSeccionesEdit(bloques.length > 0 ? bloques : [{ titulo: "1. Historia", texto: "" }]);
    } else {
      setSeccionesEdit([{ titulo: "1. Historia", texto: "" }]);
    }

    // Descomponer relaciones en lista editable
    const rels = p.relaciones
      ? Object.entries(p.relaciones).map(([personaje, vinculo]) => ({ personaje, vinculo }))
      : [];
    setRelacionesEdit(rels.length > 0 ? rels : [{ personaje: "", vinculo: "" }]);
  };

  const subirNuevaFoto = async (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    setSubiendoImg(true);
    const data = new FormData();
    data.append("archivo", archivo);
    try {
      const res = await fetch("http://localhost:8080/api/uploads", { method: "POST", body: data });
      const json = await res.json();
      setEditando({ ...editando, imagenUrl: json.url });
    } catch {
      alert("Error al subir la imagen.");
    } finally {
      setSubiendoImg(false);
    }
  };

  const guardarEdicion = async (e) => {
    e.preventDefault();

    const loreFormateado = seccionesEdit
      .filter((s) => s.titulo.trim() && s.texto.trim())
      .map((s) => `## ${s.titulo.trim()}\n${s.texto.trim()}`)
      .join("\n\n");

    const mapaRelaciones = {};
    relacionesEdit.forEach((r) => {
      if (r.personaje.trim() && r.vinculo.trim()) {
        mapaRelaciones[r.personaje.trim()] = r.vinculo.trim();
      }
    });

    const res = await fetch(`http://localhost:8080/api/admin/personajes/${editando.idPersonaje}/editar`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "X-Admin-Key": clave },
      body: JSON.stringify({
        ...editando,
        loreDetallado: loreFormateado,
        relaciones: mapaRelaciones
      })
    });

    if (res.ok) {
      const actualizado = await res.json();
      setPublicados(publicados.map((p) => (p.idPersonaje === actualizado.idPersonaje ? actualizado : p)));
      setEditando(null);
      alert("Personaje actualizado correctamente.");
    }
  };

  return (
    <div className="detalle-container" style={{ maxWidth: "950px", margin: "0 auto" }}>
      <Link to="/" className="btn-regresar">⬅ Volver a la Wiki</Link>
      <h1 style={{ color: "#d4af37", marginTop: "15px" }}>Panel de Administración y Archivo</h1>

      {!autenticado ? (
        <form onSubmit={iniciarSesion} style={{ display: "flex", gap: "10px", maxWidth: "420px", marginTop: "20px" }}>
          <input type="password" placeholder="Clave de Administrador" value={clave}
            onChange={(e) => setClave(e.target.value)} className="home-search-input" />
          <button type="submit" style={{ padding: "0 20px", background: "#d4af37", border: "none", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
            Entrar
          </button>
        </form>
      ) : (
        <>
          {/* Selector de Pestañas */}
          <div style={{ display: "flex", gap: "12px", marginTop: "20px", borderBottom: "1px solid #444", paddingBottom: "12px" }}>
            <button
              type="button"
              onClick={() => { setPestana("pendientes"); setEditando(null); }}
              style={{
                padding: "10px 18px",
                background: pestana === "pendientes" ? "#d4af37" : "rgba(255,255,255,0.08)",
                color: pestana === "pendientes" ? "#111" : "#fff",
                fontWeight: "bold",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              📥 Solicitudes Pendientes ({pendientes.length})
            </button>

            <button
              type="button"
              onClick={() => setPestana("publicados")}
              style={{
                padding: "10px 18px",
                background: pestana === "publicados" ? "#d4af37" : "rgba(255,255,255,0.08)",
                color: pestana === "publicados" ? "#111" : "#fff",
                fontWeight: "bold",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              ✏️ Editar Personajes Publicados ({publicados.length})
            </button>
          </div>

          {/* PESTAÑA 1: SOLICITUDES PENDIENTES */}
          {pestana === "pendientes" && (
            pendientes.length === 0 ? (
              <p style={{ marginTop: "30px", color: "#a9a9a9" }}>No hay solicitudes pendientes de aprobación.</p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginTop: "25px" }}>
                {pendientes.map((p, idx) => (
                  <div key={p.idPersonaje} style={{ background: "rgba(255,255,255,0.05)", padding: "20px", borderRadius: "10px", border: "1px solid #555" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h2 style={{ margin: 0, color: "#d4af37" }}>{p.nombreCompleto} ({p.alias})</h2>
                      <span>{p.ocupacion} | {p.especie?.nombre}</span>
                    </div>

                    {p.imagenUrl && (
                      <img src={p.imagenUrl} alt={p.alias} style={{ maxHeight: "160px", borderRadius: "6px", marginTop: "10px" }} />
                    )}

                    <label style={{ display: "block", marginTop: "12px", color: "#ccc" }}>Resumen editable:</label>
                    <textarea rows={2} value={p.biografia || ""} style={{ width: "100%", marginTop: "5px" }}
                      onChange={(e) => {
                        const copia = [...pendientes];
                        copia[idx].biografia = e.target.value;
                        setPendientes(copia);
                      }} />

                    <label style={{ display: "block", marginTop: "12px", color: "#ccc" }}>Lore detallado (conserva ## para títulos):</label>
                    <textarea rows={5} value={p.loreDetallado || ""} style={{ width: "100%", marginTop: "5px" }}
                      onChange={(e) => {
                        const copia = [...pendientes];
                        copia[idx].loreDetallado = e.target.value;
                        setPendientes(copia);
                      }} />

                    <div style={{ display: "flex", gap: "12px", marginTop: "15px" }}>
                      <button onClick={() => aprobar(p)} style={{ padding: "10px 18px", background: "#2e7d32", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold" }}>
                        ✅ Aprobar y Publicar
                      </button>
                      <button onClick={() => eliminar(p.idPersonaje, true)} style={{ padding: "10px 18px", background: "#c62828", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>
                        🗑 Rechazar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {/* PESTAÑA 2: CATÁLOGO PUBLICADO Y EDITOR */}
          {pestana === "publicados" && !editando && (
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "20px" }}>
              {publicados.map((p) => (
                <div key={p.idPersonaje} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  background: "rgba(255,255,255,0.04)", padding: "14px 18px", borderRadius: "8px", border: "1px solid #444"
                }}>
                  <div>
                    <strong style={{ color: "#d4af37", fontSize: "1.05rem" }}>
                      #{p.idPersonaje} — {p.nombreCompleto}
                    </strong>{" "}
                    <span style={{ color: "#aaa" }}>({p.alias || "Sin alias"}) · {p.ocupacion || "Sin ocupación"}</span>
                  </div>

                  <div style={{ display: "flex", gap: "10px" }}>
                    <button onClick={() => abrirEditor(p)} style={{
                      padding: "7px 14px", background: "#d4af37", color: "#111", fontWeight: "bold",
                      border: "none", borderRadius: "6px", cursor: "pointer"
                    }}>
                      ✏️ Editar
                    </button>
                    <button onClick={() => eliminar(p.idPersonaje, false)} style={{
                      padding: "7px 12px", background: "#8b0000", color: "#fff",
                      border: "none", borderRadius: "6px", cursor: "pointer"
                    }}>
                      🗑
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* FORMULARIO DE EDICIÓN DE PERSONAJE EXISTENTE */}
          {pestana === "publicados" && editando && (
            <form onSubmit={guardarEdicion} style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ color: "#d4af37", margin: 0 }}>Editando ID #{editando.idPersonaje}</h2>
                <button type="button" onClick={() => setEditando(null)} className="btn-regresar">
                  Cancelar Edición
                </button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <input required placeholder="Nombre Completo" value={editando.nombreCompleto}
                  onChange={(e) => setEditando({ ...editando, nombreCompleto: e.target.value })} className="home-search-input" />
                <input placeholder="Alias" value={editando.alias}
                  onChange={(e) => setEditando({ ...editando, alias: e.target.value })} className="home-search-input" />
                <input placeholder="Ocupación" value={editando.ocupacion}
                  onChange={(e) => setEditando({ ...editando, ocupacion: e.target.value })} className="home-search-input" />
                <input placeholder="Especie" value={editando.especie}
                  onChange={(e) => setEditando({ ...editando, especie: e.target.value })} className="home-search-input" />
                <input type="number" placeholder="Edad" value={editando.edad}
                  onChange={(e) => setEditando({ ...editando, edad: e.target.value })} className="home-search-input" />
                <input type="number" placeholder="Estatura (cm)" value={editando.estaturaCm}
                  onChange={(e) => setEditando({ ...editando, estaturaCm: e.target.value })} className="home-search-input" />
                <input placeholder="Estado Civil" value={editando.estadoCivil}
                  onChange={(e) => setEditando({ ...editando, estadoCivil: e.target.value })} className="home-search-input" />
                <select value={editando.idUbicacion}
                  onChange={(e) => setEditando({ ...editando, idUbicacion: e.target.value })} className="home-search-input">
                  <option value="">-- Sin Ubicación Asignada --</option>
                  {ubicaciones.map((u) => (
                    <option key={u.idUbicacion} value={u.idUbicacion}>{u.nombreLugar}</option>
                  ))}
                </select>
              </div>

              <div style={{ background: "rgba(255,255,255,0.04)", padding: "12px", borderRadius: "8px" }}>
                <label style={{ display: "block", color: "#d4af37", marginBottom: "6px" }}>Cambiar Retrato (Opcional)</label>
                <input type="file" accept="image/*" onChange={subirNuevaFoto} />
                {subiendoImg && <span> Subiendo...</span>}
                {editando.imagenUrl && <p style={{ fontSize: "0.85rem", color: "#7CFC00", margin: "6px 0 0" }}>URL actual: {editando.imagenUrl}</p>}
              </div>

              <label style={{ color: "#d4af37" }}>Resumen / Biografía Corta</label>
              <textarea rows={3} value={editando.biografia}
                onChange={(e) => setEditando({ ...editando, biografia: e.target.value })}
                className="home-search-input" style={{ borderRadius: "8px" }} />

              <h3 style={{ color: "#d4af37", marginBottom: 0 }}>Relaciones</h3>
              {relacionesEdit.map((rel, idx) => (
                <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr auto", gap: "8px" }}>
                  <input placeholder="Personaje" value={rel.personaje}
                    onChange={(e) => {
                      const copia = [...relacionesEdit];
                      copia[idx].personaje = e.target.value;
                      setRelacionesEdit(copia);
                    }} className="home-search-input" />
                  <input placeholder="Vínculo" value={rel.vinculo}
                    onChange={(e) => {
                      const copia = [...relacionesEdit];
                      copia[idx].vinculo = e.target.value;
                      setRelacionesEdit(copia);
                    }} className="home-search-input" />
                  <button type="button" onClick={() => setRelacionesEdit(relacionesEdit.filter((_, i) => i !== idx))}
                    style={{ background: "#8b0000", color: "#fff", border: "none", borderRadius: "6px", padding: "0 12px", cursor: "pointer" }}>
                    ✕
                  </button>
                </div>
              ))}
              <button type="button" onClick={() => setRelacionesEdit([...relacionesEdit, { personaje: "", vinculo: "" }])}
                className="btn-regresar" style={{ width: "fit-content" }}>
                + Agregar Relación
              </button>

              <h3 style={{ color: "#d4af37", marginBottom: 0 }}>Secciones del Lore</h3>
              {seccionesEdit.map((sec, idx) => (
                <div key={idx} style={{ background: "rgba(255,255,255,0.04)", padding: "12px", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input placeholder="Título de sección" value={sec.titulo} style={{ flex: 1 }}
                      onChange={(e) => {
                        const copia = [...seccionesEdit];
                        copia[idx].titulo = e.target.value;
                        setSeccionesEdit(copia);
                      }} className="home-search-input" />
                    <button type="button" onClick={() => setSeccionesEdit(seccionesEdit.filter((_, i) => i !== idx))}
                      style={{ background: "#8b0000", color: "#fff", border: "none", borderRadius: "6px", padding: "0 12px", cursor: "pointer" }}>
                      ✕
                    </button>
                  </div>
                  <textarea rows={4} placeholder="Contenido de la sección..." value={sec.texto}
                    onChange={(e) => {
                      const copia = [...seccionesEdit];
                      copia[idx].texto = e.target.value;
                      setSeccionesEdit(copia);
                    }} className="home-search-input" style={{ borderRadius: "8px" }} />
                </div>
              ))}
              <button type="button" onClick={() => setSeccionesEdit([...seccionesEdit, { titulo: "", texto: "" }])}
                className="btn-regresar" style={{ width: "fit-content" }}>
                + Agregar Sección de Lore
              </button>

              <button type="submit" style={{
                padding: "14px", background: "#2e7d32", color: "#fff", fontWeight: "bold",
                border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "1rem"
              }}>
                💾 Guardar Cambios en la Base de Datos
              </button>
            </form>
          )}
        </>
      )}
    </div>
  );
}

export default AdminModeracion;