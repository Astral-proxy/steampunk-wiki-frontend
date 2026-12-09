import { Link } from 'react-router-dom';

function WikiCard(props) {
  // Ahora la tarjeta recibe un "tipo" para saber a qué URL enviarte (/personaje/1 o /artefacto/2)
  const rutaDestino = `/${props.tipo}/${props.id}`;

  return (
    <Link to={rutaDestino} style={{ textDecoration: 'none', color: 'inherit' }}>
      <article className="product-card">
        <h3>{props.titulo}</h3>
        <p className="price" style={{ textTransform: "capitalize" }}>
          {/* Mostramos el tipo (Personaje, Artefacto) junto al subtítulo */}
          [{props.tipo}] {props.subtitulo}
        </p>
        <p>{props.descripcion}</p>
      </article>
    </Link>
  );
}

export default WikiCard;