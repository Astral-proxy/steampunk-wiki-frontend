import { Link } from "react-router-dom";

function Header() {
  return (
    <header style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "14px 28px",
      background: "rgba(15, 15, 20, 0.85)",
      borderBottom: "1px solid rgba(212, 175, 55, 0.25)",
      position: "sticky",
      top: 0,
      zIndex: 100
    }}>
      <Link to="/" style={{
        color: "#d4af37",
        textDecoration: "none",
        fontWeight: "bold",
        fontSize: "1.2rem",
        letterSpacing: "1px"
      }}>
        ⚙️ Wiki Steampunk
      </Link>

      <nav style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <Link
          to="/crear-personaje"
          style={{
            padding: "7px 14px",
            border: "1px solid #d4af37",
            borderRadius: "6px",
            color: "#d4af37",
            textDecoration: "none",
            fontSize: "0.9rem",
            fontWeight: "600"
          }}
        >
          + Crear OC
        </Link>

        {/* Acceso discreto para administradores */}
        <Link
          to="/admin"
          title="Panel de Moderación"
          style={{
            color: "#888",
            textDecoration: "none",
            fontSize: "1.1rem"
          }}
        >
          🛡️
        </Link>
      </nav>
    </header>
  );
}

export default Header;