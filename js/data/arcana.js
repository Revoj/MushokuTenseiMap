/* =========================================================
   ARCANA — métodos de magia, hechizos por rango, ojos demoníacos
   y estilos de espada (técnicas, rangos y practicantes).
   rank: 0 Principiante · 1 Intermedio · 2 Avanzado · 3 Santo · 4 Rey · 5 Emperador · 6 Dios · null = sin rango conocido
   who: ids de MT.characters · names: personajes sin ficha
   img: animación o imagen de la wiki de Mushoku Tensei (Fandom)
   ========================================================= */
(() => {
const W = p => 'https://static.wikia.nocookie.net/mushokutensei/images/' + p;

MT.castMethods = [
  { id:"chant", icon:"candle", n:{es:"Conjuro recitado",en:"Recited incantation"},
    d:{es:"El método común: se recita una fórmula fija que dispara el hechizo sin tener que dirigir el maná a mano. Es fácil pero rígido, y a mayor rango, más largo el conjuro: un hechizo divino de desintoxicación ocupa un libro entero.",
       en:"The common method: a fixed formula is recited that triggers the spell without manually steering the mana. It is easy but rigid, and the higher the rank, the longer the chant: a God-rank detox spell fills an entire book."}},
  { id:"circle", icon:"circle", n:{es:"Círculos mágicos",en:"Magic circles"},
    d:{es:"Inventados por la Emperatriz Demonio Kirisis Calisis: patrones dibujados con tinta especial o grabados que lanzan el hechizo con una potencia fija al verter maná. Son los más rápidos y fáciles de usar, pero los menos flexibles. Siguen siendo imprescindibles para la invocación y el teletransporte.",
       en:"Invented by Demon Empress Kirisis Calisis: patterns drawn in special ink or carved that release the spell at a fixed power when mana is poured in. They are the fastest and easiest to use, but the least flexible. They remain essential for summoning and teleportation."}},
  { id:"short", icon:"journey", n:{es:"Conjuro abreviado",en:"Truncated incantation"},
    d:{es:"Versión acortada del conjuro, usada por Roxy y Rudeus. Reduce mucho el tiempo de lanzamiento y facilita encadenar hechizos para crear magia combinada.",
       en:"A shortened chant, used by Roxy and Rudeus. It greatly cuts casting time and makes it easy to chain spells into melded magic."}},
  { id:"silent", icon:"magic", n:{es:"Magia sin conjuro",en:"Chantless magic"},
    d:{es:"El mago moldea el maná directamente con la imaginación: elige la forma, añade potencia, ajusta la velocidad y lo lanza. Casi nadie lo lograba hasta Rudeus; Roxy escribió después un tratado que lo introdujo en la enseñanza oficial. Lo dominan Rudeus, Sylphie, Orsted, Julie y Sieghart.",
       en:"The mage shapes mana directly through imagination: choose the form, add power, set the speed and release it. Almost no one managed it until Rudeus; Roxy later wrote a treatise that brought it into formal teaching. Rudeus, Sylphie, Orsted, Julie and Sieghart master it."}}
];

MT.magicFacts = [
  { t:{es:"El maná",en:"Mana"}, d:{es:"Todo ser vivo del Mundo de los Seis Rostros tiene maná. La reserva crece si se agota repetidamente desde la infancia, como hizo Rudeus (y después Julie). Quienes son invocados desde otro mundo, como Nanahoshi, no pueden retener maná y no pueden usar magia.",en:"Every living being in the Six-Faced World has mana. The pool grows if repeatedly drained from childhood, as Rudeus did (and later Julie). Those summoned from another world, like Nanahoshi, cannot hold mana and cannot use magic."}},
  { t:{es:"El origen de la magia",en:"The origin of magic"}, d:{es:"Los primeros hechizos nacieron cuando los altos elfos pactaron con los espíritus del bosque para controlar el viento y la tierra. Los humanos imitaron y adaptaron esa magia, por eso casi todos los hechizos conocidos son de combate.",en:"The first spells were born when the high elves made pacts with forest spirits to control wind and earth. Humans imitated and adapted that magic, which is why almost every known spell is a combat spell."}},
  { t:{es:"Talento",en:"Talent"}, d:{es:"Solo 1 de cada 20 personas nace capaz de usar maná, 1 de cada 20 de ellas llega a ser maga, y solo 1 de cada 100 de esos magos alcanza el rango Avanzado en un elemento. El rango de un mago lo marca el hechizo más alto que puede lanzar.",en:"Only 1 in 20 people is born able to use mana, 1 in 20 of those becomes a mage, and only 1 in 100 of those mages reaches Advanced rank in an element. A mage's rank is set by the highest spell they can cast."}},
  { t:{es:"Magia innata",en:"Inherent magic"}, d:{es:"Magia producida por rasgos de una raza y que no se reproduce con un conjuro: el aullido de la raza bestia, la hipnosis de la tribu Nuka, la gravedad de los Reyes Dragón o la Puerta del Dragón. Otra raza puede aprenderla con mucho estudio.",en:"Magic produced by a race's traits that cannot be reproduced with a chant: the beast race's howl, the Nuka tribe's hypnosis, the King Dragons' gravity or the Dragon Gate. Another race can learn it with much study."}},
  { t:{es:"Enfermedades mágicas",en:"Magic diseases"}, d:{es:"La Enfermedad de la Piedra Mágica convierte el cuerpo en piedra púrpura desde los pies; solo la cura un hechizo divino de desintoxicación guardado por la Iglesia de Milis. El Síndrome de Drenaje afecta a quienes nacen sin maná: lo absorben del entorno durante años hasta enfermar, como le ocurre a Nanahoshi.",en:"Magic Stone Disease turns the body into purple stone from the feet up; only a God-rank detox spell guarded by the Milis Church cures it. Drain Syndrome affects those born without mana: they absorb it from the environment for years until they fall ill, as happens to Nanahoshi."}},
  { t:{es:"Monopolio de Milis",en:"The Milis monopoly"}, d:{es:"La Iglesia de Milis controla los derechos de la magia de barreras y de la magia de golpe divino. La Universidad de Ranoa solo puede enseñar su nivel Principiante; enseñar más arriesga la excomunión.",en:"The Milis Church controls the rights to barrier magic and Divine Strike magic. Ranoa University may only teach their Beginner level; teaching more risks excommunication."}}
];

MT.spellSchools = [
  { id:"water", col:"#3d8fe0", n:{es:"Agua",en:"Water"} },
  { id:"fire", col:"#e8643a", n:{es:"Fuego",en:"Fire"} },
  { id:"wind", col:"#7fd6a0", n:{es:"Viento",en:"Wind"} },
  { id:"earth", col:"#c48b3f", n:{es:"Tierra",en:"Earth"} },
  { id:"melded", col:"#b07be0", n:{es:"Combinada",en:"Melded"} },
  { id:"healing", col:"#fe6c9f", n:{es:"Curación",en:"Healing"} },
  { id:"detox", col:"#9fbf86", n:{es:"Desintoxicación",en:"Detoxification"} },
  { id:"barrier", col:"#f3d78f", n:{es:"Barreras",en:"Barriers"} },
  { id:"divine", col:"#ffffff", n:{es:"Golpe divino",en:"Divine Strike"} },
  { id:"summon", col:"#6fe0d2", n:{es:"Invocación",en:"Summoning"} },
  { id:"unique", col:"#d4ac55", n:{es:"Única / especial",en:"Unique / special"} }
];

const S = (school, rank, es, en, des, den, extra = {}) => ({ school, rank, n:{es, en}, d:{es:des, en:den}, ...extra });
MT.spells = [
  /* Agua */
  S("water",0,"Bola de agua","Water Ball","Materializa una masa de agua y la lanza. Es el primer hechizo que aprende Rudeus.","Materializes a mass of water and hurls it. It is the first spell Rudeus learns.",{img:W("c/c3/MT-AN-S1-E01-GIF-01.gif/revision/latest?cb=20210224085820"),who:["rudeus","roxy"]}),
  S("water",0,"Escudo de agua","Water Shield","Levanta un muro de agua desde el suelo. Con suficiente maná detiene incluso el aliento de fuego de la Hidra de Manatita.","Raises a wall of water from the ground. With enough mana it stops even the Manatite Hydra's fire breath.",{img:W("e/ef/WaterShieldVsHydra.gif/revision/latest?cb=20240618002312"),who:["rudeus","roxy"]}),
  S("water",0,"Flecha de agua","Water Arrow","Dispara un proyectil de agua de unos veinte centímetros.","Fires a bolt of water about twenty centimeters long."),
  S("water",1,"Pilar de hielo","Ice Pillar","Hace brotar del suelo una columna de hielo.","Makes a shaft of ice spring up from the ground."),
  S("water",null,"Cascada","Waterfall","Crea un flujo continuo de agua, como una cascada. Útil para limpiar y como base de otros hechizos.","Creates a continuous flow of water like a waterfall. Useful for cleaning and as a base for other spells."),
  S("water",null,"Salpicadura","Water Splash","Bombardea una zona con gotas de agua que empapan a todos, dejándolos vulnerables a la congelación.","Bombards an area with water droplets that soak everyone, leaving them vulnerable to freezing."),
  S("water",null,"Riada","Flood Flush","Inunda el suelo. Roxy la usa para apartar a Paul y Elinalise del alcance de la Hidra.","Floods the ground. Roxy uses it to wash Paul and Elinalise out of the Hydra's reach.",{who:["roxy"]}),
  S("water",null,"Campo de carámbanos","Icicle Field","Congela todo lo que hay en su área, con más efecto sobre objetivos mojados.","Freezes everything in its area, more effective on wet targets."),
  S("water",2,"Tormenta de ventisca","Blizzard Storm","Dispara esquirlas de hielo en todas direcciones.","Shoots ice shards in every direction.",{img:W("6/6c/MT-AN-S2-E02-GIF-03.gif/revision/latest?cb=20230723000709")}),
  S("water",2,"Chubasco","Squall","Manipula las nubes para provocar lluvia.","Manipulates the clouds to bring down rain."),
  S("water",3,"Cumulonimbus","Cumulonimbus","Invoca una tormenta eléctrica sobre una gran zona. Lanzarlo convirtió a Rudeus en Santo del Agua a los cinco años.","Summons a thunderstorm over a wide area. Casting it made Rudeus a Water Saint at five.",{img:W("5/54/MT-AN-S1-E02-GIF-01.gif/revision/latest?cb=20210226004326"),who:["rudeus","roxy"]}),
  S("water",4,"Relámpago","Lightning","Crea una nube de tormenta como Cumulonimbus y condensa toda su energía en un único rayo contra el objetivo.","Creates a storm cloud like Cumulonimbus and condenses all its energy into a single bolt on the target.",{img:W("0/09/Rudeus-Lightning-MT-AN-S3-E04-GIF-01.gif/revision/latest?cb=20260719153843"),who:["rudeus"]}),
  S("water",5,"Cero absoluto","Absolute Zero","Congela al instante una zona muy amplia.","Instantly freezes a very wide area."),
  /* Fuego */
  S("fire",0,"Bola de fuego","Fireball","Materializa y lanza una esfera de fuego.","Materializes and launches a sphere of fire."),
  S("fire",null,"Mano ardiente","Heat Hand","Calienta la mano del mago. Rudeus la usa para derretir la nieve y abrirse paso sin crear vapor, algo que exige mucha práctica y mucho maná.","Heats the caster's hand. Rudeus uses it to melt snow and clear a path without making steam, which takes great practice and lots of mana.",{who:["rudeus"]}),
  S("fire",null,"Isla de calor","Heat Island","Calienta el entorno.","Heats the surroundings."),
  S("fire",null,"Lugar ardiente","Burning Place","Rodea al mago de un anillo de fuego que envuelve a quien se acerque.","Surrounds the caster with a ring of fire that engulfs anyone nearby."),
  S("fire",null,"Tajo de llamas","Flame Slice","Lanza una hoja de fuego que quema y corta.","Launches a blade of flame that sears and slices.",{img:W("8/89/MT-AN-S2-E20-GIF-09.gif/revision/latest?cb=20240605000758")}),
  S("fire",null,"Lanzallamas","Flamethrower","Un chorro continuo de fuego. Roxy lo usa en el Laberinto de Teletransporte.","A continuous jet of fire. Roxy uses it in the Teleportation Labyrinth.",{img:W("1/10/Roxy-Flamethrower.gif/revision/latest?cb=20240619153058"),who:["roxy"]}),
  S("fire",1,"Pilar de llamas","Flame Pillar","Materializa una columna de fuego.","Materializes a pillar of fire."),
  S("fire",1,"Explosión","Explosion","Provoca una explosión.","Creates an explosion."),
  S("fire",1,"Ex-Llama","Ex-Flame","Lanza una gran bola de fuego de unos dos metros; su calor puede quemar al propio mago.","Launches a large fireball about two meters wide; its heat can burn the caster."),
  S("fire",null,"Llama del Éxodo","Exodus Flame","Un poderoso hechizo de fuego de conjuro largo que invoca «al espíritu de las llamas, bastardo del infierno».","A powerful long-chant fire spell that calls upon \"the spirit of flame, bastard of hell\".",{img:W("3/3b/MT-AN-S2-E01-GIF-01.gif/revision/latest?cb=20230709201708")}),
  S("fire",2,"Géiser de magma","Magma Gush","Provoca una erupción repentina de lava.","Causes a sudden burst of lava."),
  S("fire",3,"Flash Over","Flash Over","Extiende las llamas sobre una zona enorme en un instante.","Spreads flames over a huge area in an instant."),
  /* Viento */
  S("wind",1,"Estallido sónico","Sonic Boom","Lanza una cuchilla de viento cortante que además arroja lejos al objetivo.","Launches a slicing wind blade that also throws the target away.",{img:W("2/25/MT-AN-S2-E00-GIF-02.gif/revision/latest?cb=20230706000716")}),
  S("wind",1,"Tajo de viento","Wind Slice","Dispara una ráfaga de viento cortante.","Shoots a gust of cutting wind."),
  S("wind",null,"Atadura de viento","Wind Bind","Un látigo de viento que inmoviliza al enemigo.","A whip of wind that ties down the enemy."),
  S("wind",2,"Ráfaga sónica","Sonic Blast","Versión mejorada del Estallido sónico, con una onda de choque potente y de gran alcance.","An upgraded Sonic Boom with a powerful, wide-reaching shockwave."),
  S("wind",2,"Tormenta de polvo","Dust Storm","Conjura una tormenta polvorienta.","Conjures a dusty storm."),
  S("wind",3,"Tormenta de arena","Sandstorm","Desata un torrente de arena y viento sobre una gran zona, o detiene una tormenta existente.","Unleashes a torrent of sand and wind over a wide area, or stops an existing sandstorm."),
  /* Tierra */
  S("earth",0,"Bala de piedra / Cañón de piedra","Stone Bullet / Stone Cannon","Dispara un proyectil de roca. Rudeus lo perfecciona dándole forma de bala, rotación y una velocidad enorme: el «Cañón de piedra», su ataque más famoso.","Fires a rock projectile. Rudeus perfects it with a bullet shape, spin and enormous speed: the \"Stone Cannon\", his most famous attack.",{img:W("f/f2/MT-AN-S2-E08-GIF-01.gif/revision/latest?cb=20230827175519"),who:["rudeus"]}),
  S("earth",null,"Muro de tierra","Earth Wall","Levanta una pared de tierra o una torre de vigilancia.","Raises an earthen wall or a lookout tower.",{who:["rudeus"]}),
  S("earth",null,"Lanza de tierra","Earth Lance","Hace brotar picas de tierra bajo el enemigo.","Makes earthen spikes burst out beneath the enemy.",{img:W("9/97/MT-AN-S2-E04-GIF-03.gif/revision/latest?cb=20240319000758")}),
  S("earth",null,"Nube de arena","Sand Cloud","Una bala que estalla en una nube de arena: dificulta respirar, reduce la visibilidad e interfiere con el aura de batalla.","A bullet that bursts into a sand cloud: it hampers breathing, cuts visibility and disrupts battle aura."),
  S("earth",2,"Fortaleza de tierra","Earth Fortress","Crea una fortaleza de tierra alrededor del mago. Rudeus la rediseña con forma de iglú para que se sostenga sola sin gastar maná.","Builds an earthen fortress around the caster. Rudeus redesigns it as an igloo so it holds itself up without spending mana.",{img:W("7/7d/MT-AN-S2-E20-GIF-07.gif/revision/latest?cb=20240605000820"),who:["rudeus"]}),
  /* Combinada */
  S("melded",null,"Cenagal","Quagmire","Agua + tierra: convierte el suelo en un pantano de barro que inmoviliza al enemigo. Es el apodo de Rudeus.","Water + earth: turns the ground into a mud swamp that immobilizes the enemy. It is Rudeus's nickname.",{img:W("9/93/MT-AN-S2-E01-GIF-02.gif/revision/latest?cb=20230712000850"),who:["rudeus"]}),
  S("melded",null,"Niebla densa","Deep Mist","Cascada + Isla de calor + Campo de carámbanos: cubre una zona de niebla para ocultarse. En la nieve basta con la Isla de calor.","Waterfall + Heat Island + Icicle Field: covers an area in fog to hide. In snow, Heat Island alone is enough."),
  S("melded",null,"Nova de escarcha","Frost Nova","Salpicadura + Campo de carámbanos: empapa a los enemigos y los congela; con más maná, hasta el núcleo.","Water Splash + Icicle Field: soaks the enemies and freezes them; with more mana, down to the core."),
  S("melded",null,"Ráfaga ardiente","Blast","Fuego + viento a la vez: un chorro de aire abrasador.","Fire + wind at once: a blast of scorching air."),
  /* Curación */
  S("healing",0,"Curación","Healing","Cura heridas externas que sanarían solas y hasta repara plantas rotas.","Heals external wounds that would mend on their own and can even repair broken plants.",{img:W("7/75/MT-AN-S1-E01-GIF-04.gif/revision/latest?cb=20210615000712"),who:["zenith","rudeus"]}),
  S("healing",1,"X-Curación","X-Healing","Cura heridas potencialmente mortales, como quemaduras graves, pero no reimplanta miembros amputados.","Heals potentially fatal wounds such as severe burns, but cannot reattach severed limbs.",{who:["zenith"]}),
  S("healing",6,"Curación divina","Divine healing","El nivel más alto: capaz de devolver la vida a alguien que acaba de morir.","The highest level: able to bring back someone who has just died."),
  /* Desintoxicación */
  S("detox",0,"Antídoto","Antidote","Elimina venenos y la mayoría de enfermedades. Puede despejar la embriaguez, pero no cura la resaca.","Removes poisons and most diseases. It can clear drunkenness, but not a hangover."),
  S("detox",3,"Curación de estados","Status cure","Los hechizos contra estados alterados empiezan en rango Santo y son muy difíciles de aprender.","Spells against status ailments start at Saint rank and are very hard to learn."),
  S("detox",6,"Cura de la Piedra Mágica","Magic Stone cure","El único hechizo de rango Dios de esta escuela, que cura la Enfermedad de la Piedra Mágica. Su conjuro se guarda en la Gran Iglesia de Millishion.","This school's only God-rank spell, which cures Magic Stone Disease. Its chant is kept in the Great Church of Millishion."),
  /* Barreras */
  S("barrier",0,"Escudo mágico","Magic Shield","Un escudo traslúcido contra la magia. Es lo único que la Universidad de Ranoa puede enseñar.","A translucent shield against magic. It is all Ranoa University is allowed to teach.",{who:["rudeus","cliff"]}),
  S("barrier",1,"Escudo físico","Physical Shield","Barrera que bloquea ataques físicos.","A barrier that blocks physical attacks.",{who:["cliff"]}),
  S("barrier",3,"Barrera sellaespíritus","Spirit-Sealing Barrier","Impide que los no-muertos salgan de un espacio cerrado.","Prevents undead from leaving an enclosed space."),
  S("barrier",4,"Barrera de confinamiento","Confinement Barrier","Encierra a una persona: dentro no se puede usar magia y resiste ataques desde fuera. Pax atrapa a Rudeus con una en Shirone.","Confines a person: no magic works inside and it resists attacks from outside. Pax traps Rudeus in one in Shirone.",{who:["pax","rudeus"]}),
  S("barrier",6,"Sello de Badigadi","Badigadi's seal","Barrera de rango Dios creada por Perugius para sellar al Dios Demonio. Tras Biheiril encierra el cuerpo de Badigadi dividido en cinco partes, alimentada por su propio maná, la espada Kajakut y la Armadura del Dios de la Lucha.","A God-rank barrier Perugius created to seal the Demon God. After Biheiril it locks away Badigadi's body split into five parts, fed by his own mana, the sword Kajakut and the Fighting God Armor.",{who:["perugius","badigadi"],sp:1}),
  S("barrier",null,"Barrera de ilusión","Illusion Barrier","Oculta las ruinas de teletransporte de la raza dragón tras un paisaje falso; se abre con un conjuro secreto sobre una lápida.","Hides the dragon race's teleportation ruins behind a false landscape; it opens with a secret chant over a stone tablet.",{who:["orsted","nanahoshi"]}),
  /* Golpe divino */
  S("divine",0,"Luz exorcista","Exorcist Light","Un rayo de luz blanca que daña a los espíritus. Nació en la Primera Gran Guerra como respuesta a la nigromancia demoníaca.","A bolt of white light that harms spirits. It was born in the First Great War as an answer to demon necromancy.",{img:W("e/ea/MT-AN-S2-E13-GIF-04.gif/revision/latest?cb=20240521000751")}),
  /* Invocación */
  S("summon",null,"Puerta del Dragón","Dragon Gate","Invoca una puerta con una estatua de dragón que absorbe o refleja la magia. La creó el Rey Dragón Oscuro Maxwell en la era de los Seis Rostros.","Summons a gate with a dragon statue that absorbs or reflects magic. Dark Dragon King Maxwell created it in the Six-Faced era.",{img:W("6/67/Perugius-Dragon-Gate-MT-AN-S3-E10-GIF-01.gif/revision/latest?cb=20260903073441"),who:["orsted","perugius"]}),
  S("summon",null,"Invocación de bestias","Monster Summon","Invoca criaturas existentes mediante círculos. Un pacto antiguo prohíbe invocar razas humanoides inteligentes, y una criatura con más maná que el invocador puede descontrolarse.","Summons existing creatures through circles. An ancient covenant forbids summoning intelligent humanoid races, and a creature with more mana than the summoner may go out of control.",{who:["orsted","perugius","rudeus"]}),
  S("summon",null,"Invocación de espíritus","Spirit Summon","Crea un espíritu de maná que obedece instrucciones como un programa. Con artes secretas de la Rey Dragón Acorazado Dora, puede durar siglos.","Creates a mana spirit that follows instructions like a program. With secret arts of Armored Dragon King Dora, it can last for centuries.",{who:["perugius","rudeus"]}),
  S("summon",null,"Invocación de otro mundo","Otherworld Summon","Trae objetos o seres de otro mundo (la Tierra) con enormes círculos de varias capas. Es la investigación de Nanahoshi para volver a casa.","Brings objects or beings from another world (Earth) through huge multi-layered circles. It is Nanahoshi's research to get home.",{img:W("8/89/Phase-Four-Summoning-Magic-MT-AN-S3-E07-GIF-01.gif/revision/latest?cb=20260809160245"),who:["nanahoshi","rudeus"]}),
  S("summon",null,"Espíritus de luz","Lamplight Spirits","Invoca espíritus luminosos que iluminan las zonas oscuras mejor que una antorcha y gastan muy poco maná.","Summons glowing spirits that light dark areas better than a torch while using very little mana.",{who:["nanahoshi","rudeus","perugius"]}),
  /* Única / especial */
  S("unique",null,"Magia perturbadora","Disturb Magic","Desbarata el hechizo del rival antes de que tome forma. Orsted la usa para anular la mano derecha de Rudeus en su primer combate.","Disrupts an opponent's spell before it takes shape. Orsted uses it to shut down Rudeus's right hand in their first fight.",{img:W("6/6a/MT-AN-S1-E21-GIF-04.gif/revision/latest?cb=20211209000708"),who:["orsted","rudeus","sylphiette"]}),
  S("unique",null,"Eléctrico","Electric","Versión reducida del Relámpago creada por Rudeus: comprime la nube para paralizar con una descarga menor.","A scaled-down Lightning created by Rudeus: compresses the cloud to paralyze with a smaller shock.",{img:W("8/82/Rudeus-Electric-MT-AN-S3-E05-GIF-01.gif/revision/latest?cb=20260726162102"),who:["rudeus"]}),
  S("unique",null,"Magia de gravedad","Gravity Magic","Rudeus la desarrolla a lo largo de su vida a partir de la gravedad de los Reyes Dragón; su yo del futuro la domina hasta volar.","Rudeus develops it over his life from the King Dragons' gravity; his future self masters it to the point of flight.",{img:W("b/bb/Future-Rudeus-Gravity-Magic-MT-AN-S3-E11-GIF-01.gif/revision/latest?cb=20260906155805"),who:["rudeus"],sp:1}),
  S("unique",null,"Viaje en el tiempo","Time Travel Magic","El Rudeus anciano sacrifica su vida para enviar su conciencia y su diario al pasado.","The elderly Rudeus sacrifices his life to send his consciousness and diary into the past.",{img:W("c/ca/Time-Travel-Magic-MT-AN-S3-E13-GIF-01.gif/revision/latest?cb=20260920160846"),who:["rudeus"],sp:1}),
  S("unique",null,"Teletransporte","Teleportation","Viaje casi instantáneo entre círculos: bidireccionales, unidireccionales o aleatorios. Está prohibido en casi todo el mundo.","Near-instant travel between circles: bidirectional, one-way or random. It is forbidden almost everywhere.",{who:["orsted","rudeus","perugius"]}),
  S("unique",null,"Aullido","Howling","Magia de voz de la raza bestia que aturde a quien la oye.","The beast race's voice magic that stuns whoever hears it.",{who:["gyes","pursena","rudeus"]}),
  S("unique",null,"Hipnosis","Hypnosis","Magia de la tribu Nuka que duerme a una persona.","The Nuka tribe's magic that puts a person to sleep.",{who:["orsted"]}),
  S("unique",null,"Piedra absorbente de maná","Mana-absorbing stone","Un cristal que absorbe la magia a su alrededor; Rudeus lo usa para anular barreras y hechizos enemigos.","A crystal that absorbs the magic around it; Rudeus uses it to cancel enemy barriers and spells.",{img:W("3/3c/Rudeus-Mana-Absorbing-Stone-MT-AN-S3-E10-GIF-01.gif/revision/latest?cb=20261009071321"),who:["rudeus","cliff"]})
];

MT.demonEyesIntro = { img:W("4/48/Demon-Eyes-MT-MN-Ch29.png/revision/latest?cb=20220703001641"),
  d:{es:"Ojos con poderes especiales. Algunos nacen con ellos —como quienes llevan el Factor Laplace—, pero lo más común es recibirlos de Kishirika Kishirisu, que posee doce. Controlarlos exige dominar el flujo del maná, y casi nadie lo logra en toda su vida, por eso sus portadores suelen tapárselos con un parche. Badigadi tomó una droga hallada en unas ruinas dragón que lo hace inmune a todos ellos.",
     en:"Eyes with special powers. Some are born with them — such as those carrying the Laplace Factor — but most commonly they are received from Kishirika Kishirisu, who has twelve. Controlling them requires mastering the flow of mana, and almost no one manages it in a lifetime, so their bearers usually cover them with an eyepatch. Badigadi took a drug found in some dragon ruins that makes him immune to all of them."}};
MT.demonEyes = [
  { id:"power", n:{es:"Ojo del Poder Mágico",en:"Magic Power Eye"}, img:W("9/9f/MT-AN-S1-E08-GIF-06.gif/revision/latest?cb=20210401000736"), who:["kishirika","ghislaine"], names:["Balibadom"],
    d:{es:"El más común. Permite ver directamente el flujo del maná. Es de un verde profundo, con un patrón en cruz y varias pupilas alrededor de la central.",en:"The most common. It lets you see the flow of mana directly. It is deep green, with a cross pattern and several pupils around the central one."}},
  { id:"identify", n:{es:"Ojo de Identificación",en:"Identification Eye"}, img:W("6/62/Cliff-Identification-Eyes-MT-AN-S3-E11-GIF-01.gif/revision/latest?cb=20260910070059"), who:["kishirika","cliff"],
    d:{es:"Muestra en forma de texto los detalles de lo que se mira, como una «tasación». Solo ofrece lo que Kishirika sabe; lo demás aparece como «desconocido».",en:"Shows the details of whatever is looked at as text, like an \"appraisal\". It only offers what Kishirika knows; anything else appears as \"unknown\"."}},
  { id:"xray", n:{es:"Ojo de Rayos X",en:"X-ray Eye"}, who:["kishirika"],
    d:{es:"Permite ver a través de objetos opacos, como paredes o ropa, pero no a través de seres vivos ni de maná denso.",en:"Lets you see through opaque objects such as walls or clothing, but not through living creatures or dense mana."}},
  { id:"clair", n:{es:"Ojo de Clarividencia",en:"Clairvoyance Eye"}, who:["kishirika","rudeus"],
    d:{es:"Permite ver a lo lejos, cambiando la perspectiva según el maná invertido. El punto de enfoque es muy difícil de controlar.",en:"Lets you see far away, shifting the point of view according to the mana spent. The focus point is very hard to control."}},
  { id:"foresight", n:{es:"Ojo de la Previsión",en:"Foresight Eye"}, img:W("d/d8/MT-AN-S1-E12-GIF-02.gif/revision/latest?cb=20211006000824"), who:["kishirika","rudeus"],
    d:{es:"Muestra los futuros posibles de un instante. Cuanto más lejos se mira, más futuros se superponen y más borrosos se vuelven. Su pupila tiene forma de remolino. Es el ojo que Kishirika le da a Rudeus en Wyen.",en:"Shows the possible futures of an instant. The further you look, the more futures overlap and the blurrier they get. Its pupil is swirl-shaped. It is the eye Kishirika gives Rudeus in Wyen."}},
  { id:"absorb", n:{es:"Ojo de Absorción",en:"Absorption Eye"}, who:["kishirika"],
    d:{es:"Absorbe el maná… incluido el del propio portador, lo que lo hace desventajoso para un mago.",en:"Absorbs mana… including the bearer's own, which makes it a disadvantage for a mage."}},
  { id:"allseeing", n:{es:"Ojo que Todo lo Ve",en:"All-Seeing Eye"}, img:W("1/16/MT-AN-S1-E23-GIF-01.gif/revision/latest?cb=20211220000704"), who:["kishirika"], names:["Beethove Tovetha"],
    d:{es:"Ve cualquier cosa del mundo: encuentra a personas concretas y mira dentro de los laberintos. Solo lo bloquea un maná muy denso. Kishirika lo usa para localizar a la familia de Rudeus; Beethove, para copiar libros de todo el mundo.",en:"Sees anything in the world: finds specific people and peers into labyrinths. Only very dense mana blocks it. Kishirika uses it to locate Rudeus's family; Beethove, to copy books from all over the world."}},
  { id:"void", n:{es:"Ojo del Vacío Absoluto",en:"Absolute Void Eye"}, who:["randolph"],
    d:{es:"Crea una barrera sobre una zona amplia, capaz de impedir que una multitud entre en un castillo.",en:"Creates a barrier over a wide area, able to stop a crowd from entering a castle."}},
  { id:"affection", n:{es:"Ojo del Afecto",en:"Affection Eye"}, names:["Gadalf Rangid"],
    d:{es:"Hace que la gente se enamore de su portador. Quien no lo controla lo lleva vendado.",en:"Makes people fall for its bearer. Those who can't control it keep it bandaged."}},
  { id:"trace", n:{es:"Ojo de los Rastros",en:"Trace Eye"}, who:["laplace"],
    d:{es:"El ojo sin nombre de Laplace: ve los rastros que dejan los seres vivos, distingue de quién son y permite seguirlos aunque tengan décadas.",en:"Laplace's unnamed eye: sees the traces living beings leave behind, tells whose they are and lets him follow them even if they are decades old."}}
];

/* ---------- Estilos de espada ---------- */
MT.battleAura = { es:"El aura de batalla (Tōki) es maná que recubre el cuerpo de forma inconsciente y multiplica la fuerza, la velocidad y la resistencia. Los guerreros de rango Avanzado aprenden a controlarla a voluntad y los Santos la dominan por completo. Rudeus nunca pudo usarla, por eso compensa con magia. Los tres grandes estilos se vencen en círculo: el Dios de la Espada supera al del Norte, el del Norte al del Agua y el del Agua al de la Espada.",
  en:"Battle aura (Tōki) is mana unconsciously coating the body, multiplying strength, speed and toughness. Advanced-rank warriors learn to control it at will and Saints master it completely. Rudeus could never use it, so he compensates with magic. The three great styles beat each other in a circle: Sword God beats North God, North God beats Water God and Water God beats Sword God." };
MT.swordRanks = [
  { es:"Principiante", en:"Beginner" }, { es:"Intermedio", en:"Intermediate" }, { es:"Avanzado", en:"Advanced" },
  { es:"Santo", en:"Saint" }, { es:"Rey", en:"King" }, { es:"Emperador", en:"Emperor" }, { es:"Dios", en:"God" }
];
MT.swordSchools = [
  { id:"swordgod", col:"#e8643a", sym:"flame", hq:"sanctuary",
    img:W("9/92/Sword-God-AN-S3-E01-PNG-01.png/revision/latest/scale-to-width-down/960?cb=20261101204725"),
    n:{es:"Estilo Dios de la Espada",en:"Sword God Style"}, motto:{es:"«La victoria es de quien se mueve primero.»",en:"\"Victory goes to whoever moves first.\""},
    d:{es:"Considerado el más fuerte de los tres. Todo gira en torno a golpear primero y más rápido que nadie, con tres guardias: media (la básica, que contrarresta cualquier técnica), alta (agresiva, para quien rompe la técnica del rival) y de desenvaine (defensiva, para quien lee al rival y espera el instante perfecto). Se impone al estilo del Norte, que necesita tiempo para sus trucos, pero sufre contra el del Agua.",
       en:"Considered the strongest of the three. Everything revolves around striking first and faster than anyone, with three stances: middle (the basic one, which counters any technique), high (aggressive, for those who break the opponent's technique) and draw (defensive, for those who read the opponent and wait for the perfect moment). It overwhelms the North style, which needs time for its tricks, but struggles against the Water style."},
    techniques:[
      { n:{es:"Espada de Luz",en:"Longsword of Light"}, img:W("a/ad/Eris-Longsword-of-Light-MT-AN-S3-E02-GIF-01.gif/revision/latest?cb=20260709081940"), who:["eris","ghislaine","gal_farion","orsted"],
        d:{es:"La técnica suprema: un único tajo a dos manos con toda la fuerza del cuerpo que, dominado, alcanza la velocidad de la luz y parte en dos a un enemigo con armadura pesada. Es la razón de que el estilo se considere el más fuerte. Orsted puede ejecutarla con las manos desnudas.",en:"The supreme technique: a single two-handed slash with the body's full force that, once mastered, reaches the speed of light and cuts a heavily armored foe in half. It is why the style is considered the strongest. Orsted can perform it with his bare hands."}},
      { n:{es:"Espada del Silencio",en:"Longsword of Silence"}, img:W("1/16/MT-AN-S1-E16-GIF-02.gif/revision/latest?cb=20211102000726"), who:["paul","eris"],
        d:{es:"Un tajo veloz y sin sonido que el rival no percibe hasta que ya ha recibido el golpe.",en:"A swift, soundless slash the opponent doesn't notice until the blow has already landed."}},
      { n:{es:"Contraluz",en:"Light Reversal"}, who:["eris","gal_farion"],
        d:{es:"La única contramedida técnica conocida contra la Espada de Luz: antes de que la del rival alcance su velocidad máxima, se le corta la muñeca con la propia Espada de Luz. Exige unos reflejos sobrehumanos.",en:"The only known technical counter to the Longsword of Light: before the opponent's reaches full speed, you cut their wrist with your own Longsword of Light. It demands superhuman reflexes."}},
      { n:{es:"Corte de brazo",en:"Arm Chop"}, img:W("f/f8/MT-AN-S2-E14-GIF-01.gif/revision/latest?cb=20240414182249"), who:["rudeus"],
        d:{es:"Técnica básica, el «Golpe Inicial» del estilo: se apunta al antebrazo del rival para cortarlo o, si lleva armadura, romperle el hueso y dejarlo sin arma. Los principiantes la practican cientos de miles de veces.",en:"A basic technique, the style's \"Initial Strike\": aim at the opponent's forearm to sever it or, if armored, break the bone and leave them weaponless. Beginners practice it hundreds of thousands of times."}},
      { n:{es:"Espada de la Superficie del Lago y de la Luna Creciente",en:"Lake Surface and Crescent Moon Longswords"}, who:[],
        d:{es:"Otras técnicas ofensivas del estilo, de las que apenas se conocen detalles.",en:"Other offensive techniques of the style, about which few details are known."}}
    ],
    ranks:{ 6:{es:"Solo hay un Dios de la Espada. Quien lo derrota hereda el título; si muere de otro modo, lo toma el siguiente más fuerte, así que cada sucesión es una guerra civil dentro de la escuela.",en:"There is only one Sword God. Whoever defeats him inherits the title; if he dies otherwise, the next strongest takes it, so every succession is a civil war within the school."},
            5:{es:"Se obtiene cuando dos Reyes de la Espada se baten ante el Dios de la Espada y el vencedor asciende. Los Emperadores se sitúan tras el Dios en el Espacio del Presente.",en:"Earned when two Sword Kings duel before the Sword God and the winner ascends. Emperors stand behind the God in the Space of the Present."},
            4:{es:"El Dios de la Espada concede un título especial y una espada de su colección como prueba de maestría.",en:"The Sword God grants a special title and a sword from his collection as proof of mastery."},
            3:{es:"Control total del aura de batalla y dominio de la Espada de Luz. Reciben una chaqueta de cuero oscuro con cuello de piel blanca, hecha con un monstruo que deben cazar al oeste del Santuario.",en:"Full control of battle aura and mastery of the Longsword of Light. They receive a dark leather jacket with a white fur collar, made from a monster they must hunt west of the Sanctuary."},
            2:{es:"Usan el aura de batalla de forma consciente.",en:"They use battle aura consciously."},
            1:{es:"Al menos tres años de fundamentos; cubren el cuerpo de aura con rapidez y pueden medirse con un caballero promedio.",en:"At least three years of fundamentals; they coat the body in aura quickly and can match an average knight."},
            0:{es:"Aprenden las bases, incluidos niños que aún no manejan el aura. Practican el Corte de brazo hasta la saciedad.",en:"They learn the basics, including children who can't yet use aura. They practice the Arm Chop endlessly."} },
    roster:{ 6:{who:["gal_farion","jino"]}, 5:{who:["nina"],names:["Timothy Britz","Jamel Neate"]}, 4:{who:["ghislaine","eris","ars_g"]}, 3:{names:["Enzo Moreira"]}, 2:{who:["paul"],names:["Soldat Heckler"]}, 1:{who:["rudeus","norn","luke"]} } },

  { id:"watergod", col:"#3d8fe0", sym:"drop", hq:"ars",
    img:W("8/8b/Isolte-Flow-MT-AN-S3-E02-GIF-01.gif/revision/latest?cb=20260924074146"),
    n:{es:"Estilo Dios del Agua",en:"Water God Style"}, motto:{es:"«Recibe, desvía y devuelve.»",en:"\"Receive, redirect, return.\""},
    d:{es:"Su fundador, el primer Reidar, era un espadachín harapiento que congeló el mar para inmovilizar a un Rey Dragón Marino y le cortó la cabeza de un contraataque. El estilo se basa en leer la intención asesina del rival y contraatacar; a gran nivel desvía incluso la magia. Es el preferido de caballeros y guardaespaldas, y su sede está en Ars. Vence al estilo de la Espada, pero sufre contra los trucos del Norte.",
       en:"Its founder, the first Reidar, was a ragged swordsman who froze the sea to pin down a Sea Dragon King and cut off its head with a counterattack. The style is based on reading the opponent's killing intent and countering; at high levels it even deflects magic. It is favored by knights and bodyguards, and its headquarters are in Ars. It beats the Sword style but struggles against North tricks."},
    techniques:[
      { n:{es:"Flujo (Nagare)",en:"Flow (Nagare)"}, img:W("8/8b/Isolte-Flow-MT-AN-S3-E02-GIF-01.gif/revision/latest?cb=20260924074146"), who:["isolde","orsted","gal_farion","reida"],
        d:{es:"El principio central del estilo: recibir el ataque con el arma, redirigir su fuerza y aprovechar la apertura para contraatacar. Orsted lo ejecuta con las manos desnudas.",en:"The style's core principle: receive the attack with the weapon, redirect its force and exploit the opening to counter. Orsted performs it bare-handed."}},
      { n:{es:"Contraataque del Dios del Agua",en:"Water God counter"}, img:W("4/43/MT-AN-S1-E04-GIF-01.gif/revision/latest?cb=20210416000730"), who:["paul"],
        d:{es:"Paul enseña a Rudeus cómo el estilo convierte la fuerza del rival en su propia derrota.",en:"Paul shows Rudeus how the style turns the opponent's force into their own defeat."}},
      { n:{es:"Los Cinco Secretos",en:"The Five Secret Arts"}, who:[],
        d:{es:"Cinco técnicas legadas por el primer Reidar. Hay que dominar al menos tres para heredar el título de Dios del Agua; solo el fundador dominó las cinco.",en:"Five techniques left by the first Reidar. At least three must be mastered to inherit the Water God title; only the founder mastered all five."}},
      { n:{es:"Reino de la Espada Despojadora",en:"Deprivation Sword Kingdom"}, who:["reida"],
        d:{es:"Creación de Reida que fusiona los dos Secretos más difíciles —un «sexto secreto fantasma»—. Crea un espacio tridimensional del tamaño de un gran salón en el que contraataca al instante cualquier movimiento, incluso el del maná.",en:"Reida's creation fusing the two hardest Secrets — a \"phantom sixth secret\". It creates a three-dimensional space the size of a great hall in which she instantly counters any movement, even of mana."}}
    ],
    ranks:{ 6:{es:"Un solo Dios del Agua, que debe dominar tres de los Cinco Secretos. Hereda el nombre del fundador (Reidar si es hombre, Reida Reia si es mujer) y su cónyuge debe renunciar a su apellido, por lo que algunos candidatos rechazan el título.",en:"A single Water God, who must master three of the Five Secrets. They inherit the founder's name (Reidar for men, Reida Reia for women) and their spouse must give up their family name, so some candidates refuse the title."},
            2:{es:"Usan el aura de batalla de forma consciente. Por debajo, se aprenden los fundamentos.",en:"They use battle aura consciously. Below that, the fundamentals are learned."} },
    roster:{ 6:{who:["reida","isolde"],names:["Reidar I"]}, 5:{who:["isolde","gal_farion"]}, 4:{who:["isolde"]}, 3:{who:["therese"],names:["Klein Dinoltas"]}, 0:{who:["rudeus","luke","aisha"]} } },

  { id:"northgod", col:"#9b7be0", sym:"wolf", hq:"kingdragon",
    img:W("1/1a/Auber-Hazy-Cross-MT-AN-S3-E01-GIF-01.gif/revision/latest?cb=20260731072959"),
    n:{es:"Estilo Dios del Norte",en:"North God Style"}, motto:{es:"«No hace falta aferrarse a la espada.»",en:"\"There is no need to cling to the sword.\""},
    d:{es:"Fundado por Kalman I, uno de los héroes de la Guerra de Laplace. Prioriza sobrevivir, adaptarse y ganar por encima de cualquier forma fija: aprovechar el terreno, curarse en mitad del combate, seguir luchando sin un brazo… o borracho. Cada practicante busca su propio estilo, así que hay muchas facciones con dos espadas, hachas, armas ocultas o trampas. Es el favorito de aventureros y mercenarios. Su sede está en el Reino del Rey Dragón y concede títulos con generosidad: hay casi cincuenta Reyes del Norte.",
       en:"Founded by Kalman I, one of the heroes of the Laplace War. It puts surviving, adapting and winning above any fixed form: use the terrain, heal mid-fight, keep fighting without an arm… or drunk. Each practitioner seeks their own way, so there are many factions using two swords, axes, hidden weapons or traps. It is the favorite of adventurers and mercenaries. Its headquarters are in the King Dragon Kingdom and it grants titles generously: there are nearly fifty North Kings."},
    techniques:[
      { n:{es:"Estilo del Norte Incurable",en:"Incurable North God Style"}, who:["auber","eris"],
        d:{es:"La forma legendaria que conserva las técnicas reales de Kalman I, frente al estilo extendido que solo imita su manera de vivir y luchar.",en:"The legendary form preserving Kalman I's actual techniques, as opposed to the widespread style that only imitates his way of living and fighting."}},
      { n:{es:"Forma de cuatro patas",en:"Four-Legged Form"}, img:W("7/77/MT-AN-S1-E16-GIF-01.gif/revision/latest?cb=20211101000728"), who:["paul"],
        d:{es:"Cargar a cuatro patas, como la raza bestia, para ser un blanco más pequeño y desenvainar al llegar. Paul la usa para esquivar los Cañones de piedra de Rudeus.",en:"Charge on all fours like the beast race to be a smaller target and draw on arrival. Paul uses it to dodge Rudeus's Stone Cannons."}},
      { n:{es:"Cruz brumosa",en:"Hazy Cross"}, img:W("1/1a/Auber-Hazy-Cross-MT-AN-S3-E01-GIF-01.gif/revision/latest?cb=20260731072959"), who:["auber"],
        d:{es:"Ataque descendente con dos espadas; cuando el rival las bloquea, se lanza una y se desenvaina otra para un tajo horizontal al torso desprotegido, dibujando una cruz.",en:"A downward attack with two swords; when the opponent blocks, one is thrown and another drawn for a horizontal slash to the open torso, drawing a cross."}},
      { n:{es:"Bala de lágrimas y Tinta carmesí",en:"Teardrop Bullet and Crimson Ink"}, who:["auber"],
        d:{es:"Trucos de Auber: una bolsa de especias en polvo arrojada a los ojos y bolas rojas que estallan esparciendo un adhesivo instantáneo.",en:"Auber's tricks: a bag of powdered spices thrown in the eyes and red balls that burst, spreading an instant adhesive."}},
      { n:{es:"Desplazamiento del aura",en:"Battle-aura shifting"}, who:["auber","eris"],
        d:{es:"Redistribuir el aura de batalla según la situación, por ejemplo sacrificando fuerza para ganar velocidad. Auber se la enseña a Eris.",en:"Redistribute battle aura to suit the situation, for example trading power for speed. Auber teaches it to Eris."}},
      { n:{es:"Picoteo y Tajo de la Luz de Luna",en:"Pecking and Moonlight Cleave"}, who:["alexander","sieghart"],
        d:{es:"Técnicas secretas: un contraataque que destroza el puño rival a costa de los propios dedos, y un tajo ascendente que provoca una onda de choque y dos tornados capaces de arrasar edificios.",en:"Secret techniques: a counter that crushes the opponent's fist at the cost of one's own fingers, and a rising slash that causes a shockwave and twin tornadoes able to level buildings."}},
      { n:{es:"Fractura gravitatoria",en:"Gravity Fracture"}, who:["sandor","alexander"],
        d:{es:"La técnica suprema: con la espada Kajakut suspende a los enemigos en el aire y descarga un tajo que estalla en un cráter de veinte metros, capaz de dejar inconscientes a espadachines de rango Emperador e incluso Dios.",en:"The supreme technique: with the sword Kajakut, enemies are suspended in midair and a slash explodes into a twenty-meter crater, able to knock out Emperor- and even God-rank swordsmen."}}
    ],
    ranks:{ 6:{es:"A diferencia de los otros estilos, varios pueden conservar el título a la vez: Kalman II sigue siendo «Segundo Dios del Norte» aunque Kalman III ya ocupa el puesto en los Siete Grandes Poderes. El heredero oficial toma el nombre de Kalman.",en:"Unlike the other styles, several can keep the title at once: Kalman II remains the \"Second North God\" even though Kalman III holds the Seven Great Powers seat. The official heir takes the name Kalman."},
            4:{es:"El estilo es generoso con este título: hay casi cincuenta Reyes del Norte en el mundo.",en:"The style is generous with this title: there are nearly fifty North Kings in the world."},
            2:{es:"Usan el aura de batalla de forma consciente.",en:"They use battle aura consciously."} },
    roster:{ 6:{who:["kalman1","sandor","alexander"]}, 5:{who:["randolph","atofe","auber","dohga","sieghart"]}, 4:{names:["Wii Taa","Knuckle Guard","Kalina"]}, 3:{who:["eris"],names:["Gallus Cleaner","Bese Beine"]}, 2:{who:["paul"]}, 0:{who:["rudeus"]} } }
];
})();
