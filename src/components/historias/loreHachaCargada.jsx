import { Link } from "react-router-dom";

// Nota: Verifica en la URL de Florina si su ID en PostgreSQL es el 2 (/personaje/2).
export const loreHachaCargada = [
  {
    id: "creacion",
    titulo: "1. Origen y Creación en la Facultad",
    contenido: (
      <>
        <p>
          El <strong>Hacha Cargada</strong> es un prototipo de ingeniería pesada diseñado y forjado por{" "}
          <Link to="/personaje/1" className="link-lore">Ansus</Link> durante sus estudios en la Facultad de 
          Ingeniería (ITO). Concebida originalmente como su proyecto estrella para la Convención de Innovación 
          Universitaria, el arma nació de su obsesión por combinar la precisión de los mecanismos de relojería 
          con la potencia bruta de la hidráulica de vapor a alta presión.
        </p>
        <p>
          Durante meses de trabajo nocturno en los talleres, Ansus calibró los engranajes de acoplamiento y 
          las válvulas de escape térmico, contando con el apoyo analítico de{" "}
          <Link to="/personaje/2" className="link-lore">Florina</Link> en los cálculos de resistencia estructural 
          mientras ella desarrollaba a <Link to="/artefacto/pirs" className="link-lore">Pirs</Link>. En la 
          exposición universitaria, ambos presentaron sus inventos en conjunto, obteniendo el reconocimiento 
          a la mejor demostración en pareja.
        </p>
      </>
    )
  },
  {
    id: "funcionamiento",
    titulo: "2. Ingeniería y Funcionamiento Dual",
    contenido: (
      <>
        <p>
          La característica distintiva del Hacha Cargada es su <strong>arquitectura transformable de dos fases</strong>, 
          construida sobre un chasis reforzado de acero templado, latón y bobinas galvánicas:
        </p>
        <ul>
          <li>
            <strong>Modo Espada y Escudo (Fase de Acumulación):</strong> En su configuración compacta, el usuario 
            empuña una hoja ligera de corte rápido en una mano y un escudo mecánico en la otra. El interior del 
            escudo aloja un volante de inercia conectado a cinco <em>Cilindros de Presión</em>. Cada impacto, 
            bloqueo o movimiento brusco transfiere energía cinética al volante, comprimiendo vapor y almacenando 
            carga eléctrica en los viales.
          </li>
          <li>
            <strong>Modo Hacha Pesada (Fase de Descarga):</strong> Al accionar el cerrojo central de la empuñadura, 
            la espada se desliza dentro del riel principal del escudo. Los engranajes internos despliegan las placas 
            laterales y bloquean ambas piezas en una sola estructura de dos manos de gran alcance.
          </li>
          <li>
            <strong>Descarga Cinética Amplificada:</strong> Una vez ensamblada el hacha, las válvulas de los cinco 
            cilindros se abren hacia la cabeza del filo. Al golpear, el arma libera toda la presión acumulada en 
            una onda de choque térmico-cinética capaz de fracturar blindajes metálicos o generar un impulso 
            direccional de alta potencia.
          </li>
        </ul>
      </>
    )
  },
  {
    id: "historial",
    titulo: "3. Hitos Operativos y la Gran Caída",
    contenido: (
      <>
        <p>
          Aunque fue diseñada como una demostración tecnológica, el Hacha Cargada se convirtió en la herramienta 
          decisiva de supervivencia para Ansus en los momentos más críticos de su historia:
        </p>
        <p>
          <strong>El Rescate en el Tren de Puebla:</strong> Tras la explosión que provocó el descarrilamiento del 
          ferrocarril, Ansus utilizó el modo hacha para hacer palanca y cortar las vigas de acero retorcido que 
          mantenían atrapada a Florina. En el último segundo antes de que el vagón se precipitara al abismo, 
          activó una descarga cinética controlada para impulsarla hacia los equipos de rescate, salvándole la vida.
        </p>
        <p>
          <strong>La Defensa del Pueblo:</strong> Recuperada tras su caída y puesta a punto en la herrería local, 
          el arma volvió a entrar en acción cuando el escuadrón del{" "}
          <Link to="/faccion/colmillo-rojo" className="link-lore">Colmillo Rojo</Link> atacó la aldea rural en 
          busca de la <Link to="/artefacto/tarjeta-blanca" className="link-lore">Tarjeta Blanca</Link>. Gracias a 
          su potencia de corte y propulsión, Ansus logró abrirse paso en el tren secuestrado para rescatar a{" "}
          <Link to="/personaje/elara" className="link-lore">Elara</Link> y a la pequeña{" "}
          <Link to="/personaje/matilda" className="link-lore">Matilda</Link> antes del colapso final.
        </p>
      </>
    )
  }
];