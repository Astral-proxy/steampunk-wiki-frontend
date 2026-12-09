import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function CrearPersonaje() {
  const [ubicaciones, setUbicaciones] = useState([]);
  const [enviado, setEnviado] = useState(false);
  const [subiendoImg, setSubiendoImg] = useState(false);

  const [form, setForm] = useState({
    nombreCompleto: "",
    alias: "",
    ocupacion: "",
    especie: "Humano",
    edad: "",
    estaturaCm: "",
    estadoCivil: "Soltero",
    fechaNacimiento: "",
    idUbicacion: "",
    biografia: "",
    imagenUrl: ""
  });

  const [seccionesLore, setSeccionesLore] = useState([
    { titulo: "1. Historia y Trasfondo", texto: "" }
  ]);
  const [relaciones, setRelaciones] = useState([{ personaje: "", vinculo: "" }]);

  useEffect(() => {
    fetch("http://localhost:8080/api/ubicaciones")
      .then((res) => res.json())
      .then(setUbicaciones)
      .catch(() => {});
  }, []);

  const manejarSubidaImagen = async (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;
    setSubiendoImg(true);
    const data = new FormData();
    data.append("archivo", archivo);
    try {
      const res = await fetch("http://localhost:8080/api/uploads", { method: "POST", body: data });
      const json = await res.json();
      setForm({ ...form, imagenUrl: json.url });
    } catch {
      alert("No se pudo subir la imagen.");
    } finally {
      setSubiendoImg(false);
    }
  };

  const enviarFormulario = async (e) => {
    e.preventDefault();

    const loreFormateado = seccionesLore
      .filter((s) => s.titulo.trim() && s.texto.trim())
      .map((s) => `## ${s.titulo.trim()}\n${s.texto.trim()}`)
      .join("\n\n");

    const mapaRelaciones = {};
    relaciones.forEach((r) => {
      if (r.personaje.trim() && r.vinculo.trim()) {
        mapaRelaciones[r.personaje.trim()] = r.vinculo.trim();
      }
    });

    const res = await fetch("http://localhost:8080/api/personajes/solicitar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        loreDetallado: loreFormateado,
        relaciones: mapaRelaciones
      })
    });

    if (res.ok) setEnviado(true);
  };

  if (enviado) {
    return (
      <div className="detalle-container" style={{ textAlign: "center", marginTop: "60px" }}>
        <h1 style={{ color: "#d4af37" }}>Expediente Enviado a Revisión</h1>
        <p style={{ maxWidth: "600px", margin: "20px auto", lineHeight: "1.6" }}>
          Tu personaje ha quedado registrado en la cola de aprobación. Una vez que los archivistas de la Wiki
          revisen el formato y el canon, aparecerá publicado en el buscador principal.
        </p>
        <Link to="/" className="btn-regresar">⬅ Volver a la Wiki</Link>
      </div>
    );
  }

  return (
    <div className="detalle-container" style={{ maxWidth: "820px", margin: "0 auto" }}>
      <Link to="/" className="btn-regresar">⬅ Cancelar y Volver</Link>
      <h1 style={{ color: "#d4af37", marginTop: "15px" }}>Registrar Nuevo Personaje (OC)</h1>
      <p style={{ color: "#ccc", marginBottom: "25px" }}>
        Completa la ficha técnica y estructura la historia. Si mencionas personajes, artefactos o ciudades que ya
        existen en la Wiki, se enlazarán automáticamente al aprobarse.
      </p>

      <form onSubmit={enviarFormulario} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
          <input required placeholder="Nombre Completo *" value={form.nombreCompleto}
            onChange={(e) => setForm({ ...form, nombreCompleto: e.target.value })} className="home-search-input" />
          <input required placeholder="Alias o Apodo *" value={form.alias}
            onChange={(e) => setForm({ ...form, alias: e.target.value })} className="home-search-input" />
          <input placeholder="Ocupación" value={form.ocupacion}
            onChange={(e) => setForm({ ...form, ocupacion: e.target.value })} className="home-search-input" />
          <input placeholder="Especie (Ej. Humano, Autómata)" value={form.especie}
            onChange={(e) => setForm({ ...form, especie: e.target.value })} className="home-search-input" />
          <input type="number" placeholder="Edad" value={form.edad}
            onChange={(e) => setForm({ ...form, edad: e.target.value })} className="home-search-input" />
          <input type="number" placeholder="Estatura (cm)" value={form.estaturaCm}
            onChange={(e) => setForm({ ...form, estaturaCm: e.target.value })} className="home-search-input" />
          <input placeholder="Estado Civil" value={form.estadoCivil}
            onChange={(e) => setForm({ ...form, estadoCivil: e.target.value })} className="home-search-input" />
          <select value={form.idUbicacion} onChange={(e) => setForm({ ...form, idUbicacion: e.target.value })}
            className="home-search-input">
            <option value="">-- Ubicación Base (Opcional) --</option>
            {ubicaciones.map((u) => (
              <option key={u.idUbicacion} value={u.idUbicacion}>{u.nombreLugar} ({u.tipoLugar})</option>
            ))}
          </select>
        </div>

        <div style={{ background: "rgba(255,255,255,0.04)", padding: "15px", borderRadius: "8px" }}>
          <label style={{ display: "block", color: "#d4af37", marginBottom: "8px" }}>Retrato del Personaje</label>
          <input type="file" accept="image/*" onChange={manejarSubidaImagen} />
          {subiendoImg && <span style={{ marginLeft: "10px" }}>Subiendo archivo...</span>}
          {form.imagenUrl && <p style={{ color: "#7CFC00", fontSize: "0.9rem" }}>Imagen lista: {form.imagenUrl}</p>}
        </div>

        <textarea required rows={3} placeholder="Resumen corto (aparecerá en la tarjeta de búsqueda) *"
          value={form.biografia} onChange={(e) => setForm({ ...form, biografia: e.target.value })}
          className="home-search-input" style={{ borderRadius: "10px" }} />

        <h3 style={{ color: "#d4af37", marginBottom: 0 }}>Relaciones Conocidas</h3>
        {relaciones.map((rel, idx) => (
          <div key={idx} style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
            <input placeholder="Nombre o Alias (Ej. Ansus)" value={rel.personaje}
              onChange={(e) => {
                const copia = [...relaciones];
                copia[idx].personaje = e.target.value;
                setRelaciones(copia);
              }} className="home-search-input" />
            <input placeholder="Vínculo (Ej. Rival, Mentor, Amigo)" value={rel.vinculo}
              onChange={(e) => {
                const copia = [...relaciones];
                copia[idx].vinculo = e.target.value;
                setRelaciones(copia);
              }} className="home-search-input" />
          </div>
        ))}
        <button type="button" onClick={() => setRelaciones([...relaciones, { personaje: "", vinculo: "" }])}
          className="btn-regresar" style={{ width: "fit-content" }}>
          + Agregar otra relación
        </button>

        <h3 style={{ color: "#d4af37", marginBottom: 0 }}>Historia y Capítulos del Lore</h3>
        {seccionesLore.map((sec, idx) => (
          <div key={idx} style={{ background: "rgba(255,255,255,0.04)", padding: "15px", borderRadius: "8px", display: "flex", flexDirection: "column", gap: "10px" }}>
            <input placeholder="Título de la sección (Ej. 1. Infancia, 2. Habilidades)" value={sec.titulo}
              onChange={(e) => {
                const copia = [...seccionesLore];
                copia[idx].titulo = e.target.value;
                setSeccionesLore(copia);
              }} className="home-search-input" />
            <textarea rows={5} placeholder="Escribe aquí los párrafos de esta sección..." value={sec.texto}
              onChange={(e) => {
                const copia = [...seccionesLore];
                copia[idx].texto = e.target.value;
                setSeccionesLore(copia);
              }} className="home-search-input" style={{ borderRadius: "10px" }} />
          </div>
        ))}
        <button type="button" onClick={() => setSeccionesLore([...seccionesLore, { titulo: "", texto: "" }])}
          className="btn-regresar" style={{ width: "fit-content" }}>
          + Agregar otra sección de historia
        </button>

        <button type="submit" style={{
          padding: "14px", background: "#d4af37", color: "#111", fontWeight: "bold",
          border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "1rem", marginTop: "10px"
        }}>
          Enviar Solicitud a Revisión
        </button>
      </form>
    </div>
  );
}

export default CrearPersonaje;