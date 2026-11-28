const M={o:{n:"Olla",i:"🍲"},p:{n:"Parrilla",i:"🔥"},h:{n:"Horno",i:"♨️"},s:{n:"Sartén",i:"🍳"}};M.x={n:"Sin cocción",i:"🥗"};
const TIPO={tierno:"Tierno",medio:"Medio",duro:"Duro (cocción larga)"};
// nombre, tipo, precio (1-3), métodos según la matriz
const C=[["Abastero","medio",1,"oph"],["Asado Carnicero","duro",1,"oh"],["Asado de Tira","duro",2,"op"],["Asiento","medio",2,"ophs"],["Choclillo","medio",1,"oph"],["Entraña","tierno",2,"phs"],["Filete","tierno",3,"phs"],["Huachalomo","duro",1,"oh"],["Lomo Liso","tierno",3,"phs"],["Lomo Vetado","tierno",3,"phs"],["Osobuco Paleta","duro",1,"o"],["Osobuco de Pierna","duro",1,"o"],["Palanca","medio",1,"ophs"],["Plateada","medio",1,"oph"],["Pollo Ganso","duro",1,"o"],["Posta Negra","medio",1,"os"],["Posta Paleta","medio",2,"ophs"],["Posta Rosada","medio",1,"os"],["Punta de Paleta","medio",2,"ophs"],["Punta de Ganso","medio",2,"ophs"],["Punta Picana","medio",2,"ophs"],["Sobrecostilla","duro",1,"op"],["Tapapecho","duro",1,"o"],["Tapabarriga","duro",1,"oph"]].map(([n,t,b,m])=>({n,t,b,m}));
const T={tierno:{s:12,p:20,h:35,o:60},medio:{s:20,p:35,h:75,o:90},duro:{s:null,p:90,h:150,o:150}};
const S={
tierno:{
 s:["Sácala del refrigerador 15 min antes y sécala bien con papel.","Sartén muy caliente, 2 a 3 min por lado. Mantequilla y ajo al final.","Sal gruesa al final y reposa 3 min antes de cortar."],
 p:["Temperatura ambiente y sécala; aceite solo por fuera.","Fuego fuerte: 4 a 5 min por lado, sin pincharla.","Sal al final y reposa 4 min."],
 h:["Séllala 1 min por lado en sartén caliente.","Hornea a 200 °C unos 20 min (ideal con termómetro: 55 °C al centro).","Reposa 5 min tapada con aluminio y corta contra la fibra."],
 o:["Corte tierno: la olla lo seca. Mejor sartén o parrilla.","","" ]},
medio:{
 s:["Córtala en bifes finos (1 cm) contra la fibra y sécalos.","Sartén a fuego alto con poco aceite: 2 a 3 min por lado, sin moverlos ni apilarlos.","Sal al final y reposa 2 min."],
 p:["Córtala en bifes de 2 cm y marina 20 min (ajo, orégano, limón).","Fuego medio-alto, 7 a 8 min por lado.","Reposa 5 min y corta fino contra la fibra."],
 h:["Sella por todos lados en sartén y pásala a una fuente.","Agrega cebolla, ajo y 1/2 taza de caldo. Tapa con aluminio y hornea a 160 °C, 70 min.","Destapa los últimos 10 min para dorar. Reposa 10 min y corta."],
 o:["Sella el corte en la olla con aceite caliente, por todos lados.","Agrega cebolla, ajo, vino o caldo hasta la mitad. Tapa y fuego bajo, 80 a 90 min.","Prueba con un tenedor: debe entrar sin resistencia. Reposa 10 min."]},
duro:{
 s:["Corte duro: en sartén queda como suela. Mejor olla.","",""],
 p:["Sácalo del frío 30 min antes y salpimienta.","Parrilla con fuego bajo e indirecto, tapada, 80 a 90 min, dándolo vuelta cada 20.","Envuelve en aluminio 10 min para que se suavice y corta en trozos."],
 h:["Sella por todos lados y colócalo en fuente honda.","Cubre con caldo, vino y verduras. Tapa con aluminio y hornea a 150 °C unas 2 h 30.","Debe deshacerse con el tenedor. Reposa 10 min en su jugo."],
 o:["Sella bien por todos lados en la olla con aceite caliente.","Agrega cebolla, zanahoria, ajo y líquido hasta cubrir la mitad. Tapa y fuego mínimo, 2 a 2 h 30.","Cuando se deshace con el tenedor, destapa 10 min para reducir la salsa."]}
};
const SIDE={s:"Ensalada chilena (tomate y cebolla) o puré rápido.",p:"Pebre, papas cocidas y ensalada de lechuga.",h:"Papas al horno con romero y verduras asadas.",o:"Arroz graneado, puré o papas cocidas en el mismo jugo."};
const NOT={duro:{s:"Tiene mucho tejido conectivo: en sartén queda dura y seca.",p:"Sin cocción larga queda dura. Si lo quieres a la parrilla, elige un corte con tiempo.",h:"Sin la cocción larga que necesita, queda duro.",o:""},
 tierno:{o:"Es un corte tierno: en olla se estira y queda seco. Mejor sartén o parrilla.",s:"",p:"",h:""},
 medio:{s:"No es recomendable en sartén; mejor olla o un método lento.",p:"",h:"",o:""}};
const $=id=>document.getElementById(id);
const st={m:null,t:null,b:null,cut:null,sel:null,mode:"buscar",rsel:null,g:null};
const R=[
{n:"Asado a la parrilla",c:["Asado de Tira","Tapabarriga","Sobrecostilla"],m:"p",t:90,i:"1 kg de asado de tira, sal gruesa, carbón, pebre, ensalada chilena.",s:["Prende el carbón y espera a que tenga brasas blancas (30 min).","Salpimienta y asa a fuego medio-bajo, dando vuelta cada 15 a 20 min.","Reposa 10 min, corta y sirve con pebre y ensalada chilena."]},
{n:"Lomo a lo pobre",c:["Lomo Vetado","Lomo Liso","Filete"],m:"s",t:25,i:"Bife de lomo, 2 huevos, papas fritas, 1 cebolla en pluma, aceite, sal.",s:["Fríe las papas y la cebolla en pluma hasta que doren; reserva.","Sella el bife en sartén muy caliente, 2 a 3 min por lado; sal al final.","Fríe los huevos y arma: bife, papas, cebolla y huevo encima."]},
{n:"Bistec a lo pobre",c:["Posta Rosada","Posta Negra","Asiento","Punta Picana"],m:"s",t:25,i:"Bifes finos de 1 cm, 2 huevos, papas fritas, cebolla, ajo, sal.",s:["Corta bifes finos contra la fibra y sécalos bien.","Fríe papas y cebolla; en otra sartén, sella el bife 2 min por lado a fuego alto.","Sala al final y sirve con huevo frito encima."]},
{n:"Cazuela de vacuno",c:["Asado de Tira","Sobrecostilla","Osobuco Paleta"],m:"o",t:90,i:"Trozos de vacuno, papas, zapallo, choclo, zanahoria, arroz, cebolla, ajo, cilantro.",s:["Cocina la carne con cebolla, ajo y sal en agua a fuego medio por 60 min.","Agrega zapallo, papas, choclo, zanahoria y arroz; cocina 25 min más.","Sirve con cilantro fresco y ají al gusto."]},
{n:"Carne mechada con puré",c:["Posta Negra","Plateada","Huachalomo"],m:"o",t:150,i:"1 kg de posta, ajo, zanahoria en bastones, cebolla, vino tinto, comino, orégano, caldo.",s:["Haz cortes en la carne y rellénalos con ajo y zanahoria; sella por todos lados.","Agrega cebolla, vino, caldo y especias. Tapa y cocina a fuego bajo 2 h.","Deja reposar, corta en láminas y sirve con puré o en pan (barros luco)."]},
{n:"Carbonada",c:["Posta Rosada","Abastero","Posta Paleta"],m:"o",t:90,i:"Carne en cubos, papas, zapallo, choclo, arvejas, zanahoria, cebolla, ajo, orégano.",s:["Sofríe cebolla y ajo; sella los cubos de carne.","Agrega agua, zanahoria, papas, zapallo y choclo; cocina 60 min a fuego bajo.","Suma las arvejas los últimos 10 min y sirve con cilantro."]},
{n:"Charquicán",c:["Posta Negra","Posta Rosada"],m:"o",t:60,i:"Carne picada o en cubitos, papas, zapallo, choclo, arvejas, cebolla, ajo, merkén, huevo frito.",s:["Sofríe cebolla y ajo con merkén; agrega la carne y sella.","Añade papas y zapallo en cubos con un poco de agua; cocina tapado 30 min.","Aplasta a medias, suma choclo y arvejas, y sirve con un huevo frito."]},
{n:"Pastel de choclo",c:["Posta Paleta","Abastero","Posta Rosada"],m:"h",t:90,i:"Pino de carne, pollo, aceitunas, huevo duro, pasas, choclo molido, albahaca, azúcar flor.",s:["Prepara el pino: carne con mucha cebolla, comino y ají de color; deja enfriar.","Muele el choclo con albahaca y cocínalo hasta espesar.","Arma en pocillo: pino, pollo, aceituna, huevo y pasas; cubre con choclo, azúcar flor y hornea a 200 °C, 25 min."]},
{n:"Empanadas de pino",c:["Abastero","Posta Paleta","Posta Rosada"],m:"h",t:90,i:"Masa de empanadas, carne picada, mucha cebolla, comino, ají de color, aceituna, huevo duro, pasas.",s:["Sofríe la carne con abundante cebolla y especias; deja enfriar bien.","Rellena con pino, aceituna, huevo y pasas; cierra con repulgue.","Pinta con huevo y hornea a 200 °C por 25 min hasta dorar."]},
{n:"Plateada al horno",c:["Plateada"],m:"h",t:120,i:"1,5 kg de plateada, cebolla, ajo, vino blanco, caldo, laurel, papas.",s:["Sella la plateada por todos lados y ponla en fuente con cebolla y ajo.","Agrega vino, caldo y laurel. Tapa con aluminio y hornea a 160 °C por 1 h 30.","Destapa 15 min para dorar, reposa y sirve con papas o puré."]},
{n:"Osobuco guisado",c:["Osobuco Paleta","Osobuco de Pierna"],m:"o",t:150,i:"Rodajas de osobuco, cebolla, zanahoria, tomate, ajo, vino, caldo, laurel.",s:["Sala, enharina ligeramente y sella el osobuco en la olla.","Sofríe cebolla, zanahoria y ajo; agrega tomate, vino, caldo y laurel.","Tapa y cocina a fuego mínimo 2 a 2 h 30, hasta que se separe del hueso. Sirve con arroz o puré."]},
{n:"Churrasco",c:["Asiento","Punta Picana","Posta Rosada"],m:"s",t:15,i:"Bife fino, pan frica o marraqueta, palta, tomate, mayonesa, sal.",s:["Corta el bife muy fino (medio cm) y ábrelo bien.","Plancha o sartén muy caliente, 1 a 2 min por lado; sal al final.","Arma en pan tibio con palta, tomate y mayonesa."]},
{n:"Entraña a la parrilla",c:["Entraña"],m:"p",t:20,i:"Entraña, sal gruesa, chimichurri o pebre, limón.",s:["Sácala del frío 20 min antes; salpimienta.","Parrilla bien caliente, 4 a 5 min por lado para término medio.","Reposa 5 min, corta contra la fibra y sirve con pebre."]},
{n:"Posta al jugo con puré",c:["Posta Paleta","Punta de Ganso","Punta de Paleta"],m:"h",t:120,i:"1 kg de posta, cebolla, zanahoria, ajo, vino tinto, caldo, tomillo, papas para el puré.",s:["Sella la posta y ponla en fuente con cebolla, zanahoria y ajo.","Agrega vino, caldo y tomillo; tapa y hornea a 160 °C por 1 h 30.","Reposa, corta en láminas y baña con su jugo reducido; sirve con puré."]},
{n:"Puchero",c:["Tapapecho","Sobrecostilla","Osobuco Paleta"],m:"o",t:150,i:"Tapapecho en trozos, choclo, papas, zanahoria, zapallo, repollo, cebolla, ajo, cilantro.",s:["Cuece la carne con cebolla, ajo y sal, tapada, a fuego bajo 2 h.","Agrega zanahoria, papas, choclo en trozos y zapallo; 25 min más.","Suma el repollo los últimos 10 min y sirve con cilantro y ají."]}
];
R.forEach(r=>r.g=r.g||"Vacuno");
const mk=(n,g,c,m,t,i,s)=>R.push({n,g,c:c.split(","),m,t,i,s:s.split("|")});
mk("Cazuela de ave","Aves","Pollo,Pava","o",75,"Presas de pollo o pava, papas, zapallo, choclo, zanahoria, arroz, cilantro.","Cocina las presas con cebolla, ajo y sal en agua, 40 min.|Agrega zapallo, papas, choclo, zanahoria y arroz; 25 min más.|Sirve con cilantro fresco.");
mk("Porotos con riendas","Legumbres","Porotos,Tallarines","o",90,"Porotos remojados, tallarines gruesos (riendas), zapallo, cebolla, ajo, comino, ají de color.","Cuece los porotos remojados con cebolla y zapallo, 60 min.|Sofríe cebolla, ajo, ají de color y comino; agrégalo y suma las riendas 20 min.|Reposa 5 min y sirve con ají.");
mk("Porotos granados","Legumbres","Porotos granados,Choclo","o",60,"Porotos granados, choclo en granos, zapallo, albahaca, cebolla, ajo, ají de color.","Sofríe cebolla, ajo y ají de color; agrega los porotos y agua, 30 min.|Suma zapallo y choclo; cocina 20 min.|Termina con albahaca y sirve con ensalada chilena.");
mk("Humitas","Masas","Choclo","o",60,"Choclo molido, cebolla, albahaca, mantequilla, sal, hojas de choclo, hilo.","Sofríe la cebolla y mezcla con el choclo molido y albahaca; salpimienta.|Rellena las hojas y amarra bien en paquetes.|Cuece en olla con agua 45 min y sirve con ensalada o pebre.");
mk("Empanadas de queso","Masas","Queso","s",20,"Masa de empanada, queso mantecoso, azúcar flor, aceite.","Rellena la masa con queso y sella con tenedor.|Fríe en aceite caliente 3 min por lado hasta dorar.|Escurre y espolvorea azúcar flor.");
mk("Pastel de jaiba","Mar","Jaiba","h",40,"Carne de jaiba, cebolla, crema, pan remojado en leche, queso rallado, vino blanco, mantequilla.","Sofríe cebolla con mantequilla; agrega jaiba, vino y pan remojado.|Suma crema, cocina 5 min y reparte en pocillos.|Cubre con queso y gratina a 220 °C, 15 min.");
mk("Caldillo de congrio","Mar","Congrio","o",40,"Congrio en trozos, papas, cebolla, zanahoria, ajo, crema, vino blanco, cilantro.","Sofríe cebolla, zanahoria y ajo; agrega papas y agua, 15 min.|Añade el congrio y vino blanco; 10 min sin hervir fuerte.|Suma crema y cilantro; sirve de inmediato.");
mk("Paila marina","Mar","Mariscos","o",35,"Mariscos (choritos, almejas, machas), pescado, cebolla, ajo, ají, vino blanco, caldo, cilantro.","Sofríe cebolla y ajo; agrega vino y caldo.|Echa pescado y mariscos; cocina 8 a 10 min hasta que abran.|Sirve caliente con cilantro y limón.");
mk("Chupe de locos","Mar","Locos","h",60,"Locos cocidos, cebolla, pan remojado, leche, mantequilla, queso, ají de color.","Cuece los locos hasta tiernos y córtalos.|Sofríe cebolla y mézclala con los locos, pan remojado, leche y ají de color.|Reparte en pocillos, cubre con queso y gratina a 220 °C, 15 min.");
mk("Chupe de mariscos","Mar","Mariscos","h",45,"Mariscos cocidos, cebolla, pan remojado, leche, mantequilla, queso, vino blanco.","Sofríe cebolla en mantequilla; agrega vino y los mariscos.|Mezcla con pan remojado en leche y reparte en pocillos.|Cubre con queso y gratina a 220 °C, 15 min.");
mk("Ceviche a la chilena","Mar","Reineta,Salmón","x",30,"Reineta o salmón en cubos, limón, cebolla morada, cilantro, ají, sal, aceite.","Corta el pescado en cubos y sálalo ligeramente.|Cúbrelo con jugo de limón y deja reposar 15 min en frío.|Mezcla con cebolla, cilantro y ají; sirve de inmediato.");
mk("Machas a la parmesana","Mar","Machas","h",20,"Machas, queso parmesano, mantequilla, vino blanco, limón, pimienta.","Abre las machas al vapor y deja una valva con su carne.|Baña con vino y limón; cubre con parmesano y mantequilla.|Gratina a 220 °C unos 5 min.");
mk("Reineta a la plancha con agregado","Mar","Reineta","s",20,"Filetes de reineta, sal, limón, aceite, puré, papas cocidas o ensalada chilena.","Seca los filetes y sala; plancha caliente con poco aceite.|Cocina 3 a 4 min por lado sin moverlos.|Sirve con limón y tu agregado: puré, papas o ensalada.");
mk("Merluza frita con ensalada chilena","Mar","Merluza","s",25,"Filetes de merluza, harina, huevo, sal, aceite, tomate, cebolla, cilantro, limón.","Sala la merluza y pásala por harina y huevo batido.|Fríe en aceite caliente 3 a 4 min por lado hasta dorar.|Sirve con ensalada chilena y limón.");
mk("Curanto en olla (Pulmay)","Mar","Mariscos,Cerdo,Pollo","o",90,"Chorizo, costillar ahumado, pollo, papas, choritos, almejas, milcao, chapalele, repollo.","Arma capas en olla grande: repollo, carnes, papas y milcao.|Pon los mariscos arriba y 1 taza de agua; tapa bien.|Cocina a fuego medio 60 a 70 min y sirve con su caldo.");
mk("Milcao","Masas","Papa","s",35,"Papas ralladas, papas cocidas, chicharrones, manteca, sal, harina.","Mezcla papa rallada y cocida con chicharrones y sal.|Forma tortitas y ponlas en sartén con poca grasa.|Dora 5 min por lado a fuego medio.");
mk("Chapalele","Masas","Papa","o",40,"Papa cocida, papa rallada cruda, harina, sal.","Mezcla las papas con harina hasta formar masa.|Haz bolas aplanadas.|Cuece en agua hirviendo 15 min, hasta que suban.");
mk("Cancato de salmón","Mar","Salmón","h",30,"Filete de salmón, queso, tomate, jamón, mantequilla, aluminio.","Pon el salmón sobre aluminio con tomate, jamón y queso.|Cierra el paquete herméticamente.|Hornea a 200 °C 20 min, o a la parrilla 15 min.");
mk("Pantrucas","Masas","Osobuco Paleta,Asado de Tira","o",60,"Caldo de vacuno, harina, huevo, papas, zanahoria, cebolla, perejil.","Prepara caldo con carne, papas, cebolla y zanahoria, 45 min.|Haz masa con harina, huevo y agua; estira y corta rectángulos.|Échalos al caldo 5 a 8 min y agrega perejil.");
mk("Lentejas con longaniza","Legumbres","Lentejas,Longaniza","o",50,"Lentejas, longaniza, cebolla, zanahoria, ajo, ají de color, comino, laurel.","Sofríe cebolla, zanahoria y ajo con ají de color.|Agrega lentejas, agua y laurel; cocina 25 min.|Suma la longaniza en trozos 10 min y sirve con arroz.");
mk("Garbanzos con arroz o zapallo","Legumbres","Garbanzos","o",80,"Garbanzos remojados, zapallo o arroz, cebolla, ajo, ají de color, comino, laurel.","Cuece los garbanzos remojados con laurel, 60 min.|Sofríe cebolla, ajo, ají de color y comino, y agrégalo.|Suma zapallo en cubos (o arroz) y cocina 20 min.");
mk("Arroz con huevo frito y vienesas","Otros","Vienesas,Huevo","s",20,"Arroz graneado, huevos, vienesas, aceite, sal.","Calienta el arroz y corta las vienesas en rodajas.|Dora las vienesas en sartén 3 min.|Fríe los huevos y sirve sobre el arroz.");
mk("Tallarines con salsa boloñesa","Vacuno","Posta Rosada,Abastero","o",60,"Carne molida, tallarines, cebolla, zanahoria, ajo, tomate, orégano, vino tinto.","Sofríe cebolla, zanahoria y ajo; sella la carne molida.|Agrega tomate, vino y orégano; cocina 40 min a fuego bajo.|Cuece los tallarines al dente y mézclalos con la salsa.");
mk("Pollo arvejado","Aves","Pollo","o",60,"Presas de pollo, arvejas, zanahoria, cebolla, ajo, laurel, caldo, arroz.","Sella las presas con cebolla y ajo.|Agrega zanahoria, caldo y laurel; tapa y cocina 35 min.|Suma las arvejas 10 min y sirve con arroz.");
mk("Chorrillana","Vacuno","Lomo Vetado,Asiento,Punta Picana","s",30,"Carne en tiras, papas fritas, cebolla, huevos, ají, sal.","Fríe las papas y ponlas en una fuente.|Sella las tiras de carne con cebolla a fuego alto, 4 min.|Cubre las papas con la carne y corona con huevos fritos.");
mk("Completo italiano","Sándwich","Vienesa","o",10,"Pan de completo, vienesa, palta, tomate, mayonesa, sal.","Hierve la vienesa 5 min y entibia el pan.|Ponla en el pan y cubre con tomate picado y palta molida.|Termina con mayonesa abundante.");
mk("Sándwich Barros Luco","Sándwich","Posta Rosada,Asiento,Punta Picana","s",15,"Marraqueta o pan frica, lonjas finas de carne, queso.","Corta la carne en lonjas muy finas y sella 1 a 2 min por lado.|Agrega queso para que se derrita en la sartén.|Arma caliente en pan tibio.");
mk("Sándwich Churrasco italiano","Sándwich","Asiento,Punta Picana,Posta Rosada","s",15,"Pan frica, bife fino, palta, tomate, mayonesa.","Sella el bife fino 1 a 2 min por lado.|Calienta el pan.|Arma con palta, tomate en rodajas y mayonesa.");
mk("Sándwich Chacarero","Sándwich","Posta Rosada,Asiento,Punta Picana","s",20,"Pan, bife fino, tomate, porotos verdes, ají verde, mayonesa.","Cuece los porotos verdes 10 min y escúrrelos.|Sella el bife fino 1 a 2 min por lado.|Arma con tomate, porotos verdes, ají verde y mayo.");
mk("Sándwich Lomito completo","Sándwich","Cerdo","s",20,"Pan, lomo de cerdo, palta, tomate, chucrut, mayonesa, ají.","Sella el lomo de cerdo en lonjas, 3 min por lado.|Calienta el pan.|Arma con tomate, palta, chucrut y mayonesa.");
mk("Sopaipillas tradicionales","Masas","Zapallo","s",40,"Zapallo cocido, harina, manteca, sal, aceite.","Mezcla zapallo molido con harina, manteca y sal hasta masa suave.|Estira, corta círculos y pincha con tenedor.|Fríe en aceite caliente 1 a 2 min por lado.");
mk("Sopaipillas pasadas","Masas","Chancaca","o",50,"Sopaipillas, chancaca, canela, cáscara de naranja, clavos de olor, agua.","Calienta chancaca con agua, canela, naranja y clavos hasta hacer almíbar.|Fríe las sopaipillas aparte.|Pásalas por el almíbar tibio 1 min y sirve.");
mk("Calzones rotos","Masas","Harina","s",40,"Harina, huevo, mantequilla, azúcar, vainilla, aceite, azúcar flor.","Mezcla la masa y deja reposar 20 min.|Estira, corta tiras con un corte al centro y pasa un extremo por él.|Fríe 2 min por lado y espolvorea azúcar flor.");
mk("Pan amasado","Masas","Harina","h",120,"Harina, agua tibia, levadura, sal, azúcar, manteca derretida.","Mezcla y amasa 10 min hasta masa lisa; deja leudar 1 hora.|Forma bolitas aplanadas y reposa 20 min.|Hornea a 220 °C unos 20 min hasta dorar.");
mk("Marraqueta con palta","Otros","Palta","x",5,"Marraqueta, palta, sal, limón.","Machaca la palta con sal y limón.|Abre la marraqueta y caliéntala un poco.|Unta abundante palta.");
mk("Pebre cuchareado","Otros","Tomate","x",15,"Tomate, cebolla, cilantro, ají verde, ajo, aceite, vinagre, sal.","Pica todo muy fino.|Mezcla con aceite, vinagre y sal.|Deja reposar 15 min para que se integre.");
mk("Ensalada a la chilena","Otros","Tomate","x",10,"Tomates, cebolla, cilantro, aceite, sal, limón.","Corta la cebolla en pluma fina y déjala 5 min en agua con sal.|Corta los tomates en gajos y mezcla con la cebolla escurrida.|Aliña con aceite, sal, limón y cilantro.");
mk("Tomaticán","Otros","Tomate,Choclo","o",35,"Tomates, choclo, cebolla, ají verde, ajo, albahaca, aceite.","Sofríe cebolla, ajo y ají verde.|Agrega tomate pelado y choclo; cocina 20 min.|Suma albahaca y sirve con arroz.");
mk("Valdiviano","Vacuno","Tapapecho,Posta Negra","o",60,"Charqui o carne cocida desmenuzada, cebolla, ajo, caldo, perejil, comino.","Remoja el charqui y desmenúzalo (o usa carne ya cocida).|Sofríe cebolla y ajo; agrega carne y caldo, 30 min.|Sirve muy caliente con perejil y limón.");
mk("Guatitas a la jardinera","Vacuno","Guatitas","o",120,"Guatitas cocidas, papas, zanahoria, arvejas, cebolla, ajo, ají de color, comino.","Cuece las guatitas hasta tiernas (1 h 30) y córtalas.|Sofríe cebolla, ajo, ají de color y comino; agrega guatitas, zanahoria, papas y caldo, 20 min.|Suma las arvejas y sirve con arroz.");
mk("Mote con huesillos","Otros","Huesillos,Mote","o",50,"Mote, huesillos, azúcar, canela, cáscara de naranja, agua, hielo.","Remoja los huesillos y cuécelos con azúcar, canela y naranja, 30 min.|Cuece el mote 20 min y escúrrelo.|Sirve el mote con huesillos y su jugo helado.");
mk("Leche asada","Otros","Leche,Huevo","h",70,"Leche, huevos, azúcar, vainilla, azúcar para el caramelo.","Haz caramelo y cubre el fondo del molde.|Bate leche, huevos, azúcar y vainilla; viértelo.|Hornea a baño maría a 170 °C, 50 min, y enfría antes de servir.");
const TIMER='<div class="timer"><div class="time" id="clock"></div><div class="btns"><button class="btn" id="go">Iniciar</button><button class="btn alt" id="rs">Reiniciar</button></div></div>';
function wire(d){
  d.querySelectorAll("input").forEach(i=>i.onchange=()=>i.parentElement.classList.toggle("done",i.checked));
  paint();
  $("go").onclick=()=>{if(tm){clearInterval(tm);tm=null;$("go").textContent="Seguir";return}if(left<=0)left=total;$("go").textContent="Pausar";tm=setInterval(()=>{left--;paint();if(left<=0){clearInterval(tm);tm=null;$("go").textContent="Iniciar";beep()}},1000)};
  $("rs").onclick=()=>{clearInterval(tm);tm=null;left=total;$("go").textContent="Iniciar";paint()};
}
function recLinks(n){const l=R.map((r,i)=>[r,i]).filter(([r])=>r.c.includes(n));return l.length?`<div class="side" style="margin-top:10px"><b>Recetas con este corte:</b><div class="chips" style="margin-top:6px">${l.map(([r,i])=>`<button class="chip" onclick="goRec(${i})">${r.n}</button>`).join("")}</div></div>`:""}
function goRec(i){setTab(1);st.mode="rec";st.rsel=i;st.cut=null;st.m=null;st.t=null;$("fc").value="";render()}
const mins=(c,m)=>T[c.t][m];
const fmtT=m=>m>=60?`${Math.floor(m/60)} h${m%60?` ${m%60} min`:""}`:`${m} min`;
const $$=n=>"$".repeat(n);
function chips(el,opts,key){
  $(el).innerHTML="";
  opts.forEach(([v,l])=>{const b=document.createElement("button");b.className="chip"+(st[key]===v?" on":"");b.textContent=l;
    b.onclick=()=>{st[key]=st[key]===v?null:v;st.sel=null;render()};$(el).appendChild(b)});
}
function render(){
  chips("fm",Object.entries(M).filter(([k])=>k!=="x").map(([k,v])=>[k,v.i+" "+v.n]),"m");
  chips("ft",[[20,"Hasta 20 min"],[45,"Hasta 45 min"],[90,"Hasta 1,5 h"],[999,"Sin apuro"]],"t");
  chips("fb",[[1,"$"],[2,"$$"],[3,"$$$"]],"b");
  const res=$("results");res.innerHTML="";
  $("fg").innerHTML="";const fmode=$("fmode");fmode.innerHTML="";[["buscar","🔎 Buscador"],["rec","📖 Recetas"]].forEach(([v,l])=>{const b=document.createElement("button");b.className="chip"+(st.mode===v?" on":"");b.textContent=l;b.onclick=()=>{st.mode=v;st.sel=null;st.rsel=null;render()};fmode.appendChild(b)});
  if(st.mode==="rec"){
    chips("fg",["Vacuno","Aves","Mar","Legumbres","Sándwich","Masas","Otros"].map(g=>[g,g]),"g");
    const list=R.map((r,i)=>({r,i})).filter(({r})=>(!st.g||r.g===st.g)&&(!st.m||r.m===st.m)&&(!st.t||r.t<=st.t)&&(!st.cut||r.c.includes(st.cut)));
    $("rtitle").textContent=list.length?`${list.length} recetas chilenas`:"Sin resultados";
    if(!list.length)res.innerHTML='<div class="empty">Ninguna receta cumple eso. Prueba con otro filtro.</div>';
    list.forEach(({r,i})=>{const b=document.createElement("button");b.className="card"+(st.rsel===i?" sel":"");b.innerHTML=`<b>${r.n}</b><small>${M[r.m].i} ${M[r.m].n} · ${fmtT(r.t)}</small><span class="tag">${r.c[0]}${r.c.length>1?" +"+(r.c.length-1):""}</span>`;b.onclick=()=>{st.rsel=i;render()};res.appendChild(b)});
    detail();return;
  }
  if(st.cut){
    const c=C.find(x=>x.n===st.cut);$("rtitle").textContent=c.n+": ¿cómo cocinarlo?";
    Object.keys(M).filter(k=>k!=="x").forEach(m=>{const ok=c.m.includes(m);
      const b=document.createElement("button");b.className="card"+(ok?"":" off")+(st.sel&&st.sel.c===c.n&&st.sel.m===m?" sel":"");
      b.innerHTML=`<b>${M[m].i} ${M[m].n}</b><small>${ok?"Funciona · "+fmtT(mins(c,m)):"No recomendado"}</small>`;
      b.onclick=()=>{st.sel={c:c.n,m};render()};res.appendChild(b)});
  }else{
    let list=C.filter(c=>(!st.m||c.m.includes(st.m))&&(!st.b||c.b<=st.b));
    if(st.t)list=list.filter(c=>(st.m?[st.m]:c.m.split("")).some(m=>mins(c,m)!==null&&mins(c,m)<=st.t));
    $("rtitle").textContent=list.length?`${list.length} cortes para ti`:"Sin resultados";
    if(!list.length)res.innerHTML='<div class="empty">Nada cumple todo eso. Prueba con más tiempo u otro método.</div>';
    list.forEach(c=>{
      const ms=st.m?[st.m]:c.m.split("").filter(m=>!st.t||mins(c,m)<=st.t);
      const best=ms.reduce((a,m)=>mins(c,m)<mins(c,a)?m:a,ms[0]);
      const b=document.createElement("button");b.className="card"+(st.sel&&st.sel.c===c.n?" sel":"");
      b.innerHTML=`<b>${c.n}</b><small>${ms.map(m=>M[m].i).join(" ")} · desde ${fmtT(mins(c,best))}</small><span class="tag">${TIPO[c.t].split(" ")[0]}</span><span class="tag">${$$(c.b)}</span>`;
      b.onclick=()=>{st.sel={c:c.n,m:st.m||best};render()};res.appendChild(b)});
  }
  detail();
}
let tm=null,left=0,total=0;
function detail(){
  const d=$("detail");clearInterval(tm);tm=null;
  if(st.mode==="rec"){
    if(st.rsel==null){d.innerHTML='<div class="empty">Elige una receta para ver ingredientes, pasos y temporizador.</div>';return}
    const r=R[st.rsel];total=left=r.t*60;
    let h=`<h2>${r.n}</h2><p class="lead">${M[r.m].i} ${M[r.m].n} · ${fmtT(r.t)}<br>Cortes: ${r.c.join(", ")}</p><div class="ing"><b>Ingredientes:</b> ${r.i}</div><ol class="steps">`;
    r.s.forEach(s=>{h+=`<li><input type="checkbox"><span>${s}</span></li>`});
    d.innerHTML=h+"</ol>"+prevNote(r.c,r.m)+`<button class="btn alt" style="margin-top:10px" onclick="btGo('${r.c[0]}','${r.m==="x"?"":r.m}')">📓 Anotar cómo me quedó</button>`+TIMER;wire(d);return;
  }
  if(!st.sel){d.innerHTML='<div class="empty">Elige una opción para ver los pasos y el temporizador.</div>';return}
  const c=C.find(x=>x.n===st.sel.c),m=st.sel.m,ok=c.m.includes(m);
  const mm=mins(c,m);
  let h=`<h2>${c.n} · ${M[m].i} ${M[m].n}</h2>`;
  if(!ok){
    const alt=c.m.split("").map(x=>M[x].n).join(", ");
    d.innerHTML=h+`<div class="warn"><b>Mejor no.</b> ${NOT[c.t][m]||"Este corte no es el indicado para este método."}<br>Mejor usa: <b>${alt}</b>.</div>`;return}
  total=left=(mm||0)*60;
  h+=`<p class="lead">${M[m].n} con ${c.n}: ${fmtT(mm)} en total. Corte ${TIPO[c.t].toLowerCase()}.</p><ol class="steps">`;
  S[c.t][m].forEach((s,i)=>{h+=`<li><input type="checkbox" id="k${i}"><span>${s}</span></li>`});
  h+=`</ol><div class="side"><b>Acompáñalo con:</b> ${SIDE[m]}</div>${recLinks(c.n)}${prevNote(c.n,m)}<button class="btn alt" style="margin-top:10px" onclick="btGo('${c.n}','${m}')">📓 Anotar cómo me quedó</button>
  <div class="timer"><div class="time" id="clock"></div><div class="btns"><button class="btn" id="go">Iniciar</button><button class="btn alt" id="rs">Reiniciar</button></div></div>`;
  d.innerHTML=h;
  d.querySelectorAll("input").forEach(i=>i.onchange=()=>i.parentElement.classList.toggle("done",i.checked));
  paint();
  $("go").onclick=()=>{if(tm){clearInterval(tm);tm=null;$("go").textContent="Seguir";return}
    if(left<=0)left=total;$("go").textContent="Pausar";
    tm=setInterval(()=>{left--;paint();if(left<=0){clearInterval(tm);tm=null;$("go").textContent="Iniciar";beep()}},1000)};
  $("rs").onclick=()=>{clearInterval(tm);tm=null;left=total;$("go").textContent="Iniciar";paint()};
}
function paint(){const e=$("clock");if(!e)return;const h=Math.floor(left/3600),mi=Math.floor(left%3600/60),s=left%60;
  e.textContent=(h?h+":":"")+String(mi).padStart(2,"0")+":"+String(s).padStart(2,"0");e.className="time"+(left<=0?" end":"")}
function beep(){try{const a=new (window.AudioContext||window.webkitAudioContext)();[0,.3,.6].forEach(t=>{const o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start(a.currentTime+t);o.stop(a.currentTime+t+.18)})}catch(e){}}
const sel=$("fc");sel.innerHTML='<option value="">— ninguno —</option>'+C.map(c=>`<option>${c.n}</option>`).join("");
sel.onchange=()=>{st.cut=sel.value||null;st.sel=null;render()};
$("reset").onclick=()=>{Object.assign(st,{m:null,t:null,b:null,cut:null,sel:null,rsel:null,g:null});sel.value="";render()};
const G={"Abastero": [200, "Corte largo y rendidor. Pídelo en un trozo parejo: sirve para estofado, parrilla u horno."], "Asado Carnicero": [300, "Lleva hueso, por eso calcula más gramos. Pídelo en trozo grueso y dale tiempo."], "Asado de Tira": [350, "Costillas con hueso: parrilla lenta o cazuela. Que te lo corten en tiras de unos 2 dedos."], "Asiento": [200, "El comodín: sirve para todo. Pídelo en bifes finos para sartén o entero para el horno."], "Choclillo": [200, "Aguanta olla, parrilla y horno. Pídelo en un trozo grueso y parejo."], "Entraña": [200, "Sabrosa y rápida. Pídela limpia y córtala contra la fibra al servir."], "Filete": [180, "El más tierno y el más caro. Cocción corta: nunca lo estofes."], "Huachalomo": [250, "Jugoso, con algo de grasa. Ideal para mechada u horno lento."], "Lomo Liso": [200, "Tierno y magro. Séllalo rápido y no lo pases de punto."], "Lomo Vetado": [220, "Trae vetas de grasa que lo hacen jugoso. Brilla en parrilla y sartén."], "Osobuco Paleta": [350, "Con hueso y médula. Solo olla, y con paciencia: dos horas o más."], "Osobuco de Pierna": [350, "Con hueso y médula. Solo olla, y con paciencia: dos horas o más."], "Palanca": [300, "Económica y versátil. Pídela cortada al grosor que pide tu método."], "Plateada": [250, "Para horno u olla lenta. Queda jugosa y se corta en láminas."], "Pollo Ganso": [200, "Magro y alargado. Ideal para mechada; en sartén se seca."], "Posta Negra": [200, "Magra. Fina y rápida en sartén, o entera en olla."], "Posta Paleta": [200, "Corte parejo y muy usado: guiso, horno o bifes."], "Posta Rosada": [200, "Magra y económica. Perfecta para bistec y guisos."], "Punta de Paleta": [220, "Tierna y versátil. Entera al horno o en bifes."], "Punta de Ganso": [200, "Tierna y versátil. Muy buena entera al horno."], "Punta Picana": [220, "Jugosa y tierna. La favorita para parrilla u horno."], "Sobrecostilla": [350, "Con hueso y grasa. Cazuela o parrilla baja y lenta."], "Tapapecho": [250, "Duro y sabroso. Solo olla; no esperes un bife rápido."], "Tapabarriga": [250, "Con grasa. Rinde en olla, parrilla y horno si le das tiempo."]};
const PL=[["all","Todos"],["est","🍲 Estofado de domingo"],["ras","⚡ Asado rápido"],["hor","♨️ Para el horno"],["par","🔥 Parrilla"],["eco","$ Económicos"],["tie","✨ Los más tiernos"]];
const TEST={all:()=>true,est:c=>c.m.includes("o")&&c.t!=="tierno",ras:c=>c.m.includes("s")||(c.m.includes("p")&&c.t==="tierno"),hor:c=>c.m.includes("h"),par:c=>c.m.includes("p"),eco:c=>c.b===1,tie:c=>c.t==="tierno"};
const mz={plan:"all",q:"",sel:null,n:4};
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const kg=g=>g>=1000?(g/1000).toLocaleString("es-CL",{maximumFractionDigits:2})+" kg":g+" g";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const MK=()=>Object.keys(M).filter(k=>k!=="x");
function mzRender(){
  const pl=$("mplans");pl.innerHTML="";
  PL.forEach(([k,l])=>{const b=document.createElement("button");b.className="chip"+(mz.plan===k?" on":"");b.textContent=l;b.onclick=()=>{mz.plan=k;mzRender()};pl.appendChild(b)});
  const list=C.filter(c=>TEST[mz.plan](c)&&norm(c.n).includes(norm(mz.q)));
  $("mcount").textContent=list.length?list.length+" cortes":"";
  const g=$("mgrid");g.innerHTML=list.length?"":'<div class="empty">Ningún corte coincide.</div>';
  list.forEach(c=>{const b=document.createElement("button");b.className="card"+(mz.sel===c.n?" sel":"");
    b.innerHTML=`<b>${c.n}</b><div class="strip">${MK().map(m=>`<span class="mi${c.m.includes(m)?" on":""}" title="${M[m].n}">${M[m].i}</span>`).join("")}</div><span class="tag">${TIPO[c.t].split(" (")[0]}</span><span class="tag">${"$".repeat(c.b)}</span>`;
    b.onclick=()=>{mz.sel=c.n;mzRender();if(innerWidth<=900)$("mdetail").scrollIntoView({behavior:"smooth"})};g.appendChild(b)});
  mzDetail();
}
function mzDetail(){
  const d=$("mdetail"),c=C.find(x=>x.n===mz.sel);
  if(!c){d.innerHTML='<div class="empty">Toca un corte para ver en qué métodos brilla, cuánto comprar y un consejo clave.</div>';return}
  const [gr,tip]=G[c.n];
  const rs=R.map((r,i)=>[r,i]).filter(([r])=>r.c.includes(c.n));
  const rh=rs.length?rs.map(([r,i])=>`<button class="rec" onclick="goRec(${i})"><b>${esc(r.n)}</b><span>${M[r.m].i} ${fmtT(r.t)}</span></button>`).join(""):'<p class="mut">Sin receta específica. Úsalo en una Carbonada o una Cazuela de vacuno.</p>';
  const tiles=MK().map(m=>{const ok=c.m.includes(m);return `<div class="tile ${ok?"on":"off"}"><b>${M[m].i} ${M[m].n}</b><small>${ok?"Brilla · "+fmtT(T[c.t][m]):"No recomendado"}</small></div>`}).join("");
  d.innerHTML=`<h2>${c.n}</h2><span class="tag" style="margin-top:0">${TIPO[c.t]}</span><span class="tag" style="margin-top:0">${"$".repeat(c.b)} referencial</span>
  <h3>En qué métodos brilla</h3><div class="tiles">${tiles}</div>
  <h3>Cuánto comprar</h3><div class="big">${kg(gr*mz.n)}</div>
  <div class="step"><button onclick="mzPp(-1)" aria-label="Menos">−</button><span><b>${mz.n}</b> ${mz.n===1?"persona":"personas"}</span><button onclick="mzPp(1)" aria-label="Más">+</button></div>
  <p class="mut">Aprox. ${gr} g por persona, en crudo${gr>=300?" (incluye el hueso)":""}.</p>
  <h3>Tip del carnicero</h3><div class="tip">${tip}</div>
  <h3>Recetas con este corte</h3>${rh}${prevNote(c.n,null)}
  <button class="btn alt" style="margin-top:12px" onclick="btGo('${c.n}','')">📓 Anotar cómo me quedó</button>`;
}
function mzPp(x){mz.n=Math.min(30,Math.max(1,mz.n+x));mzDetail()}
$("mq").oninput=e=>{mz.q=e.target.value;mzRender()};
let bt=[];try{bt=JSON.parse(localStorage.getItem("bitacora_v1")||"[]")}catch(e){}
const bs={m:"",r:0,ph:null,f:""};
function btStore(){try{localStorage.setItem("bitacora_v1",JSON.stringify(bt));return true}catch(e){return false}}
const fdate=ts=>new Date(ts).toLocaleDateString("es-CL");
const stars=n=>"★".repeat(n)+"☆".repeat(5-n);
const bmsg=t=>{$("bmsg").textContent=t};
function prevNote(cuts,m){
  cuts=[].concat(cuts);
  const a=bt.find(e=>cuts.includes(e.cut)&&(!m||e.m===m))||bt.find(e=>cuts.includes(e.cut));
  if(!a)return "";
  return `<div class="btbox">📓 <b>Tu nota anterior</b> · ${fdate(a.ts)}<br>${esc(a.cut)}${a.m?" en "+M[a.m].n:""}${a.min?", "+fmtT(+a.min):""}: ${esc(a.note||"sin nota")} ${a.r?stars(a.r):""}</div>`;
}
function btHint(){
  const c=$("bc").value,m=bs.m;let h="";
  const line=(e,l)=>`<div class="btbox">📓 <b>${l}</b> · ${fdate(e.ts)}<br>${esc(e.cut)} en ${M[e.m].n}: ${esc(e.note||"sin nota")} ${e.r?stars(e.r):""}</div>`;
  const a=c&&m&&bt.find(e=>e.cut===c&&e.m===m);
  if(a)h+=line(a,"Tu última vez con este corte y método");
  else{const b=c&&bt.find(e=>e.cut===c);if(b)h+=line(b,"Tu última vez con este corte");
    const d=m&&bt.find(e=>e.m===m);if(d)h+=line(d,"Tu última vez con este método")}
  $("bhint").innerHTML=h;
}
function btForm(){
  const bm=$("bm");bm.innerHTML="";
  MK().forEach(k=>{const b=document.createElement("button");b.className="chip"+(bs.m===k?" on":"");b.textContent=M[k].i+" "+M[k].n;b.onclick=()=>{bs.m=bs.m===k?"":k;btForm()};bm.appendChild(b)});
  const st5=$("bstar");st5.innerHTML="";
  for(let i=1;i<=5;i++){const b=document.createElement("button");b.className="chip"+(bs.r>=i?" on":"");b.textContent="★";b.setAttribute("aria-label",i+" de 5");b.onclick=()=>{bs.r=bs.r===i?0:i;btForm()};st5.appendChild(b)}
  btHint();
}
function btRender(){
  btForm();
  const ff=$("bfilt");ff.innerHTML="";
  const cuts=[...new Set(bt.map(e=>e.cut))];
  if(bs.f&&!cuts.includes(bs.f))bs.f="";
  if(cuts.length>1)["",...cuts].forEach(c=>{const b=document.createElement("button");b.className="chip"+(bs.f===c?" on":"");b.textContent=c||"Todos";b.onclick=()=>{bs.f=c;btRender()};ff.appendChild(b)});
  const L=$("blist");L.innerHTML="";
  const list=bt.filter(e=>!bs.f||e.cut===bs.f);
  if(!list.length){L.innerHTML='<div class="empty">Aún no hay notas. Después de comer, anota cómo te quedó.</div>';return}
  list.forEach(e=>{
    const row=document.createElement("div");row.className="ent";
    if(e.ph){const im=document.createElement("img");im.src=e.ph;im.alt="";row.appendChild(im)}
    const box=document.createElement("div");
    const t=document.createElement("b");t.textContent=`${e.cut} · ${M[e.m].i} ${M[e.m].n}${e.min?" · "+fmtT(+e.min):""}${e.pe?" · "+e.pe+" pers.":""}`;
    const s=document.createElement("div");s.className="mut";s.textContent=fdate(e.ts)+(e.r?"  "+stars(e.r):"");
    const n=document.createElement("div");n.textContent=e.note||"";
    const x=document.createElement("button");x.className="x";x.textContent="Borrar";
    x.onclick=()=>{if(x.dataset.ok){bt=bt.filter(z=>z.id!==e.id);btStore();btRender()}else{x.dataset.ok=1;x.textContent="¿Seguro? Toca otra vez"}};
    box.append(t,s,n,x);row.appendChild(box);L.appendChild(row)});
}
function btGo(cut,m){$("bc").value=cut;if(m)bs.m=m;setTab(3)}
function btImg(file){return new Promise(res=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const k=Math.min(1,600/Math.max(im.width,im.height)),c=document.createElement("canvas");c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);c.getContext("2d").drawImage(im,0,0,c.width,c.height);res(c.toDataURL("image/jpeg",.7))};im.onerror=()=>res(null);im.src=r.result};r.onerror=()=>res(null);r.readAsDataURL(file)})}
$("bc").innerHTML='<option value="">— elige un corte —</option>'+C.map(c=>`<option>${c.n}</option>`).join("");
$("bc").onchange=btHint;
$("bph").onchange=async e=>{const f=e.target.files[0];bs.ph=f?await btImg(f):null;const p=$("bprev");p.hidden=!bs.ph;if(bs.ph)p.src=bs.ph};
$("bsave").onclick=()=>{
  const cut=$("bc").value;if(!cut||!bs.m){bmsg("Elige un corte y un método.");return}
  const e={id:Date.now(),ts:Date.now(),cut,m:bs.m,min:$("bmin").value,pe:$("bpe").value,r:bs.r,note:$("bnote").value.trim(),ph:bs.ph};
  bt.unshift(e);
  if(btStore())bmsg("¡Guardado!");
  else{e.ph=null;if(btStore())bmsg("Guardé sin la foto: no había espacio.");else{bt.shift();bmsg("No pude guardar: el navegador bloquea el almacenamiento.");return}}
  $("bmin").value="";$("bpe").value="";$("bnote").value="";$("bph").value="";$("bprev").hidden=true;bs.ph=null;bs.r=0;bs.m="";$("bc").value="";
  btRender();
};
const TABS=["🍳 Salva el Almuerzo","🏷️ Traductor del Mesón","📓 Bitácora"];
function setTab(n){
  ["v1","v2","v3"].forEach((v,i)=>{$(v).hidden=i!==n-1});
  const t=$("tabs");t.innerHTML="";
  TABS.forEach((l,i)=>{const b=document.createElement("button");b.className="chip"+(i===n-1?" on":"");b.textContent=l;b.onclick=()=>setTab(i+1);t.appendChild(b)});
  if(n===2)mzRender();if(n===3)btRender();
}
render();setTab(1);
