import { Link } from "react-router-dom";

export const loreAnsus = [
  {
    id: "ninez-y-musica",
    titulo: "1. Niñez, Música y la Profesora Aurelia",
    contenido: (
      <>
        <p>
          Ángel Reyes, conocido por sus allegados como <strong>Ansus</strong>, creció bajo la tutela de 
          valores sólidos inculcados por sus padres. Durante su etapa en el preescolar, desarrolló un vínculo 
          muy especial con su profesora, a quien cariñosamente llamaba la "profa bonita": la 
          <Link to="/personaje/aurelia" className="link-lore"> Profesora Aurelia</Link>. Ella le contaba 
          fascinantes historias de héroes (versiones adaptadas de leyendas clásicas), personalizándolas siempre 
          para que el protagonista fuera el pequeño Ángel. 
        </p>
        <p>
          Fue también bajo su guía que descubrió su pasión por la música y la guitarra. Tan grande fue su 
          fanatismo e inspiración que le pidió a su padre, <Link to="/personaje/bernardo" className="link-lore">Bernardo</Link>, 
          su primera guitarra. Aunque durante la secundaria y preparatoria perfeccionó sus habilidades musicales 
          participando en concursos y eventos, la música terminó convirtiéndose en su más fiel pasatiempo.
        </p>
      </>
    )
  },
  {
    id: "informatica-y-universidad",
    titulo: "2. Los Inicios en la Informática y el Encuentro con Florina",
    contenido: (
      <>
        <p>
          Inspirado por su padre y profesores, Ansus desarrolló una profunda fascinación por la informática y la 
          programación adaptada al contexto steampunk de su mundo. Tras un breve paso por la carrera de arte y un 
          año sabático trabajando en cafeterías y cibercafés gracias a un programa gubernamental, ingresó a la 
          Facultad de Ingeniería (ITO). 
        </p>
        <p>
          Su vida dio un giro definitivo al conocer a <Link to="/personaje/florina" className="link-lore">Florina</Link> 
          en los pasillos, tras un accidente donde chocaron y él le ayudó a recoger sus apuntes. Lo que comenzó como 
          apoyo mutuo en tareas evolucionó rápidamente en un noviazgo sólido y sin dramas. En la convención de 
          innovación de la universidad, su talento en equipo brilló: Ansus presentó su impresionante 
          <Link to="/artefacto/hacha-cargada" className="link-lore"> Hacha Cargada</Link>, mientras que 
          Florina deslumbró con su autómata <Link to="/artefacto/pirs" className="link-lore">Pirs</Link>, 
          al cual Ansus le sugirió añadirle un módulo de emociones.
        </p>
      </>
    )
  },
  {
    id: "la-investigacion-y-la-caida",
    titulo: "3. La Sombra de la Organización RZ y la Gran Caída",
    contenido: (
      <>
        <p>
          Paralelamente, Ansus comenzó a investigar la misteriosa desaparición de su mentora Aurelia. Con la ayuda 
          de Florina —quien le ayudaba con coartadas y análisis—, descubrió que los profesores de la universidad 
          pertenecían a la clandestina <strong>Organización RZ</strong>, opositores al gobierno, enemistados con el 
          escuadrón de el <Link to="/faccion/colmillo-rojo" className="link-lore">Colmillo Rojo</Link>. Temiendo por su 
          vida, Florina le exigió detenerse. Aunque lo intentó, Ansus prosiguió a espaldas de ella.
        </p>
        <p>
          Durante un viaje escolar a Puebla, Ansus descubrió que el Colmillo Rojo robaría el 
          <Link to="/artefacto/nucleo-primario" className="link-lore"> Núcleo Primario</Link>. Tras una noche caótica 
          de infiltración en el mercado negro, persecuciones y un breve encuentro con agentes de la Organización RZ, 
          llegó tarde a su cita romántica con Florina. Ella descubrió la verdad y terminó su relación al instante. 
          Al día siguiente, durante el viaje en tren de regreso, una explosión provocó el descarrilamiento. 
          Arriesgando su vida, Ansus usó su Hacha Cargada para rescatar a Florina de entre los escombros y, en el 
          último segundo antes de que el vagón colapsara al abismo, la impulsó hacia los rescatistas con una sonrisa.
        </p>
      </>
    )
  },
  {
    id: "el-refugio-y-elara",
    titulo: "4. Sobreviviendo en el Pueblo y el Secreto de Elara",
    contenido: (
      <>
        <p>
          Contra todo pronóstico, Ansus sobrevivió a la caída. Al despertar inconsciente, fue auxiliado por una 
          joven llamada <Link to="/personaje/elara" className="link-lore">Elara</Link> y su padre Bram en una alejada 
          granja. Al pasar los meses trabajando y conviviendo con ellos, Ansus notó extrañas coincidencias: los nombres 
          de los animales (Epona y Agro) eran idénticos a los de las historias de su infancia. La verdad se confirmó 
          cuando la hija del herrero, <Link to="/personaje/bianca" className="link-lore">Bianca</Link>, le entregó unos 
          planos de armas firmados por la mismísima Aurelia. 
        </p>
        <p>
          Elara resultó ser la hija de la profesora Aurelia. Poco después, el pueblo sufrió un ataque del Colmillo Rojo 
          en busca de la <Link to="/artefacto/tarjeta-blanca" className="link-lore">Tarjeta Blanca</Link>. Ansus lideró 
          la defensa y rescató heroicamente a Elara y a una niña llamada 
          <Link to="/personaje/matilda" className="link-lore"> Matilda</Link> de un tren en peligro. La llegada posterior 
          de la Profesora Aurelia disipó los conflictos, revelando que el ataque ocurrió por sus propias comunicaciones.
        </p>
      </>
    )
  },
  {
    id: "el-retorno-y-reencuentro",
    titulo: "5. La Entrevista de Florina y el Emotivo Reencuentro",
    contenido: (
      <>
        <p>
          Meses después, mientras el pueblo se modernizaba, Ansus escuchó por radio una entrevista donde 
          Florina anunciaba la producción masiva de <em>Pirs</em> como juguete, honrando su memoria y confesando 
          que el módulo de emociones fue idea suya, declarándose además soltera. Esto devastó a Ansus, obligándolo 
          a confesarle toda la verdad a Elara, quien lo amaba profundamente pero aceptó dejarlo marchar tras recibir 
          consejos de la propia Aurelia.
        </p>
        <p>
          Tras una emotiva despedida del pueblo y una última cita donde Elara se sintió como la princesa de sus 
          cuentos, Ansus regresó a la gran ciudad. Se reencontró con su madre y amigos, y finalmente acudió al 
          cementerio, donde Florina lloraba frente a su lápida. Al tocarle el hombro y decirle 
          <em>"Entonces volvamos juntos a casa"</em>, Florina giró, y entre lágrimas y besos, recuperaron el tiempo 
          que la tragedia les había arrebatado.
        </p>
      </>
    )
  }
];