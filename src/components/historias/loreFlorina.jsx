import { Link } from "react-router-dom";

// Nota: Asegúrate de verificar si el ID de Ansus en tu base de datos es el 1 o el 2. 
// En este código se usó "/personaje/1" para todos los enlaces a Ansus.

export const loreFlorina = [
  {
    id: "ninez",
    titulo: "1. Niñez y Formación",
    contenido: (
      <p>
        Florencia Escandón, conocida por sus allegados como Florina, destacó desde muy temprana edad por 
        ser una joven brillante, lógica, perceptiva y sumamente introvertida. Su niñez estuvo marcada por 
        la ausencia de su padre, a quien solo veía durante festividades como la Navidad o en vacaciones. 
        Durante la secundaria y preparatoria, Florina encontró refugio en su fascinación por la física, 
        la mecánica y la ingeniería. Fue en esta etapa donde conoció a <Link to="/personaje/valeria" className="link-lore">Valeria</Link> y 
        <Link to="/personaje/emilie" className="link-lore"> Emilie</Link>, quienes se convertirían en sus 
        amistades más leales para el resto de su vida.
      </p>
    )
  },
  {
    id: "universidad",
    titulo: "2. Años de Universidad y la Sombra del Peligro",
    contenido: (
      <>
        <p>
          Su ingreso a la universidad marcó un punto de inflexión al conocer a quien sería la persona más 
          importante de su vida: <Link to="/personaje/1" className="link-lore">Ansus</Link>. Un encuentro 
          accidental evolucionó en una profunda amistad y, eventualmente, en una relación formal que parecía 
          perfecta, basada en el apoyo mutuo y libre de dramas.
        </p>
        <p>
          Sin embargo, la estabilidad se fracturó cuando <Link to="/personaje/1" className="link-lore">Ansus</Link> se obsesionó con la investigación sobre la 
          desaparición de su profesora de la infancia, <Link to="/personaje/aurelia" className="link-lore">Aurelia</Link>. 
          Florina lo apoyó inicialmente, pero la situación escaló cuando las pistas los llevaron a involucrarse 
          con peligrosas facciones clandestinas como <Link to="/faccion/colmillo-rojo" className="link-lore">Colmillo Rojo</Link> y 
          <Link to="/faccion/organizacion-x" className="link-lore">La Organización X</Link>. Temiendo por sus 
          vidas, Florina le suplicó que abandonara la búsqueda.
        </p>
      </>
    )
  },
  {
    id: "fractura",
    titulo: "3. La Fractura y la Gran Caída",
    contenido: (
      <>
        <p>
          El punto de quiebre ocurrió durante un viaje escolar. <Link to="/personaje/1" className="link-lore">Ansus</Link> la invitó a una cena romántica, pero 
          la dejó esperando en el restaurante. Horas después, apareció en su habitación de hotel, vestido 
          formalmente y con múltiples heridas. Al descubrir que había faltado a su cita para irrumpir en una 
          subasta del mercado negro y robar un artefacto, Florina, decepcionada y herida, terminó la relación. 
          Ni siquiera una canción a modo de disculpa logró hacerla cambiar de parecer esa noche.
        </p>
        <p>
          A la mañana siguiente, Florina abordó un vagón distinto en el tren para evitarlo. Al caer la noche, 
          una explosión catastrófica provocó el descarrilamiento del ferrocarril. Atrapada entre escombros, humo 
          y con el tobillo lesionado, Florina perdió la esperanza, hasta que <Link to="/personaje/1" className="link-lore">Ansus</Link> apareció. Utilizando su 
          <Link to="/artefacto/hacha-cargada" className="link-lore"> Hacha Cargada</Link>, removió el acero retorcido 
          y la llevó a cuestas. En el último instante, mientras el tren colapsaba, <Link to="/personaje/1" className="link-lore">Ansus</Link> usó el artefacto para 
          impulsar a Florina hacia los equipos de rescate, sacrificándose al caer al vacío junto con los restos 
          del tren.
        </p>
      </>
    )
  },
  {
    id: "duelo",
    titulo: "4. El Duelo y el Legado de Pirs",
    contenido: (
      <>
        <p>
          El regreso a la ciudad sumió a Florina en una profunda depresión, atormentada por la culpa. Su único 
          consuelo radicaba en <Link to="/artefacto/pirs" className="link-lore">Pirs</Link>, su pingüino autómata, 
          y en una gabardina que <Link to="/personaje/1" className="link-lore">Ansus</Link> había dejado en su casa. Aunque intentó seguir adelante saliendo con 
          un chico nuevo llamado Fernando a instancias de Valeria, la incompatibilidad de sus personalidades 
          hizo que el intento fracasara rápidamente. La añoranza era tan fuerte que, en Navidad, vistió a un 
          muñeco de nieve con el abrigo de <Link to="/personaje/1" className="link-lore">Ansus</Link> para poder hablarle.
        </p>
        <p>
          Seis meses después, Florina comenzó a asistir a terapia para lidiar con las alucinaciones auditivas 
          y visuales de <Link to="/personaje/1" className="link-lore">Ansus</Link>. Durante este periodo, una corporación se interesó en producir a <em>Pirs</em> en 
          masa como un juguete. Tras deliberarlo con sus padres, aceptó la oferta. En una emotiva entrevista de 
          radio y televisión, Florina declaró públicamente que el módulo de emociones del autómata había sido 
          idea de <Link to="/personaje/1" className="link-lore">Ansus</Link>, asegurando así que su legado perdurara.
        </p>
      </>
    )
  },
  {
    id: "reencuentro",
    titulo: "5. El Reencuentro",
    contenido: (
      <p>
        A un año exacto de la Gran Caída, Florina visitó la lápida erigida en memoria de <Link to="/personaje/1" className="link-lore">Ansus</Link>. Mientras 
        hablaba en voz alta con la tumba, volvió a escuchar su voz. Convencida de que era otra alucinación, 
        se paralizó al sentir una mano real sobre su hombro. Al girarse, descubrió a <Link to="/personaje/1" className="link-lore">Ansus</Link> con vida. Tras 
        el choque inicial y las lágrimas de incredulidad, ambos se abrazaron, listos para retomar la vida 
        que la explosión les había arrebatado.
      </p>
    )
  }
];