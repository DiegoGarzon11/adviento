export interface Letter {
	day: number;
	tag?: string; // texto que va junto a la fecha (opcional)
	heading: string;
	copy: string;
	playlist?: string[]; // canciones, si la carta lleva playlist
	mission?: {
		emoji: string;
		label: string;
		text: string;
	};
	signoff: string;
}

export const letters: Letter[] = [
	{
		day: 1,
		tag: 'una verdad sencilla',
		heading: 'Mi secreto favorito',
		copy: 'Cuando te miro, el mundo baja un poco el volumen. No porque deje de importar, sino porque tú haces que todo encuentre su sitio. Ese es mi secreto: contigo, hasta los días normales se sienten como algo que quiero guardar.',
		signoff: 'Siempre contigo.',
	},
	{
		day: 2,
		tag: 'un amor incondicional',
		heading: 'Nuestra pequeña banda sonora',
		copy: 'Tres canciones para escucharlas pensando en nosotros. La última queda pendiente: será la que suene mientras hacemos otro recuerdo.',
		playlist: ['Freeze', 'Te regalo flores', 'La que todavía no sabemos que será nuestra'],
		signoff: 'Báilame una, cuando quieras.',
	},
	{
		day: 3,
		tag: 'sólo para hoy',
		heading: 'Una misión para mi chica favorita',
		copy: 'Hoy, como siempre te sigo eligiendo. Y hoy, como siempre, quiero que me elijas a mí. Por eso te propongo un plan: eres mi laurita, y quiero que o seas siempre, espero teneer muchos planes contigo siempre y que sean muy lindos',
		mission: {
			emoji: '🌙',
			label: 'Vale por una cita contigo',
			text: 'Espero dentro de poco tener contigo una noche magica, muy bonita, y especial, y que sea solo para nosotros dos, y que sea muy bonita y especial, y que sea una noche inolvidable.',
		},
		signoff: 'Te espero, preciosa.',
	},
	{
		day: 4,
		tag: 'lo que nadie nota',
		heading: 'Lo que más me gusta de ti',
		copy: 'Hay cosas tuyas que casi nadie ve, pero yo sí: cómo te ríes cuando intentas no reírte, cómo te concentras cuando algo te importa de verdad.',
		mission: {
			emoji: '✨',
			label: 'Vale por tres piropos nuevos',
			text: 'Hoy me toca inventarlos, y tú los cobras con una sonrisa por cada uno.',
		},
		signoff: 'Y esto es solo el comienzo de la lista.',
	},
	{
		day: 5,
		tag: 'plan de sofá',
		heading: 'Manta, chocolate y tú',
		copy: 'El mejor plan de diciembre no necesita salir de casa. Solo necesita frío afuera, calor adentro y a la persona correcta al lado.',
		mission: {
			emoji: '🍫',
			label: 'Vale por una tarde de película',
			text: 'Tú escoges la película, yo pongo el chocolate caliente y los abrazos.',
		},
		signoff: 'Reserva el mejor puesto del sofá.',
	},
	{
		day: 6,
		tag: 'caja de recuerdos',
		heading: 'Un recuerdo que guardo',
		copy: 'Hay un momento nuestro que reproduzco en mi cabeza cuando necesito sonreír. Hoy quiero que lo recordemos juntos.',
		mission: {
			emoji: '📸',
			label: 'Vale por una historia nuestra',
			text: 'Cuéntame tu recuerdo favorito de nosotros; yo te cuento el mío.',
		},
		signoff: 'Nuestras historias apenas van por la mitad.',
	},
	{
		day: 7,
		tag: 'noche de velitas',
		heading: 'Una velita por ti',
		copy: 'Hoy prendo una velita por ti: por tu salud, tu paz y todo lo bonito que mereces. Que su luz te recuerde que alguien te quiere muchísimo.',
		mission: {
			emoji: '🕯️',
			label: 'Vale por una noche de velitas',
			text: 'Prendemos una vela juntos y cada uno pide un deseo en voz baja.',
		},
		signoff: 'Mi deseo ya lo sabes.',
	},
	{
		day: 8,
		tag: 'pequeños grandes detalles',
		heading: 'Las cosas pequeñas',
		copy: 'Lo bonito de nosotros no son los grandes planes, sino lo pequeño: un mensaje a media tarde, un café compartido, una mirada que lo dice todo.',
		mission: {
			emoji: '☕',
			label: 'Vale por un café contigo',
			text: 'Sin prisa, sin celular y con toda mi atención puesta en ti.',
		},
		signoff: 'Gracias por llenar mis días de detalles.',
	},
	{
		day: 9,
		tag: 'ábrela cuando la necesites',
		heading: 'Una carta para los días difíciles',
		copy: 'Si hoy se te hizo pesado el día, respira. Eres capaz de mucho más de lo que crees, y no tienes que cargarlo todo sola: me tienes a mí.',
		mission: {
			emoji: '🌤️',
			label: 'Vale por un día sin preocupaciones',
			text: 'Hoy me encargo de lo que pueda para que tú solo descanses.',
		},
		signoff: 'Siempre del mismo lado que tú.',
	},
	{
		day: 10,
		tag: 'servicio de consentimiento',
		heading: 'Mimos a domicilio',
		copy: 'Te lo mereces: trabajas, te esfuerzas y cuidas de todos. Hoy el que cuida de ti soy yo, con manos disponibles y cero quejas.',
		mission: {
			emoji: '💆‍♀️',
			label: 'Vale por un masaje a pedido',
			text: 'Espalda, hombros o pies. Tú eliges y yo no me canso.',
		},
		signoff: 'Atención personalizada, solo para ti.',
	},
	{
		day: 11,
		tag: 'soñar en voz alta',
		heading: 'Nuestro mapa de sueños',
		copy: 'Hoy quiero que soñemos sin límites. Lugares, planes, locuras. Lo bonito de soñar contigo es que a veces se cumple.',
		mission: {
			emoji: '🗺️',
			label: 'Vale por una lista de sueños',
			text: 'Escribimos cinco cosas que queremos vivir juntos el próximo año.',
		},
		signoff: 'Guardemos esa lista bien cerquita.',
	},
	{
		day: 12,
		tag: 'modo detective',
		heading: 'Una pista para ti',
		copy: 'Hoy te toca jugar. Hay algo escondido para ti y solo tú puedes encontrarlo. Aviso: el camino tiene más de una pista.',
		mission: {
			emoji: '🔍',
			label: 'Vale por una búsqueda del tesoro',
			text: 'Tres pistas, un camino y un premio al final. Empieza a buscar.',
		},
		signoff: 'Primera pista: mira donde guardas lo que más quieres.',
	},
	{
		day: 13,
		tag: 'banco de risas',
		heading: 'Tu risa, mi sonido favorito',
		copy: 'Si pudiera guardar algo de este año en una caja, sería el sonido de tu risa. No hay canción que le gane.',
		mission: {
			emoji: '😂',
			label: 'Vale por una sesión de risas',
			text: 'Cosquillas, chistes malos y videos tontos hasta que te duela la barriga.',
		},
		signoff: 'Prometo esforzarme en los chistes.',
	},
	{
		day: 14,
		tag: 'manos a la masa',
		heading: 'Cocinemos juntos',
		copy: 'Cocinar contigo es mi plan favorito: nos ensuciamos, nos reímos, y al final todo sabe mejor porque lo hicimos los dos.',
		mission: {
			emoji: '🍝',
			label: 'Vale por una cena hecha a dos',
			text: 'Escoge el menú, yo compro lo necesario y los dos cocinamos.',
		},
		signoff: 'El ingrediente secreto eres tú.',
	},
	{
		day: 15,
		tag: 'mensaje al futuro',
		heading: 'Una carta para el próximo diciembre',
		copy: 'Quiero que dentro de un año volvamos a leer lo que hoy sentimos, y que podamos decir: todo esto se cumplió y más.',
		mission: {
			emoji: '⏳',
			label: 'Vale por una cápsula del tiempo',
			text: 'Cada uno escribe una carta, la sellamos y no se abre hasta el próximo año.',
		},
		signoff: 'Nos vemos en el futuro, juntos.',
	},
	{
		day: 16,
		tag: 'empiezan las novenas',
		heading: 'Ya huele a Navidad',
		copy: 'Desde hoy el ambiente cambia: villancicos, luces, familia y dulces. Y yo con el mejor plan de todos, que es compartirlo contigo.',
		mission: {
			emoji: '🎄',
			label: 'Vale por un plan navideño',
			text: 'Natilla, buñuelos y villancicos. Cantar mal es obligatorio.',
		},
		signoff: 'Que comience la temporada, mi amor.',
	},
	{
		day: 17,
		tag: 'motivos de orgullo',
		heading: 'Estoy muy orgulloso de ti',
		copy: 'Quizás no te lo digo tanto como debería, pero veo todo lo que haces y lo bien que lo haces. Estoy orgulloso de la persona que eres.',
		mission: {
			emoji: '🏆',
			label: 'Vale por una noche de celebración',
			text: 'Me cuentas tres logros de este año y yo los celebro como se merecen.',
		},
		signoff: 'Eres increíble, aunque a veces lo olvides.',
	},
	{
		day: 18,
		tag: 'destino sorpresa',
		heading: 'Paseo sin rumbo',
		copy: 'A veces lo mejor es no tener plan. Solo salir, caminar de la mano y ver a dónde nos lleva la tarde.',
		mission: {
			emoji: '🚶‍♀️',
			label: 'Vale por un paseo sorpresa',
			text: 'Yo escojo el lugar, tú solo confías. Incluye helado o algo rico.',
		},
		signoff: 'Ponte ropa cómoda y sonrisa grande.',
	},
	{
		day: 19,
		tag: 'poder total',
		heading: 'Tu día, tus reglas',
		copy: 'Hoy mandas tú. Sin discusiones, sin peros, sin negociar. Úsalo con sabiduría... o no, también vale.',
		mission: {
			emoji: '👑',
			label: 'Vale por un comodín',
			text: 'Un deseo razonable concedido sin preguntas y sin quejas.',
		},
		signoff: 'A sus órdenes, mi reina.',
	},
	{
		day: 20,
		tag: 'luces de diciembre',
		heading: 'Calles llenas de luz',
		copy: 'Diciembre se ve más bonito con luces, pero se ve mucho mejor contigo al lado. Salgamos a ver cómo brilla la ciudad.',
		mission: {
			emoji: '💡',
			label: 'Vale por un recorrido de luces',
			text: 'Salimos de noche, miramos alumbrados y tomamos algo calientico en el camino.',
		},
		signoff: 'Nadie brilla como tú.',
	},
	{
		day: 21,
		tag: 'gracias, de verdad',
		heading: 'Gracias por quedarte',
		copy: 'Gracias por estar en los días buenos y también en los otros, por la paciencia y por todas las veces que me elegiste otra vez.',
		mission: {
			emoji: '💌',
			label: 'Vale por un agradecimiento largo',
			text: 'Hoy te digo todo lo que agradezco de ti, sin interrupciones.',
		},
		signoff: 'De verdad, gracias.',
	},
	{
		day: 22,
		tag: 'desconexión total',
		heading: 'Una noche solo para mirarnos',
		copy: 'Un rato sin pantallas, sin ruido y sin pendientes. Solo tú, yo y una conversación de esas que se alargan sin darnos cuenta.',
		mission: {
			emoji: '📵',
			label: 'Vale por una noche sin celulares',
			text: 'Velas, buena charla y cero notificaciones hasta mañana.',
		},
		signoff: 'Hoy el mundo puede esperar.',
	},
	{
		day: 23,
		tag: 'adelanto de Navidad',
		heading: 'Un regalito anticipado',
		copy: 'Mañana viene lo grande, pero no pude esperar: hoy va un detalle chiquito para que la emoción vaya calentando.',
		mission: {
			emoji: '🎁',
			label: 'Vale por un detalle sorpresa',
			text: 'Búscalo donde menos lo esperes. Pista: huele rico.',
		},
		signoff: 'Ya casi, ya casi.',
	},
	{
		day: 24,
		tag: 'nochebuena (nuestra)',
		heading: 'Esta noche ya lo tengo todo',
		copy: 'Mañana es Navidad, pero esta noche ya siento que tengo el mejor regalo del año: tenerte cerca y poder quererte tanto.',
		mission: {
			emoji: '🥂',
			label: 'Vale por un brindis a medianoche',
			text: 'Un brindis por lo vivido, por lo que viene y por nosotros dos.',
		},
		signoff: 'Feliz Nochebuena, mi vida.',
	},
	{
		day: 25,
		tag: 'feliz navidad',
		heading: 'Feliz Navidad, mi amor',
		copy: 'Gracias por ser mi mejor regalo de todos los años. Que esta Navidad te abrace con mucha paz, mucha risa y todo el cariño que mereces.',
		mission: {
			emoji: '⭐',
			label: 'Vale por un día entero juntos',
			text: 'Desde el desayuno hasta la última luz de la noche, sin prisas.',
		},
		signoff: 'Te quiero hoy y todos los días.',
	},
	{
		day: 26,
		tag: 'día de descanso',
		heading: 'Modo pijama activado',
		copy: 'Después de tanta fiesta, toca bajar el ritmo. Hoy el plan oficial es no hacer nada y hacerlo contigo.',
		mission: {
			emoji: '🛋️',
			label: 'Vale por un día de pijama',
			text: 'Comida fácil, series sin fin y cero obligaciones.',
		},
		signoff: 'Prohibido salir de la cobija.',
	},
	{
		day: 27,
		tag: 'tu lugar favorito',
		heading: 'Una tarde en tu rincón',
		copy: 'Hay un lugar donde te sientes tranquila y en paz. Hoy quiero conocerlo mejor a través de ti, y compartir allí una tarde.',
		mission: {
			emoji: '🧺',
			label: 'Vale por un picnic a tu gusto',
			text: 'Tú escoges el sitio, yo preparo la canasta y las ganas de escucharte.',
		},
		signoff: 'Llevo yo el postre.',
	},
	{
		day: 28,
		tag: 'lo que me enseñaste',
		heading: 'Lo que aprendí contigo',
		copy: 'Contigo aprendí a ser más paciente, a reírme de mí mismo y a disfrutar las cosas simples. Eres mi mejor maestra sin saberlo.',
		mission: {
			emoji: '📖',
			label: 'Vale por una conversación sincera',
			text: 'Cada uno dice tres cosas que aprendió del otro este año.',
		},
		signoff: 'Sigue enseñándome, por favor.',
	},
	{
		day: 29,
		tag: 'balance del año',
		heading: 'Lo mejor de este año',
		copy: 'Si miro hacia atrás, lo mejor siempre tiene algo en común: estás tú. Quiero guardar lo más bonito de este año contigo.',
		mission: {
			emoji: '🖼️',
			label: 'Vale por un álbum del año',
			text: 'Elegimos las diez mejores fotos del año y las ordenamos juntos.',
		},
		signoff: 'Qué año tan bonito a tu lado.',
	},
	{
		day: 30,
		tag: 'propósitos de a dos',
		heading: 'Deseos para el año que viene',
		copy: 'Los propósitos se cumplen mejor acompañados. Hagamos una lista de cosas que queremos lograr, vivir y repetir juntos.',
		mission: {
			emoji: '📝',
			label: 'Vale por una lista de propósitos',
			text: 'Cinco propósitos individuales y cinco para los dos. Sin trampa.',
		},
		signoff: 'El primero ya lo tengo: quererte más.',
	},
	{
		day: 31,
		tag: 'la última carta',
		heading: 'Se acaba el calendario, no lo nuestro',
		copy: 'Treinta y un días de sorpresas para decirte algo muy simple: gracias por existir en mi vida. Lo mejor de cada año siempre eres tú.',
		mission: {
			emoji: '🎆',
			label: 'Vale por un beso a las doce',
			text: 'Cuando suenen las campanadas, nos encuentras exactamente donde estoy: a tu lado.',
		},
		signoff: 'Contigo, todos los años.',
	},
];
