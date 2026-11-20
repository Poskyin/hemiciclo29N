/* ===== Datos de la plataforma (actualizados el 20 de noviembre de 2026) ===== */
const UPDATED = "20 de noviembre de 2026";
const ELECTION_DATE = "2026-11-29T09:00:00+01:00";

/* Orden de izquierda a derecha para el hemiciclo */
const SEAT_ORDER = ["POD","AA","UPC","CFV","FA","BILDU","BNG","ERC","PSOE","PNV","CC","JUNTS","UPN","PP","SALF","VOX"];

const PARTIES = {
  PP:   {name:"Partido Popular", short:"PP", color:"#1F6FC5", leader:"Alberto Núñez Feijóo", role:"Candidato y cabeza de lista por Madrid (lema: «Por fin»)", r23:[33.06,137], scope:"Toda España"},
  PSOE: {name:"PSOE", short:"PSOE", color:"#E0251B", leader:"Pedro Sánchez", role:"Candidato (proclamado el 17 oct.) y presidente del Gobierno", r23:[31.68,121], scope:"Toda España"},
  VOX:  {name:"Vox", short:"Vox", color:"#5BB12F", leader:"Santiago Abascal", role:"Candidato a la Presidencia", r23:[12.38,33], scope:"Toda España"},
  FA:   {name:"Frente Amplio (Sumar)", short:"Sumar/FA", color:"#E0306E", leader:"Ada Colau", role:"Candidata a la Presidencia y cabeza de lista por Barcelona", r23:[12.33,31], scope:"44 de las 52 circunscripciones", note:"Coalición de IU, Movimiento Sumar, Comuns, Más Madrid, CHA y otros. No se presenta en la C. Valenciana (allí va Compromís-Front Valencià), Teruel, Ceuta ni Melilla, y en Canarias va dentro de Unidad del Pueblo Canario. El resultado de 2023 es el de Sumar, que entonces incluía a Podemos y Compromís."},
  POD:  {name:"Podemos", short:"Podemos", color:"#6E3A8E", leader:"Irene Montero", role:"Candidata y cabeza de lista por Madrid (primarias, 90%)", r23:null, scope:"41 de las 52 circunscripciones", note:"En 2023 concurrió dentro de Sumar. No se presenta en Cataluña (apoya a ERC) ni en Melilla; en la C. Valenciana va en Compromís-Front Valencià, en Canarias en Unidad del Pueblo Canario y en Baleares en Ara MÉS-Front Ampli."},
  SALF: {name:"Se Acabó La Fiesta", short:"SALF", color:"#8A6A4B", leader:"Alvise Pérez", role:"Fundador y cabeza de lista por Madrid", r23:null, scope:"46 de las 52 circunscripciones", note:"No se presentó en 2023. Europeas 2024: 4,6% y 3 escaños. No presenta lista en Bizkaia, Gipuzkoa, Cantabria, Ciudad Real, Girona ni Lleida."},
  ERC:  {name:"Esquerra Republicana", short:"ERC", color:"#F2A900", leader:"Gabriel Rufián", role:"Cabeza de lista por Barcelona; Podemos apoya sus listas en Cataluña", r23:[1.89,7], scope:"Cataluña"},
  JUNTS:{name:"Junts per Catalunya", short:"Junts", color:"#1FB5A6", leader:"Míriam Nogueras", role:"Cabeza de lista por Barcelona", r23:[1.60,7], scope:"Cataluña"},
  BILDU:{name:"EH Bildu", short:"Bildu", color:"#9DB82A", leader:"Oskar Matute", role:"Cabeza de lista por Bizkaia (Mertxe Aizpurua no repite)", r23:[1.36,6], scope:"País Vasco y Navarra"},
  PNV:  {name:"PNV", short:"PNV", color:"#2F7A43", leader:"Maribel Vaquero", role:"Portavoz en el Congreso y cabeza de lista por Gipuzkoa", r23:[1.12,5], scope:"País Vasco"},
  BNG:  {name:"BNG", short:"BNG", color:"#6FB3E0", leader:"Néstor Rego", role:"Diputado y cabeza de lista en 2023", r23:[0.62,1], scope:"Galicia"},
  CC:   {name:"Coalición Canaria", short:"CC", color:"#E8C100", leader:"Cristina Valido", role:"Diputada y cabeza de lista en 2023", r23:[0.47,1], scope:"Canarias", note:"Se presenta como Coalición Canarias-Municipalistas Primero."},
  UPN:  {name:"UPN", short:"UPN", color:"#4F6FD8", leader:"Alberto Catalán", role:"Diputado en 2023", r23:[0.21,1], scope:"Navarra"},
  AA:   {name:"Adelante Andalucía", short:"AA", color:"#3BA67A", leader:"José Ignacio García", role:"Portavoz; lista propia en las 8 provincias andaluzas", r23:null, scope:"Andalucía"},
  CFV:  {name:"Compromís-Front Valencià", short:"Compromís", color:"#E8730C", leader:"Àgueda Micó", role:"Cabeza de lista por Valencia", r23:null, scope:"C. Valenciana", note:"Coalición de Compromís, Podemos, EUPV (IU) y ERPV. En 2023 Compromís fue dentro de Sumar."},
  UPC:  {name:"Unidad del Pueblo Canario", short:"UPC", color:"#0E7FA6", leader:"Luis Campos", role:"Cabeza de lista por Las Palmas (Marisol Collado, por S. C. de Tenerife). Coalición de NC-Bloque Canarista, Podemos, IU y Sumar", r23:null, scope:"Canarias"},
  D21:  {name:"Democracia21", short:"D21", color:"#6B5CA5", leader:"Miriam González", role:"Candidata; solo Madrid y Barcelona", r23:null, scope:"Madrid y Barcelona"},
  ASG:  {name:"Agrupación Socialista Gomera", short:"ASG", color:"#5E4FA2", leader:"Yaiza Castilla", role:"Candidata al Senado por La Gomera", r23:null, scope:"La Gomera"},
  AHI:  {name:"Agrupación Herreña Independiente", short:"AHI", color:"#4C9F38", leader:"Javier Armas", role:"Senador y candidato por El Hierro", r23:null, scope:"El Hierro"},
  GBAI: {name:"Geroa Bai", short:"Geroa Bai", color:"#B5476B", leader:"Uxue Barkos", role:"Senadora autonómica", r23:null, scope:"Navarra"},
  AC:   {name:"Aliança Catalana", short:"AC", color:"#2B4466", leader:"Sílvia Orriols", role:"Líder; no se presenta al 29-N", r23:null, scope:"Cataluña"}
};
const MAIN6 = ["PP","PSOE","VOX","FA","POD","SALF"];
const MINORS = ["ERC","JUNTS","BILDU","PNV","BNG","CC","UPN","AA"];
const DERIVED = ["CFV","UPC"]; // sin control propio: heredan el voto estimado de FA y Podemos en su comunidad
const OTHER_P = ["AA","D21","AC"];
const ALL_ORDER = ["POD","AA","UPC","CFV","FA","BILDU","BNG","ERC","PSOE","ASG","AHI","PNV","GBAI","CC","JUNTS","UPN","PP","SALF","VOX"];

/* ---------- Programas y documentos programáticos ----------
   Cada partido tiene varios documentos (docs). kind: "2026" precampaña (2025-2026), "doc" documento de partido reciente, "2023" programa electoral 23-J, "otro" otros documentos.
   A 20 de noviembre de 2026 han publicado programa todos los partidos con grupo en el Congreso, además de Podemos y SALF. */
const PROGRAMS = {
  PP: {
    pitch:"Programa «La reconstrucción nacional» (10 nov.): 249 medidas en cuatro bloques (administración y seguridad, regeneración democrática, modelo territorial y políticas económicas y sociales). Un millón de viviendas, rebajas fiscales para jóvenes y autónomos, autoridad única de inmigración, recuperar la sedición y derogar la amnistía. Antes firmó un «Contrato con España» de quince compromisos.",
    docs:[
      {kind:"2026", label:"Programa 29-N", title:"La reconstrucción nacional", date:"10 nov. 2026", url:"https://www.democrata.es/uploads/s1/35/09/79/8/la-reconstruccion-nacional.pdf", more:[["Resumen del programa (Demócrata)","https://www.democrata.es/en/general-elections-spain/pp-election-manifesto-for-29n-read-here-feijoo-249-proposals/"],["Presentación de Feijóo (Infobae)","https://www.infobae.com/espana/2026/11/10/el-pp-presenta-su-programa-electoral-para-concurrir-al-29-n-el-proyecto-no-tiene-unicornios-dice-la-verdad/"]], sections:[
        {topic:"El documento", items:["82 páginas y 249 medidas numeradas. Ocho (las 83, 109, 132, 164, 167, 173, 200 y 210) se anunciarán durante la campaña.","No incluye memoria económica: no calcula el coste de las rebajas de impuestos ni de las inversiones.","Primeros 100 días: auditoría del gasto, reforma de RTVE y EFE y suspender el calendario de cierre de las nucleares."]},
        {topic:"Vivienda", items:["Un millón de viviendas en la legislatura; derogar la Ley de Vivienda, con las zonas tensionadas y los índices de precios.","Licencias resueltas en tres meses, con silencio positivo.","IVA del 4% (ahora 10%) en la primera vivienda para menores de 40 años y avales públicos de hasta el 20% del valor para la entrada.","«Hucha Hogar Joven»: aportaciones de hasta 2.000 € al año con deducción del 20%. Ventajas fiscales a caseros que renueven con subidas por debajo del IPC.","Desalojo de okupas en 48 horas."]},
        {topic:"Impuestos y trabajo", items:["Deflactar el IRPF; salario mínimo exento de IRPF; IRPF rebajado para jóvenes de 18 a 35 años durante cuatro declaraciones (100%, 75%, 50% y 25%).","IVA del 0% en alimentos básicos (también carne, pescado y conservas) mientras dure la crisis de precios.","Autónomos: cuota cero el primer año, sin declarar IVA hasta 85.000 € de facturación y bonificación del 100% de la cotización del primer empleado.","Quitar el impuesto del 7% a la generación eléctrica."]},
        {topic:"Inmigración", items:["Autoridad única de inmigración; identificar en siete días a quien entra de forma irregular.","Prohibir por ley las regularizaciones masivas; visados por puntos y cuotas ligadas a la cooperación en devoluciones.","Rechazo en frontera de quienes entran a nado en Ceuta y Melilla.","Español y Constitución para renovar la residencia; expulsión como regla para ciertos delitos graves; prohibir el burka y el niqab en espacios públicos; pérdida de la nacionalidad adquirida por delitos graves."]},
        {topic:"Instituciones y justicia", items:["Recuperar los delitos de sedición y de convocatoria de referéndum ilegal; derogar la Ley de Amnistía y aprobar una ley de indulto que excluya corrupción y terrorismo.","Los jueces elegirían a los 12 vocales judiciales del CGPJ; cinco años de espera para jueces y fiscales que hayan tenido cargos políticos.","Fiscal general con un único mandato de cinco años.","Dos prórrogas presupuestarias seguidas obligarían a disolver las Cortes.","Auditar el CIS y reformar RTVE y EFE."]},
        {topic:"Pensiones, sanidad y educación", items:["Pensiones con el IPC; el Estado pagaría el 50% de la dependencia.","4.500 médicos más de atención primaria y una ley nacional de cuidados paliativos.","0–3 años gratis al final de la legislatura; sustituir la LOMLOE; PAU común en toda España.","Prohibir las redes sociales a menores de 14 años."]},
        {topic:"Energía, territorio y otros", items:["Anular el calendario de cierre de Almaraz, Ascó, Vandellós, Cofrentes y Trillo.","Plan de infraestructuras de más de 300.000 millones en 15 años; revisar más de 1.000 limitaciones temporales de velocidad en el tren; Pacto Nacional del Agua de hasta 40.000 millones.","Nueva financiación autonómica en el Consejo de Política Fiscal y Financiera, sin acuerdos bilaterales.","Revisar la ley trans y derogar la Ley de Memoria Democrática."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Vivienda y pacto del Senado", date:"24–26 oct. 2026", url:"https://www.vozpopuli.com/espana/politica/feijoo-elevara-la-vivienda-a-una-vicepresidencia-estrategica-y-nombrara-un-mando-unico-si-gobierna.html", more:[["Acuerdo PP–Vox para el Senado (El Español)","https://www.elespanol.com/espana/politica/20261026/pp-vox-llegan-acuerdo-listas-senado-abascal-retiran-provincias-feijoo/1003744434759_0.html"]], sections:[{topic:"Vivienda (26 oct.)", items:["La vivienda dependería de una vicepresidencia transversal, con un «mando único» que coordine a todos los ministerios.","Un millón de viviendas en la legislatura; la primera Conferencia de Presidentes trataría la vivienda, con la FEMP.","En los primeros 100 días: nueva ley del suelo (silencio positivo a los 90 días en algunos trámites), ley antiokupación con desalojo en 48 horas y reforma de la Ley de Propiedad Horizontal.","Menores de 40: avales públicos de hasta el 100% del precio, impuestos de la primera vivienda un 60% más bajos y una «Hucha Hogar Joven» con ventajas fiscales.","Deducciones para caseros e inquilinos que prorroguen el contrato hasta tres años con subidas por debajo del IPC, y suelo público para viviendas hasta un 30% más baratas."]},{topic:"Senado (26 oct.)", items:["Acuerdo con Vox: el PP no se presenta en Gipuzkoa, Girona y Tarragona, e incluye a un independiente propuesto por Vox en Cádiz, Valencia, Castellón, Baleares y Canarias, donde Vox no presenta lista."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Entrevista en la SER y alianzas", date:"17–23 oct. 2026", url:"https://diariodeavisos.elespanol.com/2026/10/feijoo-reforma-eutanasia-subida-salario-minimo/", more:[["Novedades del 23 oct. (Diario de Pontevedra)","https://www.diariodepontevedra.es/articulo/espana/carrera-29-n-directo/202610230930261473449.html"],["Foro Asturias apoya al PP (Moncloa.com)","https://www.moncloa.com/2026/10/17/foro-asturias-apoyo-pp-29n-3450227/"],["PP y Vox negocian el Senado (EFE)","https://www.diaridetarragona.com/espana/273541/pp-negocia-vox-listas-senado-seria-error-dejar-control-sanchismo.html"]], sections:[
        {topic:"Entrevista en la SER (23 oct.)", items:["Reformar la ley de eutanasia para dar más peso a los médicos y revisar los procedimientos en trámite.","Reabrir el debate para que los padres participen en la decisión de abortar de las menores de 16 y 17 años, y ayudas a las mujeres con dificultades económicas que quieran seguir con el embarazo.","No mantendrá el Ministerio de Igualdad como ministerio propio: sus competencias pasarían a otro.","Mantener la subida de las pensiones con el IPC y reactivar el Pacto de Toledo.","Salario mínimo: no concreta subida; lo pactaría con sindicatos y empresarios.","No descarta gobernar con Vox si hace falta para completar una mayoría."]},
        {topic:"Senado", items:["Feijóo: «sería lógico» que Vox no se presente al Senado donde no tendría senadores. Cuca Gamarra dice que las conversaciones «avanzan bien», pero no hay acuerdo cerrado."]},
        {topic:"Alianzas y listas", items:["Foro Asturias apoya las listas del PP el 29-N, sin coalición (17 oct.). Ángela Pumariega encabeza la lista por Asturias.","Ester Muñoz promete «todos los medios del Estado» para acelerar las devoluciones de inmigrantes en situación irregular."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Lista por Madrid y debates", date:"22 oct. 2026", url:"https://www.democrata.es/politica/feijoo-situa-a-alvarez-de-toledo-como-su-numero-dos-por-madrid-al-congreso/", more:[["El PP rechaza el debate a cuatro en RTVE (COPE)","https://www.cope.es/actualidad/espana/noticias/pp-rechaza-oferta-debate-electoral-cuatro-rtve-acusa-psoe-intento-boicot-cadenas-privadas-20261022_3461080.html"],["Negociación con Vox para el Senado (Moncloa.com)","https://www.moncloa.com/2026/10/22/pacto-pp-vox-senado-listas-3453557"]], sections:[
        {topic:"Listas", items:["Feijóo encabeza Madrid, con Cayetana Álvarez de Toledo de número dos y Borja Sémper de número tres. Alberto Nadal también va en la lista.","Pilar Miranda encabeza Huelva."]},
        {topic:"Debates", items:["Acepta el cara a cara con Sánchez el 16 de noviembre, pero en Mediaset, y un debate a cuatro en Atresmedia. Rechaza el debate a cuatro de RTVE y acusa al PSOE de querer «boicotear» a las cadenas privadas."]},
        {topic:"Senado", items:["Miguel Tellado negocia con Vox (Montse Lluís) cómo no dividir el voto de la derecha. Se habla de que Vox no se presente en una veintena de provincias; no hay acuerdo firmado y podría anunciarse el 26 de octubre."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"«Contrato con España» y cabezas de lista", date:"19–21 oct. 2026", url:"https://www.elespanol.com/espana/politica/20261019/compromisos-feijoo-contrato-espana-garantizar-pensiones-ordenar-inmigracion/1003744426020_0.html", more:[["Cabezas de lista del PP (Libertad Digital, 19 oct.)","https://www.libertaddigital.com/espana/politica/2026-10-19/el-pp-desvela-parte-de-sus-cabezas-de-lista-del-29-n-tellado-por-la-coruna-ester-por-leon-y-alicia-garcia-por-avila-7478625/"],["Feijóo confirma la negociación con Vox para el Senado (RTVC, 20 oct.)","https://rtvc.es/el-pp-negocia-con-vox-las-listas-del-senado-20-octubre-2026/"],["Pensiones: lo que han dicho PP y Vox (Qué!, 19 oct.)","https://www.que.es/2026/10/19/recortes-pensiones-pp-vox-29n/"]], sections:[
        {topic:"«Contrato con España» (Madrid, 19 oct.)", items:["Quince compromisos firmados por Feijóo en el Espacio Larra. Los únicos con cifra: un millón de viviendas y pensiones revalorizadas con el IPC.","Pensiones actuales y futuras garantizadas, dentro del Pacto de Toledo.","Bajar impuestos y revisar «más de cien» subidas fiscales; subir el salario medio (sin cifra).","Ordenar la inmigración («España decide quién entra, cómo y para qué»), más seguridad, más médicos, una educación «más exigente», trenes e infraestructuras hídricas."]},
        {topic:"Listas", items:["Cabezas de lista conocidos: Miguel Tellado (A Coruña), Ester Muñoz (León), Cuca Gamarra (La Rioja), Elías Bendodo (Málaga), Juan Bravo (Sevilla), Carmen Fúnez (Ciudad Real), Xavier García Albiol (Barcelona) y Jon Echeverría (Gipuzkoa). La lista por Madrid aún no se ha anunciado.","Feijóo confirma conversaciones con Vox para el Senado y pide «discreción»."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Anuncios de precampaña", date:"7–18 oct. 2026", url:"https://www.elprogreso.es/articulo/espana/directo-carrera-29-n/202610171251242006667.html", more:[["Propuestas económicas de PP y Vox (Moncloa.com, 16 oct.)","https://www.moncloa.com/2026/10/16/propuestas-economicas-vox-pp-29n-3449552/"],["Ezcurra y Muñoz (elDiario.es, 7 oct.)","https://www.eldiario.es/politica/ultima-hora-actualidad-politica-directo_6_13567873_1125658.html"],["Listas del PP (EFE/Infobae, 14 oct.)","https://www.infobae.com/espana/agencias/2026/10/14/el-pp-apuesta-por-la-discrecion-y-apurara-hasta-el-final-para-comunicar-sus-listas-del-29n/"]], sections:[
        {topic:"Vivienda y seguridad", items:["Ley antiokupación para echar a los okupas en 48 horas, que redactará Xavier García Albiol, cabeza de lista por Barcelona (17–18 oct.).","«Tolerancia cero» con la delincuencia y la reincidencia."]},
        {topic:"Trabajo", items:["Ampliar el límite de horas extraordinarias.","Que las mutuas puedan dar altas médicas."]},
        {topic:"Campaña", items:["Alma Ezcurra redacta el programa; Ester Muñoz es la portavoz de campaña y Miguel Tellado la dirige.","Lema «Por fin». Feijóo promete un «cambio sereno, pero contundente» y dejar el Estado de bienestar «más fuerte».","El PP apurará hasta el 26 de octubre para anunciar sus listas."]}
      ]},
      {kind:"2026", label:"Precampaña 2026", title:"Propuestas anunciadas en 2025 y 2026", date:"oct. 2025 – sep. 2026", url:"https://www.idealista.com/news/inmobiliario/vivienda/2026/09/28/916106-el-pp-propone-acabar-con-las-zonas-tensionadas-y-avales-de-hasta-el-100-para-la", sections:[
        {topic:"Vivienda", items:[
          "Crear las condiciones para construir 1 millón de viviendas en 4 años y liberalizar suelo en el primer Consejo de Ministros.",
          "Rebaja de hasta el 60% en los impuestos de compra para jóvenes: IVA e ITP del 10% al 4%, IRPF bonificado los primeros 4 años de trabajo y donaciones de padres a hijos para vivienda sin tributar (ahorro estimado por el PP: 21.000–26.000 €).",
          "Avales públicos del 95% o 100% para que los jóvenes paguen la entrada.",
          "Derogar la Ley de Vivienda de 2023 y eliminar las zonas tensionadas; ley antiokupación con desalojo en 24–48 h.",
          "Silencio administrativo positivo para licencias y vincular la financiación autonómica a las viviendas que construya cada comunidad."]},
        {topic:"Inmigración", items:[
          "Plan Nacional de Inmigración (oct. 2025): una autoridad estatal única para la política migratoria.",
          "Visado por puntos (formación, idioma, integración; la hispanidad suma) y visado temporal ligado al contrato de trabajo.",
          "Cuotas anuales para países que cooperen en repatriaciones; fin de las regularizaciones generalizadas y un régimen transitorio por puntos para quienes ya están en España.",
          "Pérdida de la residencia por delitos graves, ayudas ligadas a la búsqueda activa de empleo, nacionalidad más exigente y pruebas de edad de menores en 72 h."]},
        {topic:"Economía", items:[
          "Movilizar hasta 300.000 millones de euros en infraestructuras (julio de 2026).",
          "Decálogo económico de septiembre de 2026 centrado en vivienda, rebajas fiscales y menos trámites."]}
      ]},
      {kind:"doc", label:"Congreso del PP 2025", title:"XXI Congreso Nacional: compromisos de Feijóo en la clausura", date:"6 jul. 2025", url:"https://s1.elespanol.com/2025/07/06/actualidad/250706_Discurso_Feijoo_clausura_XXI_Congreso_Nacional_PP.pdf", sections:[
        {topic:"Instituciones", items:[
          "Plan de Regeneración Democrática con contrapesos al poder.",
          "Elegir a los responsables de organismos del Estado por mérito, sin cargos políticos en los cinco años anteriores.",
          "Reformar las leyes del CGPJ, del Tribunal Constitucional y de la Fiscalía General.",
          "Auditar el gasto del Gobierno y publicar los resultados.",
          "Presentar Presupuestos cada año y convocar elecciones si no se aprueban."]},
        {topic:"Impuestos y empleo", items:[
          "Revisar las 97 subidas de impuestos de los últimos años y bajarlos.",
          "Menos burocracia para autónomos y pequeño comercio.",
          "Subir el salario mínimo con acuerdo de sindicatos y empresas, y elevar el salario medio.",
          "Que el subsidio no compita con el empleo."]},
        {topic:"Servicios públicos", items:[
          "Plan de vivienda en el primer Consejo de Ministros.",
          "Afrontar la falta de médicos y cumplir y financiar la ley ELA.",
          "Plan Nacional del Agua.",
          "Garantizar la actualización de las pensiones y su viabilidad."]},
        {topic:"Educación y lengua", items:[
          "Ley de lenguas que garantice la enseñanza en español en toda España, respetando las cooficiales.",
          "Una educación que exija esfuerzo, sin aprobados generales."]},
        {topic:"Inmigración y seguridad", items:[
          "Reducir la inmigración ilegal con normas, orden y control.",
          "Más medios, reconocimiento y autoridad para las fuerzas de seguridad."]},
        {topic:"Pactos", items:[
          "Gobernar en solitario, sin coalición; sin cordón sanitario a Vox; sin pactos con el PSOE de Sánchez.",
          "Ningún acuerdo con Bildu mientras no pida perdón a las víctimas de ETA."]}
      ]},
      {kind:"2023", label:"Programa 23-J", title:"Programa electoral 2023: 365 medidas (resumen oficial)", date:"4 jul. 2023", url:"https://www.pp.es/storage/2023/07/23.07.04._resumen_programa_electoral.pdf", sections:[
        {topic:"Impuestos", items:["Rebajar el IRPF a las rentas de menos de 40.000 €.","IVA reducido temporal para carne, pescado y conservas.","Reforma fiscal para proteger el ahorro y la inversión."]},
        {topic:"Empleo", items:["Reforma de las políticas activas de empleo, con más formación.","Cuentas individuales y portables para los trabajadores.","Plan para reducir a la mitad la brecha de empleo femenino en la legislatura."]},
        {topic:"Vivienda", items:["Pacto de Estado por la Vivienda con comunidades y ayuntamientos.","Avales para jóvenes de hasta 35 años.","Más vivienda social y suelo público."]},
        {topic:"Sanidad", items:["Plan de choque contra el déficit de especialistas.","Plan contra las agresiones a sanitarios.","Historia clínica electrónica única."]},
        {topic:"Educación", items:["Reformar la LOMLOE, con educación gratuita de 0 a 3 años.","EBAU común en toda España.","Equilibrio lingüístico en las comunidades bilingües."]},
        {topic:"Seguridad y justicia", items:["Ampliar la prisión permanente revisable a asesinatos con ocultación del cadáver.","Desalojo de okupas en un máximo de 24 horas.","Plan de choque judicial y nueva Ley de Enjuiciamiento Criminal."]},
        {topic:"Instituciones", items:["Reformar la ley del Tribunal Constitucional y una nueva ley de secretos oficiales.","Limitar los decretos-ley y reformar la Ley del Indulto y el estatuto del Fiscal General.","Derogar la Ley de Memoria Democrática y aprobar una ley de concordia."]},
        {topic:"Modelo territorial", items:["Reformar la financiación autonómica y local.","Reformar el Código Penal en sedición, malversación y referéndum ilegal."]},
        {topic:"Energía y agua", items:["Pacto Nacional del Agua.","Desbloquear los permisos de renovables.","Eliminar las intervenciones excepcionales en el mercado eléctrico."]},
        {topic:"Familia e igualdad", items:["Pacto de Estado por la conciliación y ampliar el título de familia numerosa.","Nueva ley trans.","Eliminar el término «disminuido» de la Constitución."]},
        {topic:"Defensa y exterior", items:["Fuerzas Armadas hasta 140.000 efectivos en dos legislaturas.","Plan de refuerzo consular.","Más lazos con Iberoamérica y relación equilibrada con el Magreb."]}
      ]}
    ]
  },
  PSOE: {
    pitch:"Hace campaña con su paquete de vivienda (regulación del alquiler, préstamos a coste cero para la primera compra y deducción por alquiler), el balance económico y el rechazo a un Gobierno con Vox. Programa «La fuerza de seguir avanzando» (15 nov.): vivienda como derecho fundamental, 1% del PIB y 100.000 viviendas públicas, jornada de 37,5 horas, más impuestos al capital y a las grandes fortunas, y pensiones con el IPC en la Constitución. Antes, su último documento programático era la ponencia de su congreso de 2024.",
    docs:[
      {kind:"2026", label:"Programa 29-N", title:"La fuerza de seguir avanzando", date:"15 nov. 2026", url:"https://www.psoe.es/media-content/2026/11/PROGRAMAPSOE29N26.pdf", more:[["Presentación en Alcorcón (PSOE)","https://www.psoe.es/actualidad/noticias-actualidad/pedro-sanchez-el-29n-haremos-un-referendum-en-favor-de-la-buena-politica-frente-a-la-mala-educacion-de-la-derecha-y-la-ultraderecha/"],["Resumen (Infobae)","https://www.infobae.com/espana/2026/11/15/consulta-en-pdf-el-programa-electoral-del-psoe-para-las-elecciones-generales-impuesto-a-fondos-buitre-aborto-blindado-y-rechazo-al-5-en-defensa/"],["Resumen (BilbaoHiria)","https://bilbaohiria.com/actualidad/programa-electoral-psoe-29n-2026-resumen-propuestas"]], sections:[{"topic": "El documento", "items": ["113 páginas en cinco bloques: economía y trabajo, vivienda, igualdad, calidad democrática y política exterior. Presentado en Alcorcón el 15 de noviembre."]},{"topic": "Vivienda", "items": ["Reformar el artículo 47 de la Constitución para que la vivienda sea un derecho fundamental.", "Dedicar el 1% del PIB al año a vivienda y crear un parque público estatal de 100.000 viviendas asequibles.", "Préstamos sin intereses de hasta 50.000 € para la primera compra.", "Congelar de forma temporal los alquileres que superen los índices de referencia en zonas tensionadas; contratos más largos y protección de inquilinos vulnerables.", "Impuesto progresivo a fondos y grandes propietarios por las viviendas que no se alquilan como residencia; mantener el límite a la compra por fondos; recargo municipal a las estancias turísticas.", "Desalojo de viviendas okupadas en 48 horas."]},{"topic": "Trabajo y salarios", "items": ["Jornada de 37,5 horas, con el objetivo de llegar a 35.", "Salario mínimo siempre por encima del 60% del salario medio; más control de las horas extra y reforma del despido improcedente.", "Ley de Salarios Justos: más impuestos a las cotizadas cuyo primer ejecutivo cobre más de 100 veces la mediana de la plantilla.", "Fondo España Crece de 120.000 millones; I+D pública del 1,5% del PIB en 2035."]},{"topic": "Impuestos", "items": ["Tipo máximo del 35% para rentas del capital de más de 300.000 €.", "Tasa Tobin del 0,2% al 0,4%.", "Nuevos impuestos a grandes tecnológicas, jets privados y viajes de lujo; deducciones en el IRPF para rentas medias y bajas."]},{"topic": "Pensiones, sanidad y familias", "items": ["Pensiones con el IPC, recogido en la Constitución.", "Sanidad pública en torno al 7% del PIB; dentista público poco a poco (hasta 200 € al año, primero para rentas medias y bajas); primera consulta de psicología gratis en 30 días como máximo.", "0–3 años universal, primera matrícula gratis en la universidad pública y becas Erasmus de 1.000 a 1.500 € al mes.", "«Cuenta de Futuro» de 1.000 € por recién nacido y bono social único para luz, calefacción, transporte, telecomunicaciones y agua."]},{"topic": "Clima y energía", "items": ["Mantener el cierre de las nucleares hasta 2035.", "81% de electricidad renovable en 2030.", "Agencia Estatal de Protección Civil y Emergencias."]},{"topic": "Derechos e instituciones", "items": ["Proteger en la Constitución la salud, el aborto y la eutanasia.", "Nueva Ley de Seguridad Ciudadana que sustituya a la «ley mordaza».", "Agencia Independiente de Integridad Pública contra la corrupción y ley de grupos de interés.", "Figura legal de «unión de amistad» para quienes se cuidan sin ser familia."]},{"topic": "Inmigración y exterior", "items": ["Plan de Integración y Ciudadanía 2026-2030 con 500 millones iniciales; contratación en origen y homologación ágil de títulos.", "Rechaza llevar el gasto en defensa al 5% del PIB; defensa europea común y reconocimiento de Palestina."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Dimisión de Puente, decretos y debates", date:"3–10 nov. 2026", url:"https://www.democrata.es/elecciones-generales-espana/sanchez-la-septima-medidas-sociales-29n/", more:[["Dimisión de Puente (The Objective)","https://theobjective.com/espana/politica/2026-11-03/oscar-puente-crisis-ferroviaria/"],["Puente seguirá en la papeleta (El Debate/EFE)","https://www.eldebate.com/espana/20261103/puente-figurara-como-numero-papeleta-psoe-valladolid-pese-renuncia_476934.html"],["Decreto de familias monoparentales (Deia)","https://www.deia.eus/politica/2026/11/10/consejo-ministros-aprueba-decreto-ley-11740535.html"],["Decretos de vivienda el 12 nov. (idealista)","https://www.idealista.com/news/inmobiliario/vivienda/2026/11/05/922768-la-diputacion-permantente-votara-el-12-de-noviembre-los-decretos-de-vivienda-del"]], sections:[
        {topic:"Puente y Valladolid", items:["Óscar Puente dimite como ministro de Transportes (3 nov.) y renuncia a encabezar la lista por Valladolid. Carlos Cuerpo asume Transportes de forma transitoria hasta las elecciones.","Puente seguirá en la papeleta: la lista ya está proclamada y no se imprimen papeletas nuevas. Si sale elegido, el acta pasará a la número dos, la ministra Ana Redondo."]},
        {topic:"Medidas de Gobierno", items:["Decreto ley (10 nov.): título oficial para las familias monoparentales, que con dos hijos tendrán los beneficios de las numerosas.","Sánchez anuncia Consejos de Ministros extraordinarios para aprobar más medidas sociales antes del 29-N (La Séptima, 9 nov.).","La Diputación Permanente vota el 12 de noviembre los decretos de vivienda: préstamos a interés cero para la entrada y prórroga de los alquileres."]},
        {topic:"Debates", items:["Propone que la Academia de Televisión organice un cara a cara y un debate a cuatro si el PP sigue sin aceptar uno en RTVE. No ha aceptado el debate a cuatro de Atresmedia del 23."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Mitin de Granada", date:"24 oct. 2026", url:"https://espaciodiario.com/pedro-sanchez-promete-en-granada-blindar-el-aborto-en-la-constitucion-y-subir-el-salario-minimo/", more:[["Sánchez promete blindar el aborto (RTVC)","https://rtvc.es/sanchez-promete-blindar-derecho-aborto-constitucion-sigue-moncloa-24-octubre-2026/"]], sections:[{topic:"Derechos", items:["Reformar la Constitución para proteger el derecho al aborto en la próxima legislatura.","Mantener la ley de eutanasia."]},{topic:"Trabajo", items:["Subir el salario mínimo «con o sin acuerdo con la patronal»."]},{topic:"Vivienda", items:["La ministra Isabel Rodríguez anuncia que el programa llevará nueve medidas de vivienda; se publicará en las próximas semanas."]},{topic:"Listas", items:["Dimite el delegado del Gobierno en Madrid, Francisco Martín, tras quedar fuera de las listas al Congreso y al Senado."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Listas y entrevista en La Revuelta", date:"14–23 oct. 2026", url:"https://www.moncloa.com/2026/10/15/listas-psoe-madrid-robles-marlaska-3448967/", more:[["Novedades del 23 oct. (Diario de Pontevedra)","https://www.diariodepontevedra.es/articulo/espana/carrera-29-n-directo/202610230930261473449.html"],["Subvenciones de Senado de Progreso (El Español, 23 oct.)","https://www.elespanol.com/espana/20261023/elecciones-generales-directo-ultima-hora-adelanto-electoral-espana-pedro-sanchez-actos-psoe-pp-vox-encuestas-voto-correo-sondeos-2026-partidos-por/1003744431749_10.html"]], sections:[
        {topic:"Listas", items:["Madrid: Pedro Sánchez, Margarita Robles, Félix Bolaños, Pilar Sánchez Acera y Fernando Grande-Marlaska en los cinco primeros puestos.","Jordi Hereu encabeza Barcelona; Óscar Puente y Ana Redondo, en Castilla y León."]},
        {topic:"Entrevista en La Revuelta (22 oct.)", items:["Sánchez pide cuatro años más y reconoce errores: haber confiado en José Luis Ábalos y la gestión de la crisis de Ceuta. Fue el programa más visto de la historia de La Revuelta (4,39 millones de espectadores)."]},
        {topic:"Senado", items:["El PSOE recibirá el 95% de las subvenciones de la coalición Senado de Progreso."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Debates", date:"22 oct. 2026", url:"https://www.eldiario.es/politica/sanchez-acepta-cara-cara-electoral-feijoo-16-noviembre_1_13607508.html", sections:[
        {topic:"Debates", items:["Sánchez acepta el cara a cara con Feijóo el 16 de noviembre y la invitación de RTVE a un debate a cuatro el 26. Pide a las cadenas que se pongan de acuerdo y emitan en abierto para todas."]},
        {topic:"Campaña", items:["Estudia acciones legales contra un vídeo del PP hecho con inteligencia artificial que usa imágenes de dirigentes socialistas.","Pilar Bernabé presenta la estrategia del PSOE en la C. Valenciana, centrada en la vivienda."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Salario mínimo, aborto y decretos", date:"19–21 oct. 2026", url:"https://www.infobae.com/espana/2026/10/19/elecciones-generales-29-n-en-directo-ultima-hora-de-los-sondeos-la-ley-de-nietos-o-los-anuncios-sobre-pensiones/", more:[["Consejo de Ministros: 180 millones para zonas tensionadas (Moncloa.com, 20 oct.)","https://www.moncloa.com/2026/10/20/consejo-ministros-vivienda-180-millones-3452122/"],["Subida del 4,5% a funcionarios (El Español, 21 oct.)","https://elespanol.com/espana/20261020/elecciones-generales-ultima-hora-directo-consejo-ministros-pedro-sanchez-actos-listas-pp-psoe-vox-pactos-electorales-voto-correo/1003744426993_10.html"],["Listas al Congreso (Infobae, 17 oct.)","https://www.infobae.com/espana/2026/10/17/el-comite-federal-del-psoe-proclama-por-unanimidad-candidato-a-pedro-sanchez-y-ratifica-unas-listas-al-congreso-con-mas-mujeres-que-hombres-en-las-candidaturas/"]], sections:[
        {topic:"Propuestas", items:["Sánchez promete subir el salario mínimo «todos los años» que gobierne (Valladolid, 19 oct.).","Ana Redondo propone blindar el derecho al aborto en la Constitución.","Defiende las pensiones con revalorización según el IPC y rechaza las cuentas de capitalización."]},
        {topic:"Gobierno en precampaña", items:["El Consejo de Ministros (20 oct.) aprueba 180 millones para vivienda en los 317 municipios declarados zona tensionada y 45 millones para residencias universitarias.","El Gobierno garantiza a los sindicatos una subida del 4,5% para los empleados públicos en 2027.","Las listas del PSOE al Congreso, ratificadas el 17 de octubre, llevan más mujeres que hombres; las ministras Milagros Tolón e Isabel Rodríguez encabezan Toledo y Ciudad Real."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Mitin de Dos Hermanas y medidas del Gobierno", date:"10–18 oct. 2026", url:"https://es.euronews.com/2026/10/10/sanchez-abre-la-campana-electoral-del-29n-en-su-ciudad-talisman-con-la-vivienda-como-eje-p", more:[["Medidas del Gobierno en precampaña (Moncloa.com, 18 oct.)","https://www.moncloa.com/2026/10/18/sanchez-decretos-campana-29n-3450823"],["Dimisión de Montse Mínguez (Euronews, 16 oct.)","https://es.euronews.com/2026/10/16/dimite-portavoz-psoe-debido-negocios-inmobiliarios-pareja-plena-crisis"],["Marc Pons y el programa (Última Hora, 18 oct.)","https://www.ultimahora.es/noticias/elecciones-29n/2026/10/18/2731293/marc-pons-redactara-propuestas-transicion-ecologica-del-programa-electoral-del-psoe.html"],["Proclamación de Sánchez (El Progreso)","https://www.elprogreso.es/articulo/espana/directo-carrera-29-n/202610171251242006667.html"]], sections:[
        {topic:"Vivienda (Dos Hermanas, 10 oct.)", items:["Préstamos «TU CASA» de hasta 50.000 € a coste cero para la primera vivienda: se devuelven al acabar la hipoteca, en 120 cuotas al 0%. Fondo de 10.000 millones del ICO.","Deducción del alquiler en la renta: casi 1.000 € al año con un alquiler de 800 € al mes.","Prórroga de hasta dos años de los alquileres para inquilinos al corriente de pago, con límite a las subidas.","280 millones en avales para construir vivienda industrializada y 400 millones para proveedores de vivienda social.","Casa 47 comprará inmuebles de la Seguridad Social para vivienda; limitar las compras de fondos, ligar las ventajas fiscales de las SOCIMI al alquiler asequible y que los pisos turísticos tributen como negocio."]},
        {topic:"Gobierno en precampaña", items:["Decreto de 45,3 millones para Ceuta, ligado a la atención a menores migrantes.","Anuncio de 500 plazas de jueces y 200 de fiscales para 2027.","Negociación de una nueva subida del salario mínimo (Yolanda Díaz) y posible revalorización de las pensiones aunque el Gobierno esté en funciones."]},
        {topic:"Candidatura y programa", items:["El Comité Federal proclamó a Sánchez candidato por unanimidad el 17 de octubre; las mujeres encabezan el 52% de las listas al Congreso.","Montse Mínguez dimitió como portavoz el 16 de octubre por los negocios inmobiliarios de su pareja; la sustituye Rebeca Torró.","Marc Pons redactará las propuestas de transición ecológica del programa."]}
      ]},
      {kind:"2026", label:"Precampaña 2026", title:"Decretos y anuncios del Gobierno", date:"sep. – oct. 2026", url:"https://www.idealista.com/news/finanzas/economia/2026/09/29/916383-el-gobierno-acuerda-proteger-los-desahucios-hasta-2030-y-prohibir-la-compra-por-fondos", sections:[
        {topic:"Vivienda", items:[
          "Prórroga extraordinaria de 2 años de los alquileres que venzan antes del 31-12-2028 y tope del 2% a las subidas hasta finales de 2027.",
          "Suspensión de desahucios de personas vulnerables sin alternativa habitacional hasta 2030.",
          "Veto hasta 2028 a compras de vivienda por entidades por debajo del 70% de su tasación (salvo para alquiler social).",
          "Regular el alquiler de temporada y por habitaciones; IVA del 10% para pisos turísticos y del 4% para vivienda protegida.",
          "Plan «TU CASA»: préstamo ICO al 0% de hasta el 20% del precio (máx. 50.000 €), con un fondo de 10.000 millones; ampliar el parque público con Casa 47.",
          "Bonificaciones fiscales para inquilinos con rentas de hasta 33.000 €."]},
        {topic:"Defensa", items:["Rechaza el objetivo del 5% del PIB en defensa que pide la OTAN."]},
        {topic:"Inmigración", items:["Regularización extraordinaria de inmigrantes aprobada por el Gobierno en 2026."]},
        {topic:"Empleo (votación)", items:["Impulsó con Sumar la jornada de 37,5 horas, rechazada por el Congreso en septiembre de 2025."]}
      ]},
      {kind:"doc", label:"41.º Congreso 2024", title:"Ponencia marco del 41.º Congreso Federal", date:"nov. 2024", url:"https://www.elindependiente.com/espana/2024/11/11/federalizar-la-agencia-tributaria-derecho-al-voto-para-los-mayores-de-16-anos-fiscalidad-verde-las-claves-de-la-ponencia-del-41o-congreso-del-psoe/", sections:[
        {topic:"Financiación y Estado", items:["Reforma de la financiación con más recursos para todas las comunidades y reducir a la mitad la diferencia por habitante.","Evitar la competencia fiscal a la baja en Patrimonio, Sucesiones y el IRPF alto.","Federalizar la dirección de la Agencia Tributaria y aliviar la deuda autonómica.","Reformar el Senado como cámara territorial."]},
        {topic:"Constitución y derechos", items:["Llevar a la Constitución el aborto, el matrimonio igualitario, la subida del salario mínimo, la sanidad universal, el derecho al agua y la titularidad pública permanente de la vivienda protegida.","Voto a los 16 años y un «escaño ciudadano» en Congreso y Senado."]},
        {topic:"Empleo e impuestos", items:["Jornada media de no más de 36 horas semanales en 2030.","Obligar a las empresas de más de 250 empleados a repartir parte de sus beneficios con la plantilla.","Reforma fiscal con más ingresos, menos fraude y más progresividad; fiscalidad ambiental con un bono climático."]},
        {topic:"Vivienda", items:["Parque público de al menos el 6% de las viviendas.","Rehabilitar 1,5 millones de viviendas antes de 2030.","Acabar con los pisos turísticos ilegales."]},
        {topic:"Inmigración", items:["Canales de migración segura y ordenada y homologación ágil de títulos."]},
        {topic:"Clima, agua y movilidad", items:["80% de electricidad renovable y 5% menos de consumo de agua en 2030.","Banco público de agua y nuevas desaladoras.","80.000 puntos de recarga en 2030, billete único de transporte y que las grandes empresas paguen el 50% del transporte público de su plantilla."]},
        {topic:"Igualdad", items:["Delito de terapias de conversión.","Ley abolicionista de la prostitución."]},
        {topic:"Exterior", items:["Más integración europea en exterior y defensa.","Solución de dos Estados en Israel y Palestina y apoyo a Ucrania."]}
      ]},
      {kind:"2023", label:"Programa 23-J", title:"Programa electoral 2023 (presentación)", date:"7 jul. 2023", url:"https://www.elindependiente.com/wp-content/uploads/2023/07/PresentacionProgramaElectoral_PS_7jul2023-1.pdf", sections:[
        {topic:"Empleo", items:["Pleno empleo con una tasa de paro del 8%, mediante un acuerdo social.","Que el salario mínimo nunca baje del 60% del salario medio, por ley."]},
        {topic:"Vivienda", items:["183.000 viviendas públicas de alquiler, la mitad para jóvenes.","Ampliar el Bono de Alquiler Joven.","Cuenta de ahorro para la primera vivienda con hasta 30.000 € libres de impuestos."]},
        {topic:"Pensiones", items:["Revalorizar las pensiones con el IPC por ley.","5.000 millones al año al fondo de reserva."]},
        {topic:"Sanidad", items:["Incluir dentista, fisioterapia, oftalmología, psiquiatría y psicología clínica en la sanidad pública.","Plazos máximos por ley: 30 días para pruebas y 15 días para atención psicológica a jóvenes."]},
        {topic:"Educación y juventud", items:["250.000 nuevas plazas de FP.","Universidad y FP superior gratis para quien apruebe a la primera.","Transporte urbano gratis para niños y estudiantes hasta 24 años."]},
        {topic:"Igualdad", items:["Permisos de nacimiento de 16 a 20 semanas.","Ley de Paridad y red pública de cuidados."]},
        {topic:"Instituciones", items:["Debates electorales obligatorios y fin de los aforamientos no ligados al cargo.","Renovar el CGPJ con el sistema actual.","Nueva financiación autonómica en un año, con gasto mínimo del 7% del PIB en sanidad, 5% en educación y 2% en servicios sociales."]},
        {topic:"Clima y agua", items:["Que los vecinos participen en la ubicación de renovables y reciban el 10% de los beneficios.","Duplicar la desalación y blindar la gestión pública del agua urbana."]}
      ]}
    ]
  },
  VOX: {
    pitch:"Programa «Es sentido común» (12 nov.): 115 medidas en 13 bloques. Prioridad nacional para los españoles en ayudas y servicios, repatriaciones y «remigración», rebaja de impuestos, desregulación y derogar las leyes de género y de memoria.",
    docs:[
      {kind:"2026", label:"Programa 29-N", title:"Es sentido común", date:"12 nov. 2026", url:"https://votasentidocomun.es/general/files/programa-elecct-vox.pdf", more:[["Medidas de Vox para el 29N (Vox)","https://www.voxespana.es/abascal/es-sentido-comun-estas-son-las-medidas-de-vox-para-el-29n-20261112"],["Resumen (Infobae)","https://www.infobae.com/espana/2026/11/12/vox-lleva-al-29-n-un-programa-electoral-con-repatriaciones-y-deportaciones-de-migrantes-prioridad-nacional-y-derogacion-de-leyes-de-genero/"]], sections:[{"topic": "El documento", "items": ["66 páginas y 115 medidas en 13 bloques: Ceuta y Melilla; economía, industria y energía; inmigración; prioridad nacional; vivienda; desregulación; campo; sanidad; educación, cultura y deporte; seguridad y defensa; familia y vida; justicia y corrupción; infraestructuras.", "Casi no incluye cifras ni cálculo de costes."]},{"topic": "Inmigración y prioridad nacional", "items": ["Repatriar a los inmigrantes en situación irregular y «remigración» de extranjeros que no contribuyan o vivan de subsidios.", "Deportar a quien cometa delitos graves o reiterados; prohibir las regularizaciones masivas y suprimir el arraigo; endurecer la nacionalidad.", "Devolver a los menores no acompañados a sus familias o a la tutela de su país.", "Preferencia de los españoles en vivienda pública, guarderías, becas, ayudas y servicios sociales; sin ayudas para inmigrantes irregulares; ingreso mínimo vital solo para españoles.", "Sanidad ordinaria solo para extranjeros con residencia legal, salvo urgencias graves."]},{"topic": "Vivienda", "items": ["Derogar la Ley de Vivienda y reformar la Ley del Suelo.", "Desalojo de okupas en menos de 24 horas y la inquiokupación como estafa.", "IVA del 0% en la primera vivienda nueva y 100% de bonificación del ITP en la primera de segunda mano.", "Prohibir el alquiler a inmigrantes sin residencia legal."]},{"topic": "Impuestos y trabajo", "items": ["Bajar IRPF (menos cuanto más hijos), IVA y Sociedades; suprimir Sucesiones y Donaciones.", "Autónomos: cuota cero si no llegan al salario mínimo y desde 50 € el resto.", "Impuesto a las remesas al extranjero.", "Derogar la legislación laboral de este Gobierno; para cada ley nueva, derogar tres normas; silencio administrativo positivo como regla."]},{"topic": "Energía, educación y sociedad", "items": ["Mantener las nucleares, estudiar nuevas y bajar los impuestos de la luz; rechazar el Pacto Verde y la Agenda 2030; quitar las zonas de bajas emisiones.", "Derogar la LOMLOE, reválidas y prueba única de acceso a la universidad, español en todo el territorio y móviles fuera del aula.", "Límite por aula de alumnos «de otras culturas» o con poco español; sin menús halal.", "Derogar las leyes de género y la de Memoria Democrática; prohibir el burka y el niqab.", "No repite el sistema mixto de pensiones de su programa económico de 2025."]},{"topic": "Seguridad y exterior", "items": ["Militarizar las fronteras de Ceuta y Melilla y revisar la relación con Marruecos.", "Presión internacional para recuperar Gibraltar.", "Rebajar la edad penal y ampliar la prisión permanente revisable."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Cartel y lema de campaña", date:"8–9 nov. 2026", url:"https://www.eldiarioalerta.com/articulo/politica/abascal-lanza-campana-vox-29-n-tres-prioridades-inmigracion-burocracia-acceso-servicios-publicos/20261108123552585942.html", more:[["El Supremo rechaza la petición de Vox sobre la ley de nietos (elDiario.es)","https://www.eldiario.es/politica/supremo-rechaza-peticion-vox-impedir-votar-29n-hijos-nacionalizados-ley-nietos_1_13649698.html"]], sections:[
        {topic:"Campaña", items:["Lema «Es sentido común», con tres ideas: prioridad nacional, desregulación y remigración.","Abrirá la campaña el 13 de noviembre en la plaza de Colón (Madrid).","Abascal ha confirmado que irá al debate a cuatro de Atresmedia del 23 de noviembre."]},
        {topic:"Ley de nietos", items:["El Supremo rechaza la petición de Vox e Iustitia Europa de suspender también el voto de unos 190.000 hijos de nacionalizados por la «ley de nietos» (9 nov.)."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Precampaña y pacto del Senado", date:"24–26 oct. 2026", url:"https://www.elindependiente.com/espana/2026/10/26/pp-y-vox-llegan-a-un-acuerdo-para-concurrir-juntos-al-senado/", more:[["Mitin de Abascal en Ibiza y propuestas (Vozpópuli)","https://www.vozpopuli.com/espana/politica/elecciones-generales-del-29-n-en-directo-sanchez-feijoo-y-abascal-protagonizan-los-actos-de-campana-este-sabado.html"]], sections:[{topic:"Senado (26 oct.)", items:["Acuerdo con el PP: Vox no presenta lista en Cádiz, Valencia, Castellón, Baleares y Canarias (el PP lleva a un independiente propuesto por Vox) y presenta un solo candidato en otras 14 provincias. En las 23 restantes va con normalidad.","Al Congreso se presenta en solitario en todas las provincias."]},{topic:"Propuestas (24 oct.)", items:["Abascal promete «recuperar Ceuta» y expulsar con rapidez a los delincuentes extranjeros.","Defiende la «prioridad nacional» en las ayudas públicas y endurecer el acceso de los inmigrantes."]},{topic:"Listas", items:["Presenta a sus candidatos el 26 de octubre en Talavera de la Reina. Renueva una veintena de cabezas de lista; quedan fuera, entre otros, Javier Ortega Smith (Madrid)."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Listas y Senado", date:"21–22 oct. 2026", url:"https://www.moncloa.com/2026/10/22/pacto-pp-vox-senado-listas-3453557", sections:[
        {topic:"Senado", items:["Montse Lluís negocia con el PP. La portavoz, Pepa Millán, dice que el acuerdo podría cerrarse el lunes 26 de octubre; Abascal solo comunicará el resultado final."]},
        {topic:"Campaña", items:["Presenta sus cabezas de lista en Galicia. Los actos de Abascal en A Coruña y Avilés tuvieron protestas y cordones policiales; Abascal culpa a Sánchez de la violencia contra Vox."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Oferta al PP para el Senado", date:"19–21 oct. 2026", url:"https://www.moncloa.com/2026/10/19/pacto-pp-vox-senado-listas-26o-3451726/", more:[["Feijóo confirma las conversaciones (RTVC, 20 oct.)","https://rtvc.es/el-pp-negocia-con-vox-las-listas-del-senado-20-octubre-2026/"],["Pensiones: lo que han dicho PP y Vox (Qué!, 19 oct.)","https://www.que.es/2026/10/19/recortes-pensiones-pp-vox-29n/"]], sections:[
        {topic:"Senado", items:["Tras su Comité Ejecutivo (19 oct.), Abascal ofrece al PP «algún entendimiento» para el Senado, sin concretar: listas compartidas, reparto de provincias o no competir en las pequeñas.","El plazo de coaliciones cerró el 16 de octubre, así que solo cabe que Vox no presente lista en algunas provincias o que el PP incluya candidatos de Vox."]},
        {topic:"Pensiones", items:["Defiende combinar el sistema de reparto con cuentas de capitalización individual. Su portavoz económico, José María Figaredo, llama al sistema actual «un zombi»."]},
        {topic:"Campaña", items:["Abascal pide «no fiarse» de las encuestas y reclama un proceso electoral «limpio», en relación con el voto de los nacionalizados por la «ley de nietos».","Montse Lluís es la número dos por Madrid."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Ejes para el 29-N (Estepona)", date:"11–16 oct. 2026", url:"https://www.voxespana.es/abascal/abascal-reivindica-la-remigracion-la-desregulacion-y-la-prioridad-nacional-como-ejes-de-vox-para-el-29n-20261011", more:[["Propuestas económicas de PP y Vox (Moncloa.com, 16 oct.)","https://www.moncloa.com/2026/10/16/propuestas-economicas-vox-pp-29n-3449552/"],["Abascal reúne a la cúpula para el 29-N (The Objective, 14 oct.)","https://theobjective.com/espana/politica/2026-10-14/abascal-cupula-vox-29-n-elecciones/"]], sections:[
        {topic:"Inmigración", items:["«Remigración»: repatriar a quien entre ilegalmente, a los delincuentes y a quienes vivan de ayudas sociales.","«Prioridad nacional» como eje, sin medidas concretas nuevas."]},
        {topic:"Economía", items:["Desregulación: quitar trabas y leyes que encarecen la construcción de vivienda y la actividad de empresas, agricultores y autónomos.","Bajar la presión fiscal y recortar el «gasto ideológico».","IRPF de dos tramos."]},
        {topic:"Pensiones", items:["Garantizar su pago «como sea y al precio que sea».","Pasar a un modelo mixto de reparto y capitalización (José María Figaredo)."]}
      ]},
      {kind:"2026", label:"Precampaña 2026", title:"Propuestas y condiciones de 2026", date:"jun. – oct. 2026", url:"https://es.euronews.com/2026/10/05/vox-pp-condiciones-gobernar-espana-remigracion-desregularizacion-prioridad-nacional", sections:[
        {topic:"Condiciones para gobernar", items:["Prioridad nacional, desregulación y remigración, como condiciones para un acuerdo con el PP."]},
        {topic:"Vivienda", items:["Prioridad para los españoles en vivienda protegida, alquiler social y ayudas (moción rechazada en junio de 2026).","Eliminar o reducir mucho los impuestos de compra de la primera vivienda.","Más control de empadronamientos fraudulentos y «pisos patera»."]},
        {topic:"Inmigración", items:["«Remigración» de los extranjeros que no trabajan ni contribuyen y viven de ayudas.","Frenar el «efecto llamada» y recurrir la regularización del Gobierno.","«Tolerancia cero» con el islamismo."]}
      ]},
      {kind:"2023", label:"Programa 23-J", title:"Programa electoral 2023", date:"jul. 2023", url:"https://static.poder360.com.br/2023/07/Programa-VOX-2023.pdf", sections:[
        {topic:"Impuestos", items:["IRPF con dos tipos: 15% hasta 70.000 € y 25% por encima, con 4 puntos menos por hijo.","Suprimir Patrimonio, Sucesiones y Donaciones y la plusvalía municipal.","Impuesto de Sociedades al 15% y presupuestos de base cero."]},
        {topic:"Empleo", items:["Bonificar el 100% de las cotizaciones el primer año y el 50% el segundo en contratos indefinidos.","Derogar la reforma laboral.","Sin cuota de autónomos para quien ingrese menos del salario mínimo."]},
        {topic:"Vivienda", items:["Tolerancia cero con la okupación.","Sin IVA en la primera vivienda y recuperar la deducción por vivienda habitual.","Liberar suelo y derogar la ley de vivienda y el control de rentas."]},
        {topic:"Pensiones y social", items:["Pensiones contributivas exentas de IRPF.","Más plazas de residencias y refuerzo de la dependencia."]},
        {topic:"Sanidad", items:["Sistema Nacional de Salud único, recuperando competencias.","Reducir listas de espera con conciertos privados.","Derogar las leyes de eutanasia y aborto y aprobar una ley de cuidados paliativos."]},
        {topic:"Educación", items:["Devolver al Estado las competencias educativas.","Prueba única de acceso a la universidad y cheque escolar.","Derecho a estudiar en español en toda España."]},
        {topic:"Inmigración", items:["Inmigración legal adaptada al mercado laboral.","Repatriar a los menores extranjeros a sus países.","Sanidad para inmigrantes irregulares solo en urgencias; impedir su empadronamiento.","Despliegue militar en Ceuta, Melilla y Canarias."]},
        {topic:"Modelo territorial", items:["Estado unitario descentralizado administrativamente.","Suspender la autonomía de comunidades que atenten contra la unidad de España.","Integrar las policías autonómicas en las nacionales."]},
        {topic:"Instituciones y justicia", items:["Suprimir las subvenciones a partidos, sindicatos y patronales.","Cerrar las televisiones autonómicas y el Ministerio de Igualdad; menos ministerios y diputados.","Recuperar los delitos de referéndum ilegal y sedición."]},
        {topic:"Familia", items:["Derogar la Ley contra la Violencia de Género y sustituirla por una de violencia intrafamiliar.","Prohibir tratamientos de cambio de sexo en menores.","Deducción por nacimiento de 1.200 a 2.750 € según el número de hijo."]},
        {topic:"Energía y campo", items:["Contra la prohibición del motor de combustión en 2035.","Eliminar impuestos y normas «verdes».","Aranceles a los productos agrícolas de Marruecos."]},
        {topic:"Defensa y exterior", items:["Presión internacional para recuperar Gibraltar.","Incluir Ceuta y Melilla expresamente en la OTAN.","Servicio militar de reserva voluntario y más inversión en defensa."]}
      ]}
    ]
  },
  FA: {
    pitch:"Coalición de IU, Movimiento Sumar, Comuns, Más Madrid, CHA y otros partidos, con Ada Colau como candidata a la Presidencia. Ejes: vivienda, salarios y pensiones. No hubo acuerdo con Podemos. Programa «100+15» (12 nov.): 100 medidas en 17 ejes, con jornada de 37,5 horas, 200 € al mes por menor y prohibir que los fondos compren vivienda.",
    docs:[
      {kind:"2026", label:"Programa 29-N", title:"100+15", date:"12 nov. 2026", url:"https://gcdiario.com/politica/615234-29n-frente-amplio-propone-una-ap-9-gratis-prestacion-de-200-euros-por-menor-y-una-farmaceutica-publica-en-santiago/", more:[["Presentación en Santiago (Nós Diario)","https://www.nosdiario.gal/politica/fronte-ampla-presenta-seu-programa-electoral-100-15-centrado-vivenda-salarios-autogoberno-da-galiza/20261112165631271586.html"],["Permisos para cuidar a amigos (eleccionesEspaña)","https://xn--eleccionesespaa-crb.com/programas"]], sections:[{"topic": "El documento", "items": ["Presentado en Santiago de Compostela el 12 de noviembre: 100 medidas generales en 17 ejes y 15 propuestas para Galicia (de ahí «100+15»).", "No hemos encontrado el documento completo publicado; el resumen sale de la prensa."]},{"topic": "Medidas generales", "items": ["Jornada de 37,5 horas y más subidas del salario mínimo.", "Prestación de 200 € al mes por cada menor contra la pobreza infantil.", "Prohibir que los fondos compren vivienda; controlar los pisos turísticos para devolverlos al alquiler; vivienda pública que nunca pase al mercado libre; mantener las prórrogas de los alquileres.", "Colau propone extender los permisos por enfermedad, cuidados o fallecimiento a los amigos (15 nov.)."]},{"topic": "Para Galicia", "items": ["Traspaso, nacionalización y gratuidad de la AP-9.", "Farmacéutica pública en Santiago, con la USC, y canal 2Gal íntegramente en gallego."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Lema de campaña y expropiación a fondos", date:"8–9 nov. 2026", url:"https://www.articulo14.es/politica/ada-colau-candidata-de-frente-amplio-para-el-29n-si-de-mi-depende-los-fondos-buitre-seran-expulsados-de-este-pais-20261108.html", more:[["Lema y presupuesto de campaña (Demócrata)","https://www.democrata.es/politica/ampliacion-frente-amplio-hace-de-la-vivienda-su-bandera-y-colau-desplegara-actos-en-una-decena-de-comunidades/"]], sections:[
        {topic:"Vivienda (Málaga, 8 nov.)", items:["Ley de Expropiación de Viviendas a Propietarios Corporativos Privados: expropiar unas 100.000 viviendas a grandes fondos de inversión. No afectaría a particulares; falta concretar las indemnizaciones."]},
        {topic:"Campaña", items:["Lema «Un voto como una casa», con la vivienda como eje.","Presupuesto de 1,6 millones de euros y actos de Colau en una decena de comunidades. Quiere disputar escaños a Vox en una quincena de provincias.","Debates: dispuesta a ir a todos; prefiere RTVE pero acepta la Academia de Televisión. Colau ha confirmado el debate a cuatro de Atresmedia del 23."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Pensiones y listas", date:"24–26 oct. 2026", url:"https://www.infobae.com/espana/agencias/2026/10/24/frente-amplio-plantea-jubilarse-con-65-anos-y-que-ninguna-pension-baje-del-salario-minimo/", more:[["Listas en todas las provincias salvo Teruel (Demócrata)","https://www.democrata.es/politica/ampliacion-frente-amplio-presentara-listas-al-congreso-en-casi-toda-espana-y-solo-deja-vacante-teruel"]], sections:[{topic:"Pensiones (24 oct.)", items:["Jubilación como máximo a los 65 años.","Ninguna pensión por debajo del salario mínimo (1.221 € al mes).","Lo pagaría con una tributación mínima efectiva para grandes empresas, un impuesto del 2% a patrimonios de más de un millón, eliminar poco a poco el tope de cotización y una aportación de las empresas más automatizadas. Calcula unos 10.000 millones al año por cada medida."]},{topic:"Vivienda", items:["Ada Colau sitúa la regulación del alquiler y la vivienda asequible entre sus prioridades."]},{topic:"Listas", items:["Se presenta al Congreso en 51 de las 52 circunscripciones; no en Teruel, donde CHA retiró la candidatura.","En Baleares, Podemos se suma a la lista de Ara MÉS-Front Ampli."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Portavoz y listas", date:"22 oct. 2026", url:"https://www.libertaddigital.com/espana/politica/2026-10-22/bustinduy-rechazo-liderar-el-frente-amplio-pero-ahora-sera-el-portavoz-de-colau-el-29n-7480327/", sections:[
        {topic:"Campaña", items:["Pablo Bustinduy será el portavoz de campaña. Resume su programa en cuatro ejes: vivienda, salarios, pensiones y servicios públicos.","Juan Ponte (IU) encabeza Asturias. CHA y el Frente Amplio no presentan lista al Congreso por Teruel para no dividir el voto."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Senado y campaña", date:"19–21 oct. 2026", url:"https://elespanol.com/espana/20261020/elecciones-generales-ultima-hora-directo-consejo-ministros-pedro-sanchez-actos-listas-pp-psoe-vox-pactos-electorales-voto-correo/1003744426993_10.html", sections:[
        {topic:"Campaña", items:["Estados Unidos impide a Ada Colau entrar en Puerto Rico, donde iba a un acto sobre municipalismo, por su participación en la Flotilla Global Sumud (21 oct.).","En el «Senado de Progreso» el PSOE encabeza las listas; el Frente Amplio va tercero donde el PSOE sacó dos senadores en 2023."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Presentación del Frente Amplio", date:"12–17 oct. 2026", url:"https://www.infobae.com/espana/agencias/2026/10/17/frente-amplio-defiende-que-intento-todo-por-un-pacto-de-unidad-pero-se-conjura-en-pasar-pagina-no-more-drama/", more:[["Coaliciones registradas (El Debate, 17 oct.)","https://www.eldebate.com/espana/20261017/nueve-coaliciones-registran-ante-junta-electoral-elecciones-29n_470781.html"],["Listas a la izquierda del PSOE por comunidad (Infobae, 17 oct.)","https://www.infobae.com/espana/2026/10/17/asi-quedan-los-acuerdos-de-la-izquierda-para-las-elecciones-generales-del-29-n-estas-son-las-listas-a-la-izquierda-del-psoe-en-cada-comunidad-autonoma/"]], sections:[
        {topic:"Candidatura", items:["Ada Colau, candidata a la Presidencia y cabeza de lista por Barcelona; Emilio Delgado (Más Madrid), por Madrid. Presentación el 17 de octubre en Madrid.","Coalición registrada: IU, Movimiento Sumar, Catalunya en Comú, Más Madrid, Chunta Aragonesista, Izquierda Asturiana, Verdes Equo, Batzarre y otros.","No se presenta en la C. Valenciana (allí va Compromís-Front Valencià, con EUPV) y en Canarias va dentro de Unidad del Pueblo Canario."]},
        {topic:"Unidad con Podemos", items:["No hubo acuerdo antes del cierre de coaliciones (16 oct.). Colau: «Si alguien no se quiere sentar a una mesa, no se le puede obligar»."]},
        {topic:"Propuestas", items:["Subir el salario mínimo (Ernest Urtasun).","Defender el sistema público de pensiones (Pablo Bustinduy).","Pide al PSOE ser «mucho más valiente» y aspira a volver a ser «la llave del Gobierno»."]},
        {topic:"Senado", items:["Va con el PSOE, Compromís, CHA y otros en la coalición «Senado de Progreso»."]}
      ]},
      {kind:"2026", label:"Precampaña 2026", title:"Propuestas del espacio de Sumar en 2025–2026", date:"jul. 2025 – oct. 2026", url:"https://orain.eus/es/politica/2026/10/04/sumar-fija-el-17-octubre-lanzar-el-frente-amplio-su-candidatura/", sections:[
                {topic:"Vivienda", items:["Renovación automática e indefinida de los contratos de alquiler.","Congelar los alquileres y moratoria de desahucios (septiembre de 2026).","Plan de vivienda 2026–2029 de 65.000 millones y 150.000 viviendas públicas al año.","Extender a toda España los límites a las compras especulativas."]},
        {topic:"Trabajo", items:["Registro horario para que no haya horas extra sin pagar, reducción de jornada y prestación por crianza."]},
        {topic:"Defensa", items:["Rechaza aumentar el gasto militar."]}
      ]},
      {kind:"2023", label:"Programa 23-J (Sumar)", title:"Programa electoral de Sumar 2023", date:"jul. 2023", url:"https://www.eldebate.com/espana/20230713/este-programa-electoral-sumar-elecciones-generales-23-j-cns_127754.html", sections:[
        {topic:"Impuestos", items:["Herencia universal de 20.000 € para jóvenes de 18 años.","Impuesto permanente a las grandes fortunas.","IRPF más progresivo desde 120.000 €, con un 52% por encima de 300.000 €.","Mantener los impuestos extraordinarios a energéticas y banca."]},
        {topic:"Empleo", items:["Bajar el paro al 7% al final de la legislatura.","Jornada máxima de 37,5 h en 2024 y reducción gradual hasta 32 h sin bajar sueldos.","Subir el salario mínimo por encima del IPC y currículum ciego."]},
        {topic:"Vivienda", items:["Dos millones de viviendas sociales de alquiler en menos de 10 años.","Bono de emergencia de 1.000 € por hogar con hipoteca variable.","Alquiler social obligatorio para grandes tenedores y precios de referencia del 30% de la renta en zonas tensionadas.","Limitar el alquiler turístico y alargar los contratos."]},
        {topic:"Pensiones y social", items:["Pensiones con el IPC y mínimas y no contributivas por encima del umbral de pobreza.","200 € al mes por hijo hasta los 18 años.","Ampliar el Ingreso Mínimo Vital."]},
        {topic:"Sanidad", items:["Medio punto más de PIB en sanidad cada año.","Dentista, óptica, audioprótesis, psicoterapia y fisioterapia en la sanidad pública.","Ley de tiempos máximos de espera y plan de salud mental."]},
        {topic:"Educación", items:["Educación de 0 a 3 años pública y gratuita.","Gasto educativo del 5% del PIB y después del 7%.","Menos alumnos por aula y comedores gratuitos en la pública."]},
        {topic:"Igualdad", items:["Acceso efectivo al aborto en la sanidad pública de todo el territorio.","Reproducción asistida pública para mujeres de hasta 45 años.","Permiso parental remunerado."]},
        {topic:"Modelo territorial", items:["España como país plurinacional.","En Cataluña, una consulta sobre el acuerdo que salga de la mesa de diálogo, sin referéndum de autodeterminación."]},
        {topic:"Clima, justicia y cultura", items:["500.000 empleos verdes.","Prohibir las pelotas de goma y convertir en delito las devoluciones en caliente.","Derogar la ley que protege la tauromaquia como patrimonio cultural."]}
      ]}
    ]
  },
  POD: {
    pitch:"Programa «Así de básico: paz, casa y trabajo» (17 nov.): 442 propuestas. Bajar los alquileres un 40% por ley, jornada de 30 horas y salario mínimo de 1.800 €, nacionalizar Repsol, jubilación a los 63, salir de la OTAN y proceso constituyente hacia una república. Irene Montero encabeza la lista por Madrid.",
    docs:[
      {kind:"2026", label:"Programa 29-N", isNew:true, title:"Así de básico: paz, casa y trabajo", date:"17 nov. 2026", url:"https://podemos.info/wp-content/uploads/2026/11/29N-programa-Podemos.-Paz-casa-y-trabajo.pdf", more:[["Resumen (El Mirón de Soria)","https://elmirondesoria.es/nacional/politica/paz-casa-y-trabajo-vertebran-las-propuestas-del-programa-electoral-de-podemos"],["Resumen (Noticias de Navarra)","https://www.noticiasdenavarra.com/elecciones-generales/2026/11/18/programa-electoral-29-n-rebaja-11769518.html"]], sections:[{"topic": "El documento", "items": ["141 páginas y 442 propuestas, presentadas el 17 de noviembre."]},{"topic": "Vivienda", "items": ["Bajar los alquileres un 40% por ley y contratos indefinidos para la vivienda habitual.", "Expropiar viviendas de grandes propietarios; pasar a vivienda pública las de la Sareb.", "Prohibir pisos turísticos, desahucios sin alternativa y la compra de vivienda que no sea para vivir; ilegalizar las empresas de «desokupación».", "Agencia pública con alquileres de como máximo el 30% de la renta media del municipio; la mitad de la vivienda nueva, para alquiler social."]},{"topic": "Trabajo y pensiones", "items": ["Jornada de 30 horas sin bajar sueldos, empezando por 35; dos días de teletrabajo donde se pueda.", "Salario mínimo de 1.800 € y salarios ligados al coste de la vida.", "Despido improcedente de 45 días por año y prohibir las horas extra no pagadas.", "Jubilación ordinaria a los 63 y sin penalización con 40 años cotizados."]},{"topic": "Economía e impuestos", "items": ["Nacionalizar Repsol; banca pública, supermercados públicos y una eléctrica pública.", "Transporte público gratis y topes a los precios de luz, gas y carburantes.", "Más impuestos a grandes fortunas, bancos y energéticas; igualar la tributación del capital y del trabajo.", "Bajar el IVA de peluquerías, veterinarios y espectáculos, y quitarlo a los productos menstruales."]},{"topic": "Sanidad, educación y familias", "items": ["Cita en atención primaria en 48 horas laborables y al menos el 25% del presupuesto sanitario para primaria; dentista, óptica y audición públicas.", "Libros y material escolar gratis; menos alumnos por aula; no más conciertos educativos.", "Prestación universal por crianza hasta los 21 años."]},{"topic": "Defensa, Estado e inmigración", "items": ["Salir de la OTAN, cerrar las bases de Rota y Morón y deshacer la subida del gasto militar.", "Proceso constituyente hacia una república y referéndum sobre la monarquía; España plurinacional.", "Derogar la «ley mordaza», quitar los aforamientos, voto a los 16 y despenalizar el cannabis.", "Regularización permanente por arraigo, voto para los residentes extranjeros y cierre de los CIE."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Campaña y debate del 26", date:"12–15 nov. 2026", url:"https://www.vozpopuli.com/espana/politica/el-calendario-de-los-debates-electorales-ya-esta-cerrado-estas-son-las-citas-claves-antes-del-29-n.html", more:[["Cartel «Paz, casa y trabajo» (El Independiente)","https://www.elindependiente.com/espana/2026/11/13/carteles-campana-electoral-elecciones-generales-29-n/"]], sections:[{"topic": "Programa", "items": ["A 16 de noviembre no ha publicado un programa completo. Sus cinco ejes siguen siendo vivienda, coste de la vida, «ni un euro para guerras», salario mínimo de 1.800 € con jornada de 30 horas, y clima."]},{"topic": "Debates", "items": ["Su presencia en el debate de candidatos del 26 de noviembre depende de la Junta Electoral Central. El PP apoya que vaya Montero; el PSOE dice que no la veta, pero que entonces habría que invitar también a SALF."]},{"topic": "Campaña", "items": ["Cartel con Irene Montero y el lema «Paz, casa y trabajo», sin siglas ni el morado habitual."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Pensiones, gasto militar y debates", date:"6–10 nov. 2026", url:"https://www.democrata.es/politica/irene-montero-propone-jubilarse-a-los-63-anos-y-elevar-las-pensiones-minimas-y-no-contributivas/", more:[["Gasto militar y Repsol (Demócrata)","https://www.democrata.es/politica/irene-montero-propone-desviar-gasto-militar-para-nacionalizar-repsol-reforzar-sanidad-y-lanzar-un-super-publico/"],["Acto con Rufián en Madrid (Demócrata)","https://www.democrata.es/politica/ampliacion-montero-y-rufian-llaman-a-votar-con-memoria-y-conciencia-y-rechazan-el-voto-util-del-psoe-el-psoe-si-puede-te-come/"],["Montero y la Academia de TV (Europa Press)","https://www.diariosigloxxi.com/texto-ep/mostrar/20261110163144/irene-montero-afirma-academia-tv-incluye-podemos-debate-electoral-entre-candidatos"]], sections:[
        {topic:"Pensiones (6 nov.)", items:["Bajar la edad legal de jubilación a los 63 años.","Subir las pensiones mínimas y las no contributivas."]},
        {topic:"Gasto público", items:["Pasar los 24.000 millones que, según sus cálculos, ha subido el gasto militar a reforzar la sanidad, nacionalizar Repsol y crear un supermercado público."]},
        {topic:"Campaña y debates", items:["Acto con Gabriel Rufián (ERC) en Madrid (7 nov.): rechazan el «voto útil» al PSOE.","Pide estar en los debates y acusa al PSOE de bloquearlo. Montero dice que la Academia de Televisión incluye a Podemos y les ha citado a una reunión (10 nov.); el PSOE y el PP aún no lo han confirmado. Atresmedia no la incluye en su debate."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Baleares, Senado y acto con ERC", date:"24–25 oct. 2026", url:"https://www.infobae.com/espana/agencias/2026/10/26/pp-y-vox-cierran-un-acuerdo-para-el-senado-mientras-las-izquierdas-ultiman-sus-listas/", more:[["Podemos no se presenta al Senado en la C. Valenciana (Moncloa.com)","https://www.moncloa.com/2026/10/25/podemos-senado-valencia-confluencia-rota-3455097"]], sections:[{topic:"Listas", items:["En Baleares va dentro de Ara MÉS-Front Ampli, con Lucía Muñoz de número tres como independiente.","No presenta listas al Senado en la C. Valenciana.","Primer acto conjunto de Irene Montero con Gabriel Rufián (ERC) en Barcelona."]},{topic:"Igualdad", items:["Montero rechaza que Feijóo suprima el Ministerio de Igualdad y que se informe a los padres del aborto de las menores de 16 y 17 años."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Debates y Senado", date:"23 oct. 2026", url:"https://www.infobae.com/espana/2026/10/23/elecciones-generales-en-espana-29-n-en-directo-ultima-hora-de-los-sondeos-los-debates-y-las-entrevistas-a-pedro-sanchez-y-feijoo/", sections:[
        {topic:"Debates", items:["Pedirá a la Junta Electoral Central estar en el debate a cuatro y en el de portavoces de RTVE, aunque comparta tiempo con el Frente Amplio."]},
        {topic:"Críticas al Frente Amplio", items:["Le acusa de facilitar una «sobrerrepresentación» del PSOE con el pacto del Senado."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Debates y Aragón", date:"22 oct. 2026", url:"https://www.infobae.com/espana/2026/10/22/elecciones-generales-29-n-en-directo-ultima-hora-de-los-sondeos-propuestas-de-los-partidos-y-actos-de-los-candidatos/", sections:[
        {topic:"Campaña", items:["Irene Montero pide que los debates incluyan a todas las candidaturas.","Dimite el coordinador de Podemos Aragón, Ricard Mitjana, por discrepancias con la dirección estatal."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Primarias y alianzas", date:"12–17 oct. 2026", url:"https://www.eldebate.com/espana/20261016/irene-montero-gana-primarias-abiertas-podemos-candidata-90-apoyo_470500.html", more:[["Pacto con ERC (ESdiario, 13 oct.)","https://www.esdiario.com/nacional/261013/200074/rufian-e-irene-montero-pactan-29n-dejan-frente-amplio-pelota-picada.html"],["Compromís-Front Valencià (El Salto, 16 oct.)","https://www.elsaltodiario.com/pais-valenciano/izquierda-valenciana-concurrira-unida-generales-siglas-compromis-front-valencia"],["Listas a la izquierda del PSOE (Infobae, 17 oct.)","https://www.infobae.com/espana/2026/10/17/asi-quedan-los-acuerdos-de-la-izquierda-para-las-elecciones-generales-del-29-n-estas-son-las-listas-a-la-izquierda-del-psoe-en-cada-comunidad-autonoma/"]], sections:[
        {topic:"Primarias (14–15 oct.)", items:["Irene Montero, única candidata, logra 24.136 de 26.590 votos (90%) y será cabeza de lista por Madrid.","Las listas de su equipo ganan en todas las circunscripciones salvo Badajoz (Congreso) y cinco del Senado.","El 87,7% de los inscritos respalda ir «en las candidaturas más fuertes y amplias posibles»."]},
        {topic:"Alianzas", items:["Sin acuerdo con el Frente Amplio.","Pacto con ERC: Podemos no presenta lista en Cataluña y apoya la de ERC; Rufián hará campaña con Montero fuera de Cataluña.","Coalición en la C. Valenciana (Compromís-Front Valencià; Podemos encabeza Alicante con María Teresa Pérez) y en Canarias (Unidad del Pueblo Canario)."]}
      ]},
      {kind:"2026", label:"Precampaña 2026", title:"Candidatura «Paz, casa, trabajo»", date:"feb. – oct. 2026", url:"https://www.democrata.es/politica/propone-irene-montero-con-quien-quiere-presentarse-claves-su-candidatura/", sections:[
        {topic:"Ejes", items:["Cinco prioridades: precios justos de la vivienda, trabajar menos para vivir mejor, bajar el coste de la vida, defender la paz y frenar la emergencia climática."]},
        {topic:"Trabajo", items:["Subir ya el salario mínimo a 1.800 € al mes (propuesta de febrero de 2026).","Reducir la jornada sin pérdida de sueldo, hacia 35 horas semanales."]},
        {topic:"Vivienda", items:["Intervenir los precios: Montero ha defendido bajar por ley el alquiler un 40%, prohibir la compra a no residentes y obligar a los fondos a ceder la mitad de sus viviendas al parque público."]},
        {topic:"Paz", items:["Contra el plan de rearme y el aumento del gasto militar."]}
      ]},
      {kind:"otro", label:"Ley de vivienda 2024", title:"Ley contra la especulación inmobiliaria (campaña europea)", date:"may. 2024", url:"https://www.eldebate.com/economia/20240518/congelar-precios-prohibir-compras-subir-impuestos-podemos-lleva-europa-ley-vivienda_198093.html", sections:[
        {topic:"Vivienda", items:["Congelar los alquileres durante toda la legislatura.","Contratos de alquiler de al menos 10 años (12 si el propietario es una empresa).","Que los grandes tenedores dediquen el 50% de sus viviendas a alquiler social (el 75% en la Sareb).","Permitir a los ayuntamientos prohibir la compra de vivienda que no sea para residir y limitar al 2% las viviendas turísticas."]}
      ]}
    ]
  },
  SALF: {
    pitch:"Programa «Contrato electoral simplificado» (10 nov.): 119 medidas en 10 compromisos. Megacárcel de 3.000 millones, suprimir el Senado, sin IRPF hasta 35.000 € de sueldo, sin cuota de autónomos ni IBI, y referéndum sobre las condiciones de la UE.",
    docs:[
      {kind:"2026", label:"Programa 29-N", isNew:true, title:"Contrato electoral simplificado", date:"10 nov. 2026", url:"https://tupapeleta.es/programa-electoral/se-acabo-la-fiesta/", more:[["Presentación (The Objective)","https://theobjective.com/espana/politica/2026-11-10/alvise-megacarcel-diputado/"]], sections:[{"topic": "El documento", "items": ["119 medidas en 10 compromisos y una «cláusula de penalización»: el sueldo de Alvise como diputado quedaría bloqueado en el Banco de España y lo perdería si vota contra sus compromisos."]},{"topic": "Principales medidas", "items": ["Megacárcel de máxima seguridad de 3.000 millones, pagada con bienes incautados al crimen organizado; corrupción imprescriptible.", "Suprimir el Senado; bajar de 22 a 10 ministerios y de 1.255 a 400 asesores.", "Sin IRPF en los primeros 35.000 € de sueldo; quitar la cuota de autónomos y el IBI.", "Primera vivienda un 35% más barata con exenciones fiscales y desalojo de okupas en 48 horas.", "Solo inmigración legal y «paralización total» con los países que no cooperen.", "Referéndum para renegociar las condiciones con la UE y, si Bruselas no acepta, otro sobre la salida.", "Pensiones con el IPC en la Constitución; servicio militar voluntario pagado."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Candidatura al 29-N", date:"5–13 oct. 2026", url:"https://www.esdiario.com/nacional/261005/199492/ardillita-vuelve-comer-nueces-alvise-lanza-29n-encabezara-lista-salf-madrid.html", more:[["Avales en Córdoba (Cordópolis)","https://cordopolis.eldiario.es/cordoba-hoy/local/partido-alvise-supera-avales-exigidos-presentara-generales-cordoba_1_13590608.html"],["Avales en Zaragoza (Aragón Digital, 13 oct.)","https://www.aragondigital.es/articulo/politica/salf-llega-zaragoza-busca-avales-presentarse-elecciones-generales/202610131208431014946.html"]], sections:[
        {topic:"Candidatura", items:["Alvise Pérez será cabeza de lista por Madrid; es la primera vez que SALF se presenta al Congreso.","Recoge avales para presentarse en más provincias: los ha superado en Córdoba y los busca en Zaragoza."]}
      ]},
      {kind:"otro", label:"Ejes 2024–2025", title:"Ejes de Se Acabó La Fiesta", date:"2024 – 2025", url:"https://www.eldebate.com/espana/20240609/quien-alvise-perez-cual-programa-electoral-acabo-fiesta-cns_203773.html", sections:[
        {topic:"Ejes", items:["Lucha contra la corrupción como medida central.","Reforma del sistema político para reducir el peso de los partidos tradicionales.","Defensa de la libertad de expresión, sobre todo en redes sociales.","Discurso que vincula inmigración e inseguridad."]}
      ]}
    ]
  },
  ERC: {
    pitch:"Independentismo de izquierdas. Apoyó la investidura de Sánchez en 2023. Gabriel Rufián repite como cabeza de lista y Podemos apoya sus listas en Cataluña. Al Senado va con EH Bildu.",
    docs:[
      {kind:"2026", label:"Programa 29-N", title:"Pel país. Per la gent. Pel futur.", date:"5 nov. 2026", url:"https://www.esquerrarepublicana.cat/documents/e2026-programa.pdf", more:[["Resumen (Tu Papeleta)","https://tupapeleta.es/programa-electoral/erc/"]], sections:[{"topic": "Principales medidas", "items": ["48 páginas. Financiación singular: Cataluña recaudaría todos sus impuestos y pagaría al Estado un porcentaje.", "Negociar un referéndum de autodeterminación con acompañamiento de la UE y el Consejo de Europa.", "Impuesto permanente a las grandes fortunas; bajar el IRPF por debajo de 35.000 € y subir al 35% el tipo máximo de las ganancias de capital.", "Salario mínimo al 60% del salario medio y uno catalán de 1.460 €; jornada de 37,5 horas.", "Pensiones con el IPC de cada territorio; −65% de emisiones en 2030; el ICO como banco público."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Listas aprobadas", date:"20–21 oct. 2026", url:"https://elespanol.com/espana/20261020/elecciones-generales-ultima-hora-directo-consejo-ministros-pedro-sanchez-actos-listas-pp-psoe-vox-pactos-electorales-voto-correo/1003744426993_10.html", more:[["El Supremo aplica la amnistía a Junqueras (Infobae, 20 oct.)","https://www.infobae.com/espana/2026/10/20/el-supremo-amnistia-a-junqueras-y-otros-tres-lideres-del-proces-tras-verse-obligado-a-asumir-la-doctrina-del-constitucional/"]], sections:[
        {topic:"Candidatura", items:["Cabezas de lista: Gabriel Rufián (Barcelona), Teresa Jordà (Girona), Inés Granollers (Lleida) y Norma Pujol (Tarragona). Incluye a cuatro independientes de Podemos.","Oriol Junqueras va en el puesto 31 por Barcelona y Raül Romeva, como primer suplente, después de que el Supremo les aplicara la amnistía y levantara su inhabilitación (resolución del 19 oct.)."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Candidatura y alianzas", date:"11–17 oct. 2026", url:"https://www.articulo14.es/politica/gabriel-rufian-lista-erc-congreso-20261011.html", more:[["Pacto con Podemos (ESdiario, 13 oct.)","https://www.esdiario.com/nacional/261013/200074/rufian-e-irene-montero-pactan-29n-dejan-frente-amplio-pelota-picada.html"],["Rufián: «He fracasado» (Orain, 16 oct.)","https://orain.eus/es/politica/2026/10/16/rufian-se-disculpa-no-lograr-una-candidatura-unitaria-la-izquierda-he-fracasado/"],["Coaliciones registradas (El Debate, 17 oct.)","https://www.eldebate.com/espana/20261017/nueve-coaliciones-registran-ante-junta-electoral-elecciones-29n_470781.html"]], sections:[
        {topic:"Candidatura", items:["Gabriel Rufián será el cabeza de lista; los órganos del partido aprueban las listas el 20 de octubre.","Rechazó integrarse en el Frente Amplio y pidió disculpas por no lograr una candidatura unitaria de la izquierda."]},
        {topic:"Alianzas", items:["Podemos no se presenta en Cataluña y apoya las listas de ERC; Rufián y Montero harán campaña juntos.","Coalición ERC-EH Bildu para el Senado en Cataluña, País Vasco y Navarra."]}
      ]},
      {kind:"2023", label:"Programa 23-J", title:"Programa electoral 2023 (132 páginas)", date:"jul. 2023", url:"https://naciodigital.cat/politica/negociar-el-referendum-i-lamnistia-i-eliminar-el-senat-les-propostes-derc-per-al-23j.html", sections:[
        {topic:"Autodeterminación", items:["Negociar con el Gobierno un referéndum de autodeterminación reconocido internacionalmente.","Ley de amnistía.","Suprimir el Senado."]},
        {topic:"Derechos", items:["Derogar la ley mordaza y la ley de extranjería.","Despenalizar las injurias a la Corona.","Voto a los 16 años."]},
        {topic:"Financiación y social", items:["Acabar con el déficit fiscal de Cataluña.","Fondo de compensación por las infraestructuras presupuestadas y no ejecutadas.","Traspasar a Cataluña el Ingreso Mínimo Vital y acabar con la infrafinanciación sanitaria."]},
        {topic:"Lengua", items:["Plena normalización del catalán, con los mismos recursos estatales que el castellano."]}
      ]}
    ]
  },
  JUNTS: {
    pitch:"Independentismo. Fue clave en la investidura de 2023, pero retiró su apoyo al Gobierno en octubre de 2025. Programa para el 29-N con el lema «Catalunya en el centro»: concierto económico, competencias de inmigración para la Generalitat y desalojo de okupas en 48 horas.",
    docs:[
      {kind:"2026", label:"Programa 29-N", isNew:true, title:"Catalunya en el centro", date:"nov. 2026", url:"https://www.elnacional.cat/uploads/s1/60/70/28/30/junts-programa-electoral-29n.pdf", more:[["Programas del 29N (ElNacional.cat)","https://www.elnacional.cat/es/politica/elecciones-generales-2026-estos-son-programas-electorales-partidos-29n_1727909_102.html"],["Comparativa de programas (Electomanía)","https://electomania.es/programas-electorales-29n-comparativa/"]], sections:[{"topic": "Principales medidas", "items": ["Concierto económico catalán con la Agència Tributària de Catalunya.", "Competencias de inmigración para la Generalitat.", "Vivienda como competencia exclusiva de la Generalitat; desalojo de okupas en 48 horas como máximo; deducción del 15% en el IRPF por alquiler o hipoteca.", "Traspaso íntegro de Rodalies y Mitjana Distància.", "Suprimir el impuesto de Sucesiones y Donaciones.", "Defensa del catalán, del derecho civil catalán y de las instituciones propias."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Cabezas de lista y Puigdemont", date:"20 oct. 2026", url:"https://www.infobae.com/espana/2026/10/20/puigdemont-entra-en-la-campana-para-el-29-n-el-lider-independentista-regresa-a-cataluna-para-salvar-a-junts-del-batacazo-que-preven-los-sondeos/", sections:[
        {topic:"Candidatura", items:["Cabezas de lista: Míriam Nogueras (Barcelona), Marta Madrenas (Girona), Josep Maria Cruset (Tarragona) e Isidre Gavín (Lleida).","Puigdemont, que ya puede volver a España, entra en la campaña en Cataluña."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Cabezas de lista", date:"8 oct. 2026", url:"https://www.diariodeleon.es/nacional/261008/2099696/junts-confirma-miriam-nogueras-candidata-29n.html", sections:[
        {topic:"Candidatura", items:["Míriam Nogueras repite como cabeza de lista por Barcelona; Marta Madrenas (Girona), Isidre Gavín (Lleida) y Josep Maria Cruset (Tarragona).","El partido destaca la cohesión de su grupo y la defensa de los intereses de Cataluña en el Congreso."]}
      ]},
      {kind:"2026", label:"Legislatura 2025–2026", title:"Propuestas durante la legislatura", date:"may. 2026", url:"https://www.elsaltodiario.com/vivienda/sumar-incluira-propuestas-junts-relanzar-prorroga-alquileres", sections:[
        {topic:"Vivienda", items:["Desgravación de alquileres e hipotecas y bonificaciones fiscales a inquilinos y pequeños propietarios.","Que los mayores de 65 que vendan su piso para pagar la residencia no paguen IRPF.","Dejar fuera de la prórroga de alquileres a quienes no estén al día de pago."]},
        {topic:"Financiación", items:["Que el Estado pague los gastos de las políticas sociales."]}
      ]},
      {kind:"2023", label:"Campaña 23-J", title:"Propuestas de campaña y condiciones de investidura", date:"jul. 2023", url:"https://junts.cat/wp-content/uploads/2026/08/MESJUNTS_28_070723.pdf", sections:[
        {topic:"Independencia", items:["La independencia como objetivo; no apoyar a ningún Gobierno español sin contrapartidas.","Tras el 23-J exigió amnistía y avances en autodeterminación para investir a Sánchez."]},
        {topic:"Economía", items:["Destinar a la Generalitat lo que Junts calcula como déficit fiscal (20.000 millones al año), para subir un 50% su presupuesto.","Eliminar el impuesto de sucesiones y reducir la cuota de autónomos."]}
      ]}
    ]
  },
  BILDU: {
    pitch:"Izquierda abertzale. Apoyó la investidura de 2023. Programa «Posible Egin. Garantía y derechos»: pensión mínima de 1.220 €, semana de 32 horas, prórroga automática de los alquileres y reconocimiento de Euskal Herria como nación. Oskar Matute encabeza la lista por Bizkaia. Al Senado va con ERC.",
    docs:[
      {kind:"2026", label:"Programa 29-N", isNew:true, title:"Posible Egin. Garantía y derechos", date:"16–19 nov. 2026", url:"https://bilbaohiria.com/euskal-herria/programa-electoral-eh-bildu-29n-pensiones-32-horas", more:[["Ejes del programa (Naiz)","https://www.naiz.eus/info/noticia/20261116/vivienda-empleo-transicion-ecosocial-y-reconocimiento-nacional-ejes-del-programa-de-eh-bildu"],["Resumen (Noticias de Navarra)","https://www.noticiasdenavarra.com/elecciones-generales/2026/11/18/eh-bildu-programa-electoral-29-11769611.html"]], sections:[{"topic": "Principales medidas", "items": ["Pensión mínima de 1.220 €, ligada al salario mínimo; viudedad y no contributivas, un 15% más; sin penalización con 40 años cotizados.", "Semana de 32 horas o de cuatro días sin bajar sueldos; salario mínimo propio para Euskadi y Navarra; despido de 45 días.", "Prórroga automática de los alquileres, subidas de como máximo el 2%, prohibir las compras especulativas de fondos e IVA del 21% al alquiler turístico.", "Más impuestos a grandes empresas, bancos y fortunas; recuperar el impuesto a las energéticas.", "Reconocer a Euskal Herria como nación con derecho a decidir; traspasar Seguridad Social, empleo, energía, inmigración, tren, aeropuertos y puertos.", "Derogar la Ley de Secretos Oficiales y acabar con el uso militar de las Bardenas."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Listas refrendadas", date:"16–19 oct. 2026", url:"https://www.pressdigital.es/articulo/politica/2026-10-19/6056791-97-bases-eh-bildu-refrendan-candidaturas-congreso-senado-lideradas-matute-bideguren", sections:[
        {topic:"Candidatura", items:["Las bases refrendan las listas con un 97% de media (17–18 oct.).","Congreso: Oskar Matute (Bizkaia), Oihana Etxebarrieta (Gipuzkoa), Mikel Otero (Álava) y Eneka Maiz (Navarra).","Senado (con ERC): Idurre Bideguren (Bizkaia), Sonia Jacinto (Gipuzkoa), Josu Estarrona (Álava) y Floren Aoiz (Navarra)."]}
      ]},
      {kind:"2026", label:"Últimos anuncios", title:"Renovación de candidaturas", date:"11–17 oct. 2026", url:"https://orain.eus/es/politica/2026/10/11/mertxe-aizpurua-no-sera-candidata-eh-bildu-al-congreso/", more:[["Coaliciones registradas (El Debate, 17 oct.)","https://www.eldebate.com/espana/20261017/nueve-coaliciones-registran-ante-junta-electoral-elecciones-29n_470781.html"]], sections:[
        {topic:"Candidatura", items:["Mertxe Aizpurua no será candidata: considera que «ha terminado un ciclo». Bildu renueva sus listas en Álava, Bizkaia, Gipuzkoa y Navarra.","Coalición ERC-EH Bildu para el Senado."]}
      ]},
      {kind:"2023", label:"Compromiso 23-J", title:"Compromiso de Euskal Herria Bildu", date:"jul. 2023", url:"https://ehbildu.eus/dokumentuak/23J-COMPROMISO-DE-EUSKAL-HERRIA-BILDU.pdf", sections:[
        {topic:"Derecho a decidir", items:["Reconocer el carácter plurinacional del Estado y una solución política basada en el derecho a decidir."]},
        {topic:"Empleo", items:["Recuperar la indemnización de 45 días por despido y los salarios de tramitación.","Jornada de 32 horas sin bajar salarios.","Salario mínimo de 1.200 €."]},
        {topic:"Pensiones", items:["Pensiones mínimas de 1.080 € de inmediato.","Ningún aumento de la edad de jubilación ni del periodo de cálculo."]},
        {topic:"Vivienda", items:["Prórroga automática de los alquileres con las mismas condiciones.","Limitar la subida de las cuotas de hipotecas de menos de 250.000 €."]},
        {topic:"Servicios públicos y clima", items:["Derogar la ley que permite privatizar la gestión sanitaria (Ley 15/1997).","Transporte público con descuentos garantizados por ley.","Neutralidad climática en 2040 y empresas públicas de electricidad."]},
        {topic:"Memoria y derechos", items:["Ampliar la Ley de Memoria Democrática.","Derogar la ley mordaza y la Ley de Secretos Oficiales."]}
      ]}
    ]
  },
  PNV: {
    pitch:"Nacionalismo vasco de centroderecha. Apoyó la investidura de 2023 y se abstuvo en la ley de vivienda del PP en 2026.",
    docs:[
      {kind:"2026", label:"Programa 29-N", title:"Cinco compromisos y 30 iniciativas", date:"9 nov. 2026", url:"https://www.democrata.es/en/politics/the-pnv-reaffirms-in-its-program-the-right-to-decide-national-recognition-and-a-new-political-status/", more:[["Impuesto eléctrico al 0,5% (Demócrata)","https://www.democrata.es/politica/pnv-plantea-bajar-al-0-5-el-impuesto-electrico-y-acelerar-las-inversiones-en-redes/"]], sections:[{"topic": "Principales medidas", "items": ["Derecho a decidir, reconocimiento nacional y un nuevo estatus político; cumplir el Estatuto de Gernika y defender el Concierto Económico.", "Bajar el impuesto eléctrico al 0,5% y acelerar las inversiones en redes.", "Nueva Ley de Secretos Oficiales y desclasificar documentos.", "Se compromete a no facilitar nunca un Gobierno de PP y Vox."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Listas aprobadas", date:"17 oct. 2026", url:"https://www.eldiario.es/euskadi/pnv-confirma-maribel-vaquero-idoia-sagastizabal-gorka-urtaran-cabezas-lista-congreso_1_13594008.html", sections:[
        {topic:"Candidatura", items:["Aprueba sus listas por unanimidad. Cabezas de lista al Congreso: Maribel Vaquero (Gipuzkoa), Idoia Sagastizabal (Bizkaia) y Gorka Urtaran (Álava)."]}
      ]},
      {kind:"2023", label:"Programa 23-J", title:"«Con voz propia»: programa electoral 2023", date:"jul. 2023", url:"https://eaj-pnv.eus/es/adjuntos-documentos/20945/pdf/con-voz-propia-programa-electoral-23-j", sections:[
        {topic:"Autogobierno", items:["Transferir el régimen económico de la Seguridad Social, como prevé el Estatuto de Gernika.","Completar las transferencias pendientes y participación directa de Euskadi en la UE."]},
        {topic:"Concierto Económico", items:["Defender el Concierto y que las haciendas vascas puedan adaptar los nuevos impuestos estatales.","Capacidad normativa vasca sobre el IVA."]},
        {topic:"Economía y energía", items:["Menos burocracia en los fondos europeos.","Proteger la industria frente al coste energético; hidrógeno verde y eólica marina."]},
        {topic:"Social", items:["Mantener los bonos sociales eléctrico y térmico.","Derecho al olvido oncológico ante bancos y aseguradoras."]},
        {topic:"Instituciones", items:["Nueva Ley de Secretos Oficiales con desclasificación automática.","Actualizar el marco del CNI, eliminar aforamientos y regular los lobbies."]}
      ]}
    ]
  },
  BNG: {
    pitch:"Nacionalismo gallego de izquierdas. Apoyó la investidura de 2023 y pide más regulación del alquiler.",
    docs:[
      {kind:"2026", label:"Programa 29-N", title:"Programa electoral. 29N. Xerais 2026", date:"3 nov. 2026", url:"https://www.politicaelectoral.com/es/espana/generales-2026/nacional/bng", sections:[{"topic": "Principales medidas", "items": ["91 páginas. Concierto económico y hacienda gallega propia.", "Completar el traspaso de la AP-9 y anular la prórroga de la concesión del año 2000.", "Gallego oficial en la UE y en la justicia; que cuente para la nacionalidad.", "Topar por ley el alquiler, 3% de los Presupuestos para vivienda pública de alquiler y canon a las viviendas vacías de grandes propietarios.", "Derogar las reformas de pensiones de 2011 a 2023, jubilación voluntaria con 35 años cotizados y jornada de 35 horas."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Mensajes de precampaña", date:"18 oct. 2026", url:"https://www.elprogreso.es/articulo/espana/directo-carrera-29-n/202610171251242006667.html", sections:[
        {topic:"Galicia", items:["Néstor Rego pide llevar a las urnas el rechazo a la mina de Touro-O Pino y a la planta de Altri."]}
      ]},
      {kind:"2023", label:"Programa 23-J", title:"Programa electoral 2023", date:"jul. 2023", url:"https://www.bng.gal/media/bnggaliza/files/2023/07/05/23_bng_xerais_programa.pdf", sections:[
        {topic:"Autogobierno", items:["Transferir a Galicia la Seguridad Social, las relaciones laborales y la seguridad (Policía Galega).","Hacienda gallega con un modelo de concierto económico."]},
        {topic:"Impuestos", items:["IRPF más progresivo, con menos tributación del trabajo y más del capital.","Rebaja permanente del IVA de alimentos básicos, transporte y suministros."]},
        {topic:"Energía e industria", items:["Tarifa eléctrica gallega.","Declarar la costa gallega no apta para la eólica marina; complejo industrial en Navantia Ferrol."]},
        {topic:"Vivienda y servicios", items:["Inversión en vivienda de 250 € por habitante y viviendas de la Sareb para el instituto gallego de vivienda.","Educación pública gratuita de 0 a 18 años, con el 7% del PIB."]},
        {topic:"Otros", items:["Transferir y nacionalizar las autopistas AP-9 y AP-53.","Derogar la reforma laboral y la ley mordaza; jubilación a los 65."]}
      ]}
    ]
  },
  CC: {
    pitch:"Nacionalismo canario. Apoyó la investidura de 2023 a cambio de la «Agenda Canaria». Para el 29-N concurre como Coalición Canarias-Municipalistas Primero.",
    docs:[
      {kind:"2026", label:"Programa 29-N", title:"Programa para el 29-N", date:"9 nov. 2026", url:"https://votoclaro.app/", sections:[{"topic": "El documento", "items": ["23 páginas, publicado el 9 de noviembre. No hemos podido revisar todavía su contenido."]}]},
      {kind:"2026", label:"Últimos anuncios", title:"Coalición registrada", date:"16–17 oct. 2026", url:"https://www.eldebate.com/espana/20261017/nueve-coaliciones-registran-ante-junta-electoral-elecciones-29n_470781.html", sections:[
        {topic:"Candidatura", items:["Coalición Canarias-Municipalistas Primero: Congreso por Canarias y Senado por Tenerife, Gran Canaria, Fuerteventura, Lanzarote, La Palma y La Gomera."]}
      ]},
      {kind:"2023", label:"Manifiesto 23-J", title:"52 compromisos con Canarias (manifiesto conjunto)", date:"26 jun. 2023", url:"https://www.redaccionmedica.com/contenido/images/00_COALICION%20POR%20CANARIAS.pdf", sections:[
        {topic:"Autogobierno", items:["Grupo parlamentario canario propio en Congreso y Senado.","No apoyar Presupuestos que incumplan el Régimen Económico y Fiscal (REF).","Desarrollar el Estatuto de 2018, incluida la gestión del litoral."]},
        {topic:"Transporte", items:["Mantener la bonificación del 100% en guaguas y tranvías.","Precios máximos en rutas aéreas y marítimas de servicio público.","Incluir los trenes de Gran Canaria y Tenerife en la red de ADIF."]},
        {topic:"Servicios y empleo", items:["Financiación de sanidad, educación y servicios sociales separada del REF; que el Estado pague el 50% de la dependencia.","Educación 0-3 gratuita.","Planes de empleo específicos para Canarias."]},
        {topic:"Exterior", items:["Exención para Canarias de la nueva tasa verde a los vuelos.","Voz propia en las negociaciones con Marruecos sobre aguas y migración."]}
      ]}
    ]
  },
  CFV: {
    pitch:"Coalición de la izquierda valenciana: Compromís, Podemos, Esquerra Unida (IU) y ERPV. Es la única lista a la izquierda del PSOE en la C. Valenciana. En 2023 Compromís concurrió dentro de Sumar.",
    docs:[
      {kind:"2026", label:"Últimos anuncios", title:"Coalición Compromís-Front Valencià", date:"16–17 oct. 2026", url:"https://www.elsaltodiario.com/pais-valenciano/izquierda-valenciana-concurrira-unida-generales-siglas-compromis-front-valencia", more:[["EUPV acepta la coalición (Alicante Plaza, 16 oct.)","https://alicanteplaza.es/alicanteplaza/comunitat-valenciana/reconciliacion-in-extremis-en-la-izquierda-eupv-acepta-la-ultima-oferta-de-compromis-e-iran-en-coalicion"],["Coaliciones registradas (El Debate, 17 oct.)","https://www.eldebate.com/espana/20261017/nueve-coaliciones-registran-ante-junta-electoral-elecciones-29n_470781.html"]], sections:[
        {topic:"Candidatura", items:["Valencia: Àgueda Micó y Alberto Ibáñez (Compromís) en los dos primeros puestos; EUPV, el tercero.","Alicante: María Teresa Pérez (Podemos). Castellón: encabeza Compromís.","«Front» no supone integrarse en el Frente Amplio: la coalición es solo valenciana y solo para el Congreso."]},
        {topic:"Senado", items:["Las listas al Senado dependen de un posible pacto con el PSOE."]}
      ]}
    ]
  },
  UPC: {
    pitch:"Coalición canaria de Nueva Canarias-Bloque Canarista, Podemos, Movimiento Sumar e IU Canaria, para el Congreso y el Senado.",
    docs:[
      {kind:"2026", label:"Últimos anuncios", title:"Coalición Unidad del Pueblo Canario", date:"16–17 oct. 2026", url:"https://www.eldebate.com/espana/20261017/nueve-coaliciones-registran-ante-junta-electoral-elecciones-29n_470781.html", more:[["Listas a la izquierda del PSOE (Infobae, 17 oct.)","https://www.infobae.com/espana/2026/10/17/asi-quedan-los-acuerdos-de-la-izquierda-para-las-elecciones-generales-del-29-n-estas-son-las-listas-a-la-izquierda-del-psoe-en-cada-comunidad-autonoma/"]], sections:[
        {topic:"Candidatura", items:["Registrada ante la Junta Electoral Central para el Congreso y el Senado.","Es el único territorio donde Podemos y los partidos del Frente Amplio van juntos."]}
      ]}
    ]
  },
  UPN: {
    pitch:"Regionalismo navarro de centroderecha. Votó a favor de la ley de vivienda del PP en 2026.",
    docs:[
      {kind:"2023", label:"Programa 23-J", title:"Programa electoral 2023", date:"jul. 2023", url:"https://www.upn.org/wp-content/uploads/2023/07/Programa-Generales-23J_V2-1.pdf", sections:[
        {topic:"Régimen foral", items:["Navarra como Comunidad Foral diferenciada; defender sus competencias.","Suprimir la Disposición Transitoria Cuarta de la Constitución.","Que el Gobierno de España no dependa de EH Bildu ni de los independentistas."]},
        {topic:"Infraestructuras", items:["Segunda fase del Canal de Navarra y ampliar a 50 años el pago del canon.","Tren de alta velocidad hasta Pamplona y autovía Tudela–Medinaceli."]},
        {topic:"Educación y vivienda", items:["Libertad de elección de centro y derogar la LOMLOE.","Derogar la Ley de Vivienda."]}
      ]}
    ]
  }
};
const PROGRAM_PARTIES = ["PP","PSOE","VOX","FA","POD","SALF","ERC","JUNTS","BILDU","PNV","BNG","CC","CFV","UPC","UPN"];

const MINOR_NOTES = {
  ERC:PROGRAMS.ERC.pitch, JUNTS:PROGRAMS.JUNTS.pitch, BILDU:PROGRAMS.BILDU.pitch, PNV:PROGRAMS.PNV.pitch, BNG:PROGRAMS.BNG.pitch, CC:PROGRAMS.CC.pitch, UPN:PROGRAMS.UPN.pitch, CFV:PROGRAMS.CFV.pitch, UPC:PROGRAMS.UPC.pitch,
  AA:"Izquierda andalucista. Va sola en las 8 provincias andaluzas, con cabezas de lista sin experiencia institucional (siete mujeres y un hombre), y rechazó integrarse en el Frente Amplio. Algunas encuestas le dan 1–3 escaños.",
  D21:"Partido nuevo de Miriam González con Ciudadanos y UCIN. Solo se presenta en Madrid y Barcelona. Propone un plan nacional de construcción de barrios, quitar los impuestos de vivienda a menores de 35 años, despolitizar el CGPJ, eliminar aforamientos y cortar subvenciones a partidos.",
  AC:"No se presenta al 29-N: Sílvia Orriols descarta ir al Congreso porque busca la independencia «desde Cataluña». Las encuestas que la incluían le daban 1–4 escaños."
};

/* ---------- Comparador por temas: [etiqueta, texto] ---------- */
const TOPICS = [
  {id:"vivienda", name:"Vivienda", rows:{
    PP:[["2026","Programa: 1 millón de viviendas, licencias en tres meses con silencio positivo, IVA del 4% en la primera vivienda para menores de 40, avales de hasta el 20% para la entrada, «Hucha Hogar Joven», derogar la Ley de Vivienda y desalojo de okupas en 48 h. Vicepresidencia con «mando único» de vivienda."],["2023","Pacto de Estado, avales hasta 35 años y desalojo de okupas en 24 h."]],
    PSOE:[["2026","Programa: vivienda como derecho fundamental, 1% del PIB al año, 100.000 viviendas públicas, préstamos de hasta 50.000 € sin intereses, congelar alquileres por encima del índice en zonas tensionadas, impuesto a fondos con pisos sin alquilar y desalojo de okupas en 48 h."],["2024","Parque público de al menos el 6% y 1,5 millones de viviendas rehabilitadas en 2030."],["2023","183.000 viviendas públicas de alquiler."]],
    VOX:[["2026","Programa: derogar la Ley de Vivienda, IVA del 0% en la primera vivienda nueva, sin ITP en la primera usada, desalojo de okupas en menos de 24 h, prioridad de los españoles en vivienda protegida y prohibir alquilar a irregulares."],["2023","Sin IVA en la primera vivienda, deducción por vivienda y derogar la ley de vivienda y el control de rentas."]],
    FA:[["2026","Programa: prohibir que los fondos compren vivienda, controlar los pisos turísticos, vivienda pública que no pase al mercado libre y mantener las prórrogas de alquiler. Colau propone además expropiar unas 100.000 viviendas a grandes fondos."],["2023","2 millones de viviendas sociales en 10 años y alquiler social obligatorio para grandes tenedores."]],
    POD:[["2026","Programa: bajar los alquileres un 40% por ley, contratos indefinidos, expropiar a grandes propietarios y prohibir pisos turísticos y compras que no sean para vivir."],["2024","Congelar alquileres y contratos de 10 años."]],
    SALF:[["2026","Programa: primera vivienda un 35% más barata con exenciones fiscales y desalojo de okupas en 48 h."]]}},
  {id:"impuestos", name:"Impuestos", rows:{
    PP:[["2026","Programa: deflactar el IRPF, salario mínimo sin IRPF, IRPF rebajado para jóvenes de 18 a 35 años, IVA del 0% en alimentos básicos, cuota cero el primer año para autónomos y quitar el impuesto del 7% a la generación eléctrica."],["2025","Revisar las 97 subidas de impuestos y bajarlos."],["2023","Rebajar el IRPF a rentas de menos de 40.000 €."]],
    PSOE:[["2026","Programa: 35% máximo para rentas del capital de más de 300.000 €, tasa Tobin al 0,4%, impuestos a grandes tecnológicas, jets privados y viajes de lujo, y deducciones de IRPF para rentas medias y bajas."],["2024","Reforma fiscal más progresiva, sin competencia a la baja en Patrimonio y Sucesiones; fiscalidad ambiental con bono climático."],["2026","IVA del 10% a pisos turísticos y bonificaciones a inquilinos."]],
    VOX:[["2026","Programa: bajar IRPF (menos cuanto más hijos), IVA y Sociedades, suprimir Sucesiones y gravar las remesas."],["2023","IRPF de dos tipos (15% y 25%), suprimir Patrimonio, Sucesiones y plusvalía, Sociedades al 15%."]],
    FA:[["2023","Impuesto permanente a grandes fortunas, IRPF del 52% por encima de 300.000 € y herencia universal de 20.000 €."]],
    POD:[["2026","Programa: más impuestos a grandes fortunas, bancos y energéticas; igualar la tributación del capital y del trabajo; bajar el IVA de peluquerías, veterinarios y cultura."]],
    SALF:[["2026","Programa: sin IRPF hasta 35.000 € de sueldo, sin cuota de autónomos y sin IBI."]]}},
  {id:"empleo", name:"Trabajo y salarios", rows:{
    PP:[["2026","Bonificar al 100% la cotización del primer empleado de un autónomo, ampliar el límite de horas extra, que las mutuas puedan dar altas médicas e IRPF rebajado para jóvenes."],["2025","Subir el salario mínimo con acuerdo social y que el subsidio no compita con el empleo."],["voto","Votó contra la jornada de 37,5 h (2025)."]],
    PSOE:[["2026","Programa: 37,5 h y después 35, salario mínimo por encima del 60% del salario medio, reforma del despido improcedente y más impuestos a cotizadas con sueldos directivos de más de 100 veces la mediana."],["2024","Jornada media de 36 h en 2030 y reparto de beneficios en grandes empresas."],["2023","Salario mínimo por ley al 60% del salario medio; paro al 8%."]],
    VOX:[["2026","Programa: derogar la legislación laboral del Gobierno y cuota cero para autónomos que no lleguen al salario mínimo."],["2023","Derogar la reforma laboral y bonificar el 100% de las cotizaciones el primer año en contratos indefinidos."],["voto","Votó contra la jornada de 37,5 h (2025)."]],
    FA:[["2026","Programa: jornada de 37,5 h, más subidas del salario mínimo y permisos para cuidar también a amigos."],["2023","37,5 h y después 32 h; paro al 7%."]],
    POD:[["2026","Programa: 30 horas (empezando por 35), salario mínimo de 1.800 €, salarios ligados al coste de la vida y despido de 45 días."]],
    SALF:[]}},
  {id:"pensiones", name:"Pensiones y familias", rows:{
    PP:[["2026","Pensiones con el IPC y Pacto de Toledo; el Estado pagaría el 50% de la dependencia; deducción familiar reembolsable cobrada cada mes."],["2025","Garantizar la actualización de las pensiones y su viabilidad; apoyo a la natalidad."]],
    PSOE:[["2026","Programa: pensiones con el IPC en la Constitución, «Cuenta de Futuro» de 1.000 € por bebé y bono social único."],["2023","Pensiones con el IPC por ley y 5.000 millones al año al fondo de reserva; permisos de nacimiento de 20 semanas."]],
    VOX:[["2026","Programa: sostenibilidad vía crecimiento, empleo y natalidad; ya no incluye el modelo mixto de 2025; ingreso mínimo vital solo para españoles."],["2023","Pensiones contributivas sin IRPF y deducción por nacimiento de 1.200 a 2.750 €."]],
    FA:[["2026","Programa: prestación de 200 € al mes por cada menor. Antes: jubilación como máximo a los 65 y ninguna pensión bajo el salario mínimo."],["2023","Pensiones mínimas por encima del umbral de pobreza y 200 € al mes por hijo."]],
    POD:[["2026","Programa: jubilación a los 63, sin penalización con 40 años cotizados y prestación por crianza hasta los 21 años."]],
    SALF:[["2026","Programa: pensiones con el IPC y prohibición de recortarlas, en la Constitución."]]}},
  {id:"sanidad", name:"Sanidad y educación", rows:{
    PP:[["2026","4.500 médicos más de primaria, ley de paliativos, 0–3 gratis, sustituir la LOMLOE, PAU común y sin redes sociales antes de los 14 años."],["2025","Afrontar la falta de médicos y financiar la ley ELA; ley de lenguas con enseñanza en español."],["2023","Plan de choque de especialistas, 0-3 gratuito y EBAU común."]],
    PSOE:[["2026","Programa: sanidad pública en torno al 7% del PIB, dentista público gradual, psicología en 30 días, 0–3 universal y primera matrícula gratis en la universidad pública."],["2023","Dentista, fisio y psicología en la sanidad pública, plazos máximos por ley, 250.000 plazas de FP y matrícula gratis aprobando a la primera."]],
    VOX:[["2026","Programa: sanidad ordinaria solo para residentes legales, derogar la LOMLOE, reválidas, prueba única de acceso, español en toda España y límite de alumnos «de otras culturas» por aula."],["2023","Recentralizar sanidad y educación, conciertos para las listas de espera, cheque escolar y derogar las leyes de eutanasia y aborto."]],
    FA:[["2023","Medio punto más de PIB en sanidad al año, dental y psicoterapia públicas, 0-3 gratuito y 7% del PIB en educación."]],
    POD:[["2026","Programa: primaria en 48 horas, 25% del gasto sanitario para primaria, dentista, óptica y audición públicas y libros de texto gratis."]],
    SALF:[]}},
  {id:"inmigracion", name:"Inmigración", rows:{
    PP:[["2026","Autoridad única de inmigración, identificación en 7 días, prohibir por ley las regularizaciones masivas, visado por puntos y cuotas, expulsión por delitos graves y prohibir el burka y el niqab."]],
    PSOE:[["2026","Programa: Plan de Integración y Ciudadanía con 500 millones, contratación en origen y más vías de asilo."],["2024","Canales de migración segura y ordenada."]],
    VOX:[["2026","Programa: repatriar a irregulares, «remigración», suprimir el arraigo, prohibir regularizaciones masivas, devolver a los menores no acompañados e impuesto a las remesas."],["2023","Repatriar a menores extranjeros y sanidad solo de urgencias para irregulares."]],
    FA:[["2026","Apoya la regularización y rechaza el visado por puntos del PP."]],
    POD:[["2026","Programa: regularización permanente por arraigo, voto de los residentes extranjeros, cierre de los CIE y derogar el Pacto europeo de Migración."]],
    SALF:[["2026","Programa: solo inmigración legal y «paralización total» con los países que no cooperen."],["2025","Vincula inmigración e inseguridad, sin medidas concretas."]]}},
  {id:"territorial", name:"Modelo territorial", rows:{
    PP:[["2026","Nueva financiación autonómica en el Consejo de Política Fiscal y Financiera, sin acuerdos bilaterales; recuperar la sedición y el referéndum ilegal como delitos."],["2023","Reformar el Código Penal en sedición, malversación y referéndum ilegal."]],
    PSOE:[["2024","Más recursos para todas las comunidades, federalizar la Agencia Tributaria y Senado territorial."]],
    VOX:[["2023","Estado unitario, suspender autonomías que atenten contra la unidad e integrar las policías autonómicas."]],
    FA:[["2023","España plurinacional y consulta en Cataluña sobre el acuerdo de la mesa de diálogo."]],
    POD:[["2026","Programa: España plurinacional y república."]],
    SALF:[]}},
  {id:"instituciones", name:"Instituciones y justicia", rows:{
    PP:[["2026","Derogar la amnistía, jueces eligen a 12 vocales del CGPJ, fiscal general con mandato único de 5 años, elecciones tras dos prórrogas presupuestarias, auditar el CIS y reformar RTVE."],["2025","Cargos por mérito, reformar CGPJ, Constitucional y Fiscalía, y elecciones si no hay Presupuestos."],["2023","Derogar la Ley de Memoria Democrática."]],
    PSOE:[["2026","Programa: nueva ley que sustituya a la «ley mordaza», Agencia de Integridad Pública, ley de lobbies y aborto y eutanasia en la Constitución."],["2023","Debates electorales obligatorios y fin de aforamientos no ligados al cargo."],["2024","Voto a los 16 años y blindar derechos en la Constitución."]],
    VOX:[["2026","Programa: auditoría de las administraciones, tres normas derogadas por cada ley nueva, menos subvenciones a partidos y sindicatos, derogar la Ley de Memoria y las leyes de género."],["2023","Suprimir subvenciones a partidos y sindicatos, cerrar televisiones autonómicas y recuperar el delito de sedición."]],
    FA:[["2023","Prohibir las pelotas de goma y castigar las devoluciones en caliente."]],
    POD:[["2026","Programa: proceso constituyente hacia una república, derogar la «ley mordaza», sin aforamientos y voto a los 16."]],
    SALF:[["2026","Programa: suprimir el Senado, 10 ministerios, 400 asesores, megacárcel de 3.000 millones y corrupción imprescriptible."],["2025","Lucha anticorrupción y reforma del sistema político."]]}},
  {id:"clima", name:"Clima y energía", rows:{
    PP:[["2026","Mantener las nucleares (anular el calendario de cierre), plan contra apagones y Pacto Nacional del Agua de hasta 40.000 millones."],["2025","Plan Nacional del Agua."],["2023","Desbloquear renovables y retirar la intervención en el mercado eléctrico."]],
    PSOE:[["2026","Programa: mantener el cierre nuclear en 2035 y 81% de electricidad renovable en 2030."],["2024","80% de electricidad renovable en 2030, desaladoras y bono climático."],["2023","Que los vecinos cobren el 10% de los beneficios de las renovables cercanas."]],
    VOX:[["2026","Programa: mantener y ampliar las nucleares, bajar los impuestos de la luz, rechazar el Pacto Verde y la Agenda 2030 y quitar las zonas de bajas emisiones."],["2023","Contra la prohibición del motor de combustión en 2035 y eliminar los impuestos «verdes»."]],
    FA:[["2023","500.000 empleos verdes."]],
    POD:[["2026","Programa: eléctrica pública, nacionalizar Repsol, topes a los precios de la energía y gravar a las grandes contaminantes."]],
    SALF:[]}},
  {id:"defensa", name:"Defensa y exterior", rows:{
    PP:[["2026","Mantener el apoyo a Ucrania y pedir a la UE un trato de frontera exterior para Ceuta y Melilla."],["2023","Fuerzas Armadas hasta 140.000 efectivos."],["2025","Posición «firme y fiable» en los compromisos internacionales."]],
    PSOE:[["2026","Programa: rechaza el 5% del PIB en defensa; defensa europea común y reconocimiento de Palestina."],["2024","Más integración europea en defensa, apoyo a Ucrania y dos Estados en Israel y Palestina."]],
    VOX:[["2026","Programa: militarizar las fronteras de Ceuta y Melilla, revisar la relación con Marruecos y presionar para recuperar Gibraltar."],["2023","Recuperar Gibraltar, Ceuta y Melilla en la OTAN y más gasto en defensa."]],
    FA:[["2026","Contra aumentar el gasto militar."]],
    POD:[["2026","Programa: salir de la OTAN, cerrar Rota y Morón, deshacer la subida del gasto militar y estatuto de neutralidad."]],
    SALF:[["2026","Programa: referéndum para renegociar con la UE y servicio militar voluntario pagado."]]}}
];

/* ---------- Senado ---------- */
const SEN_2023 = {"Almería":{"PP":3,"PSOE":1},"Cádiz":{"PP":3,"PSOE":1},"Córdoba":{"PP":3,"PSOE":1},"Granada":{"PP":3,"PSOE":1},"Huelva":{"PP":2,"PSOE":2},"Jaén":{"PP":3,"PSOE":1},"Málaga":{"PP":3,"PSOE":1},"Sevilla":{"PSOE":3,"PP":1},"Huesca":{"PP":3,"PSOE":1},"Teruel":{"PP":3,"PSOE":1},"Zaragoza":{"PP":3,"PSOE":1},"Asturias":{"PP":3,"PSOE":1},"Mallorca":{"PP":2,"PSOE":1},"Menorca":{"PP":1},"Ibiza":{"PSOE":1},"Gran Canaria":{"PSOE":2,"PP":1},"Tenerife":{"PSOE":2,"PP":1},"Lanzarote":{"PSOE":1},"Fuerteventura":{"PSOE":1},"La Palma":{"PSOE":1},"La Gomera":{"ASG":1},"El Hierro":{"AHI":1},"Cantabria":{"PP":3,"PSOE":1},"Albacete":{"PP":3,"PSOE":1},"Ciudad Real":{"PP":3,"PSOE":1},"Cuenca":{"PP":3,"PSOE":1},"Guadalajara":{"PP":3,"PSOE":1},"Toledo":{"PP":3,"PSOE":1},"Ávila":{"PP":3,"PSOE":1},"Burgos":{"PP":3,"PSOE":1},"León":{"PP":3,"PSOE":1},"Palencia":{"PP":3,"PSOE":1},"Salamanca":{"PP":3,"PSOE":1},"Segovia":{"PP":3,"PSOE":1},"Soria":{"PP":3,"PSOE":1},"Valladolid":{"PP":3,"PSOE":1},"Zamora":{"PP":3,"PSOE":1},"Barcelona":{"PSOE":3,"ERC":1},"Girona":{"PSOE":3,"JUNTS":1},"Lleida":{"PSOE":3,"ERC":1},"Tarragona":{"PSOE":3,"ERC":1},"Alicante":{"PP":3,"PSOE":1},"Castellón":{"PP":3,"PSOE":1},"Valencia":{"PP":2,"PSOE":2},"Badajoz":{"PP":2,"PSOE":2},"Cáceres":{"PP":2,"PSOE":2},"A Coruña":{"PP":3,"PSOE":1},"Lugo":{"PP":3,"PSOE":1},"Ourense":{"PP":3,"PSOE":1},"Pontevedra":{"PP":3,"PSOE":1},"Madrid":{"PP":3,"PSOE":1},"Murcia":{"PP":3,"PSOE":1},"Navarra":{"PSOE":3,"UPN":1},"Álava":{"PSOE":3,"BILDU":1},"Bizkaia":{"PNV":3,"PSOE":1},"Gipuzkoa":{"BILDU":3,"PNV":1},"La Rioja":{"PP":3,"PSOE":1},"Ceuta":{"PP":2},"Melilla":{"PP":2}}; // Ibiza: coalición progresista (PSOE, Sumar, EUIB, Ara Eivissa) por Ibiza-Formentera
/* Senadores designados por los parlamentos autonómicos (no cambian con las generales). Fuente: senado.es y Europa Press, oct. 2026 */
const DESIGNATED = {total:58, by:{PP:23,PSOE:19,VOX:5,JUNTS:3,ERC:1,BILDU:1,PNV:1,BNG:1,CC:1,CFV:1,FA:1,GBAI:1}, note:"Compromís (1) y Más Madrid (1) aparecen con Compromís-Front Valencià y Frente Amplio."};
const SENATE_FACTS = {elected:209, total:267, majority:134, elected23:208, total23:266, now:{PP:143,PSOE:91,BILDU:5,PNV:5,VOX:5,ERC:4,JUNTS:4,UPN:1,BNG:1,CC:1,CFV:1,FA:1,GBAI:1,ASG:1,AHI:1,IND:1}};
const SEN_2023_TOTALS = {PP:120,PSOE:72,BILDU:4,PNV:4,ERC:3,JUNTS:1,UPN:1,IBIZA:1,ASG:1,AHI:1};
const SEN_PACTS = [
  {name:"Senado de Progreso", parties:"PSOE, IU, Movimiento Sumar, Más Madrid, Compromís, Chunta Aragonesista y Batzarre", scope:"Toda España salvo Cataluña, Baleares y Canarias (también País Vasco, Navarra, Ceuta y Melilla)", how:"Sustituye a las listas del PSOE al Senado. Reparto general: el PSOE pone el 1.º y el 3.º candidato y los socios el 2.º. En Badajoz, Cáceres y Huelva el PSOE pone el 1.º y el 2.º; en Álava y Sevilla, los tres. En Galicia el PSdeG encabeza y el Frente Amplio va 2.º; en Aragón el 2.º es de IU (Huesca) o de CHA (Zaragoza y Teruel); en Castilla y León, del Frente Amplio en las nueve provincias. C. Valenciana: el PSPV pone el 1.º y el 3.º; el 2.º es de Compromís en Valencia (Isaura Navarro) y Alicante (Inmaculada Orozco) y de EU en Castellón (David Lluch). El PSOE encabeza todas las listas y el Frente Amplio tiene en torno al 30% de los puestos.", aim:"Disputar al PP la mayoría absoluta que tiene en el Senado.", src:"https://www.nuevatribuna.es/articulo/actualidad/senadoras-senadores-democracia-celebra-que-hayan-conseguido-listas-unitarias-izquierda-senado/20261017090815255307.html"},
  {name:"Pactos insulares en Baleares", parties:"PSIB-PSOE con MÉS, Sumar, EU y otros partidos de cada isla", scope:"Mallorca, Menorca, Ibiza y Formentera", how:"Mallorca: «Acord de Progrés per Mallorca» (PSIB, MÉS, Sumar y EU), con Catalina Cladera. Ibiza: el independiente Juanjo Ferrer, con PSOE, Ara Eivissa, IU y Podemos. Formentera: «Formentera al Senat» (PSOE, Gent per Formentera y Sumar). Menorca: acuerdo PSOE–Més, sin cerrar.", src:"https://canal4diario.com/29n/2026/10/18/psib-mes-sumar-y-esquerra-unida-concurriran-juntos-al-senado-bajo-la-marca-acord-de-progres-per-mallorca/"},
  {name:"ERC-EH Bildu", parties:"ERC y EH Bildu", scope:"Cataluña, País Vasco y Navarra", how:"Repiten la lista conjunta. Encabezan por Bildu Josu Estarrona (Álava), Idurre Bideguren (Bizkaia), Sonia Jacinto (Gipuzkoa) y Floren Aoiz (Navarra).", src:"https://www.infobae.com/america/agencias/2026/10/17/registradas-en-la-jec-nueve-coaliciones-electorales-dos-para-el-congreso-tres-para-el-senado-y-cuatro-autonomicas/"},
  {name:"Comuns-Front Ampli per la democràcia", parties:"Catalunya en Comú y Comuns", scope:"Cataluña (solo Senado): Barcelona", how:"En Cataluña no hay Senado de Progreso. El 27 de octubre los Comuns anunciaron que retiran sus listas al Senado en Girona, Lleida y Tarragona para apoyar al PSC; a cambio, el PSC designará a un senador autonómico propuesto por los Comuns. El BOE del 28 de octubre aún recoge esas tres listas: la retirada se verá en la proclamación del 2 de noviembre. En Barcelona mantienen su lista.", src:"https://www.diariojaen.es/espana/los-comuns-retiran-su-candidatura-al-senado-en-girtona-tarragona-y-lleida-tras-un-acuerdo-con-el-psc-KB11677591"},
  {name:"Unidad del Pueblo Canario", parties:"NC-Bloque Canarista, Podemos, Movimiento Sumar e IU Canaria", scope:"Canarias (Congreso y Senado)", how:"En Canarias el PSOE va solo al Senado, salvo un pacto progresista en La Gomera.", src:"https://www.infobae.com/america/agencias/2026/10/17/registradas-en-la-jec-nueve-coaliciones-electorales-dos-para-el-congreso-tres-para-el-senado-y-cuatro-autonomicas/"},
  {name:"CC-Municipalistas Primero", parties:"Coalición Canaria y Municipalistas Primero", scope:"Tenerife, Gran Canaria, Fuerteventura, Lanzarote, La Palma y La Gomera", how:"No se presenta en El Hierro, donde AHI propone repetir con Javier Armas. En La Gomera, ASG presenta a Yaiza Castilla.", src:"https://www.eldebate.com/espana/20261017/nueve-coaliciones-registran-ante-junta-electoral-elecciones-29n_470781.html"},
  {name:"UPN-PP", parties:"UPN y PP («Unión del Pueblo Navarro en coalición con el Partido Popular»)", scope:"Navarra (Congreso y Senado)", how:"Al Congreso, UPN encabeza con una mujer; el PP lleva el 2.º (Sergio Sayas), el 3.º y el 5.º, y UPN el 4.º. Al Senado, UPN pone el 1.º y el 3.º candidato y el PP el 2.º. En 2023 fueron por separado y sacaron un diputado cada uno. En Formentera el PP va con Compromís per Formentera («Sa Unió»).", src:"https://www.vozpopuli.com/espana/politica/elecciones-generales-del-29-n-en-directo-ultima-hora-de-las-listas-electorales-sanchez-y-feijoo.html"},
  {name:"Acuerdo PP–Vox", parties:"PP y Vox (no es una coalición: cada uno presenta sus listas)", scope:"Senado: 6 provincias sin Vox, 14 con un solo candidato de Vox y 3 sin PP", how:"Vox no presenta lista en Cádiz, Valencia, Castellón, Baleares (Mallorca, Menorca, Ibiza y Formentera) y Canarias (todas las islas); allí el PP incluye en su lista a un independiente propuesto por Vox. En Sevilla, Huelva, Granada, Jaén, Badajoz, Cáceres, Asturias, Álava, Bizkaia, Huesca, Zaragoza, Alicante, Cuenca y Pontevedra Vox presenta un solo candidato, para que sus votantes puedan marcarlo y dar los otros dos votos al PP (según el BOE; en el anuncio se citó Navarra en lugar de Bizkaia, pero en Navarra Vox lleva tres candidatos). El PP no se presenta en Gipuzkoa, Girona y Tarragona. En las otras 23 provincias, cada uno va con normalidad. Lo anunciaron el 26 de octubre Miguel Tellado (PP) e Ignacio Garriga (Vox). Solo afecta al Senado.", aim:"Mantener la mayoría del PP frente al Senado de Progreso y acercarse a los tres quintos (161 de 267), que permiten, entre otras cosas, designar magistrados del Tribunal Constitucional.", src:"https://www.elespanol.com/espana/politica/20261026/pp-vox-llegan-acuerdo-listas-senado-abascal-retiran-provincias-feijoo/1003744434759_0.html"},
  {name:"Coalición Existe", parties:"Teruel Existe y Aragón Existe", scope:"Aragón (Congreso y Senado)", how:"Teruel Existe tuvo un diputado y dos senadores en 2019; en 2023 no obtuvo escaño.", src:"https://www.infobae.com/america/agencias/2026/10/17/registradas-en-la-jec-nueve-coaliciones-electorales-dos-para-el-congreso-tres-para-el-senado-y-cuatro-autonomicas/"}
];

/* ---------- Alianzas de la derecha y de otros partidos por comunidad ---------- */
const RIGHT_BY_CCAA = {
  "Navarra":{type:"coal", congreso:[["UPN-PP","UPN 1.º y 4.º; PP 2.º (Sergio Sayas), 3.º y 5.º"]], senado:[["UPN-PP","UPN 1.º y 3.º; PP 2.º"],["Vox","lista completa de tres candidatos"]]},
  "Baleares":{type:"part", congreso:[], senado:[["PP con un independiente propuesto por Vox","Vox no presenta lista en ninguna isla"],["Sa Unió (Formentera)","PP con Compromís per Formentera"]]},
  "Asturias":{type:"sen", congreso:[["PP con apoyo de Foro Asturias","Foro no se presenta y pide el voto para el PP; no es una coalición. Encabeza Ángela Pumariega"]], senado:[["Vox","un solo candidato (acuerdo con el PP)"]]},
  "Canarias":{type:"sen", congreso:[], senado:[["PP con un independiente propuesto por Vox","Vox no presenta lista en ninguna isla"]]},
  "C. Valenciana":{type:"sen", congreso:[], senado:[["PP con un independiente propuesto por Vox","Valencia y Castellón: Vox no presenta lista"],["Vox","Alicante: un solo candidato"]]},
  "Andalucía":{type:"sen", congreso:[], senado:[["PP con un independiente propuesto por Vox","Cádiz: Vox no presenta lista"],["Vox","un solo candidato en Sevilla, Huelva, Granada y Jaén"]]},
  "Extremadura":{type:"sen", congreso:[], senado:[["Vox","un solo candidato en Badajoz y Cáceres"]]},
  "Aragón":{type:"sen", congreso:[], senado:[["Vox","un solo candidato en Huesca y Zaragoza"]]},
  "Castilla-La Mancha":{type:"sen", congreso:[], senado:[["Vox","un solo candidato en Cuenca"]]},
  "Galicia":{type:"sen", congreso:[], senado:[["Vox","un solo candidato en Pontevedra"]]},
  "País Vasco":{type:"sen", congreso:[], senado:[["PP","no se presenta en Gipuzkoa"],["Vox","un solo candidato en Álava y en Bizkaia"]]},
  "Cataluña":{type:"sen", congreso:[], senado:[["PP","no se presenta en Girona ni en Tarragona"]]}
};
const OTHERS_BY_CCAA = {
  "Canarias":[["CC-Municipalistas Primero","Congreso por Canarias; Senado en todas las islas salvo El Hierro"],["ASG","Senado por La Gomera (Yaiza Castilla)"],["AHI","Senado por El Hierro (Javier Armas)"]],
  "Aragón":[["Coalición Existe","Teruel Existe y Aragón Existe, Congreso y Senado"]],
  "Madrid":[["Democracia21","Miriam González con Ciudadanos y UCIN"]],
  "Cataluña":[["Democracia21","Ciudadanos y UCIN, solo por Barcelona"],["Junts","solo"]],
  "Navarra":[["Geroa Bai","Senado, con el PNV dentro (Anika Luján)"]],
  "País Vasco":[["PNV","solo"]],
  "Galicia":[["BNG","solo"]]
};
const RIGHT_NOTE = "Al Congreso, PP y Vox van por separado salvo en Navarra (UPN-PP). Al Senado han pactado el 26 de octubre: Vox no se presenta en seis provincias (Cádiz, Valencia, Castellón, Baleares y las dos de Canarias), donde el PP lleva a un independiente propuesto por Vox; en otras 14 presenta un solo candidato, y el PP no va en Gipuzkoa, Girona y Tarragona.";

/* ---------- Alianzas de la izquierda por comunidad (Congreso y Senado) ---------- */
const LEFT_BY_CCAA = {
  "Andalucía":{type:"sep", congreso:[["Frente Amplio Por Andalucía","IU, Movimiento Sumar, Iniciativa del Pueblo Andaluz y Verdes Equo"],["Podemos Andalucía","lista propia"],["Adelante Andalucía","lista propia en las 8 provincias"]], senado:[["Senado de Progreso","PSOE + FA; en Sevilla el PSOE pone los 3 candidatos"],["Adelante Andalucía","listas propias"]]},
  "Aragón":{type:"reg", congreso:[["CHA-Frente Amplio Aragón","CHA, IU, Movimiento Sumar, Partido Verde y Recortes Cero; no se presenta al Congreso por Teruel"],["Podemos","lista propia"],["Coalición Existe","Teruel Existe y Aragón Existe"]], senado:[["Senado de Progreso","Huesca: PSOE-IU-PSOE; Zaragoza y Teruel: PSOE-CHA-PSOE"],["Coalición Existe",""]]},
  "Asturias":{type:"reg", congreso:[["Frente Amplio","con Somos Asturies"],["Podemos","lista propia"]], senado:[["Senado de Progreso","PSOE + FA"]]},
  "Baleares":{type:"uni", congreso:[["Ara MÉS-Front Ampli","MÉS per Mallorca, Més per Menorca, Ara Eivissa, Sumar, IU y Podemos (Lucía Muñoz, n.º 3, como independiente)"]], senado:[["Mallorca","Acord de Progrés per Mallorca (PSIB, MÉS, Sumar, EU)"],["Ibiza","Juanjo Ferrer (PSOE, Ara Eivissa, IU, Podemos)"],["Formentera","Formentera al Senat (PSOE, Gent per Formentera, Sumar)"],["Menorca","PSOE–Més, sin cerrar"]]},
  "Canarias":{type:"uni", congreso:[["Unidad del Pueblo Canario","NC-Bloque Canarista, Podemos, Movimiento Sumar e IU Canaria. Luis Campos (Las Palmas) y Marisol Collado (S. C. de Tenerife)"],["Drago Canarias","Alberto Rodríguez (S. C. de Tenerife) y Héctor Morán (Las Palmas)"]], senado:[["Unidad del Pueblo Canario",""],["PSOE","solo, salvo un pacto progresista en La Gomera"]]},
  "Cantabria":{type:"sep", congreso:[["Frente Amplio",""],["Podemos","lista propia"]], senado:[["Senado de Progreso","PSOE + FA"]], note:"El PRC no se presenta."},
  "Castilla-La Mancha":{type:"sep", congreso:[["Frente Amplio",""],["Podemos","lista propia"]], senado:[["Senado de Progreso","en las 5 provincias"]]},
  "Castilla y León":{type:"sep", congreso:[["Frente Amplio",""],["Podemos","lista propia"]], senado:[["Senado de Progreso","en las 9 provincias; el Frente Amplio pone el 2.º"]]},
  "Cataluña":{type:"erc", congreso:[["ERC","Gabriel Rufián; Podemos no se presenta y apoya su lista"],["Frente Amplio (Comuns)","Ada Colau y Ernest Urtasun en Barcelona"]], senado:[["ERC-EH Bildu",""],["Comuns-Front Ampli per la democràcia","solo en Barcelona: retiran sus listas en Girona, Lleida y Tarragona para apoyar al PSC"],["PSC","solo: no hay Senado de Progreso en Cataluña"]]},
  "C. Valenciana":{type:"uni", congreso:[["Compromís-Front Valencià","Compromís, Podemos, EUPV y ERPV. Valencia: Àgueda Micó; Alicante: María Teresa Pérez (Podemos)"]], senado:[["Senado de Progreso","PSPV 1.º y 3.º; Compromís 2.º en Valencia y Alicante, EU 2.º en Castellón"]], note:"El Frente Amplio no presenta lista propia al Congreso. Podemos no se presenta al Senado."},
  "Extremadura":{type:"sep", congreso:[["Frente Amplio",""],["Podemos","lista propia"]], senado:[["Senado de Progreso","el PSOE pone el 1.º y el 2.º en Badajoz y Cáceres"]], note:"Algunas fuentes hablan de repetir la coalición Unidas por Extremadura; no está confirmada."},
  "Galicia":{type:"sep", congreso:[["BNG",""],["Frente Amplio",""],["Podemos","lista propia"]], senado:[["Senado de Progreso","PSdeG 1.º y FA 2.º"],["BNG","solo"]]},
  "Madrid":{type:"sep", congreso:[["Frente Amplio","Emilio Delgado (Más Madrid)"],["Podemos","Irene Montero"]], senado:[["Senado de Progreso","PSOE, Más Madrid, IU y Sumar"]]},
  "Murcia":{type:"sep", congreso:[["Frente Amplio","con IU-Verdes"],["Podemos","lista propia"]], senado:[["Senado de Progreso","PSOE + FA"]]},
  "Navarra":{type:"reg", congreso:[["Frente Amplio","con Batzarre"],["Podemos","lista propia"],["EH Bildu","Eneka Maiz"],["Geroa Bai",""]], senado:[["Senado de Progreso","PSN + IU y Batzarre"],["ERC-EH Bildu","Floren Aoiz"],["Geroa Bai","fuera del pacto"]]},
  "País Vasco":{type:"sep", congreso:[["EH Bildu","Oskar Matute, Mikel Otero, Oihana Etxebarrieta"],["Frente Amplio","Ezker Anitza-IU, Sumar…"],["Podemos","lista propia"]], senado:[["Senado de Progreso","PSE + FA; en Álava el PSE pone los 3"],["ERC-EH Bildu",""],["PNV","solo"]]},
  "La Rioja":{type:"sep", congreso:[["Frente Amplio","IU"],["Podemos","lista propia"]], senado:[["Senado de Progreso","PSOE + FA"]]},
  "Ceuta":{type:"sep", congreso:[["Frente Amplio y Podemos","sin detalles publicados"]], senado:[["Senado de Progreso","el reparto publicado incluía a Ceuta Ya, que lo niega"]]}
};

/* ---------- Test de afinidad (posiciones documentadas: 1 a favor, 0 matizado, -1 en contra, null sin dato) ---------- */
const STATEMENTS = [
  {q:"El Estado debe prorrogar los alquileres y limitar por ley sus subidas.", basis:"Decretos de vivienda de sept. 2026 (PSOE y Sumar), tumbados el 2 de octubre por PP, Vox y Junts. Podemos pide ir más lejos.", pos:{PSOE:1,FA:1,POD:1,PP:-1,VOX:-1}},
  {q:"Hay que derogar la Ley de Vivienda de 2023 y suprimir las zonas tensionadas.", basis:"Ley de vivienda del PP, admitida a trámite en abril de 2026 con PP, Vox, Junts y UPN a favor y PSOE, Sumar y Podemos en contra.", pos:{PP:1,VOX:1,PSOE:-1,FA:-1,POD:-1}},
  {q:"Comprar la primera vivienda debería pagar muchos menos impuestos.", basis:"Propuestas del PP (rebaja del 60%) y de Vox (eliminarlos). El PSOE solo rebaja el IVA de la vivienda protegida y se abstuvo en parte de la moción del PP.", pos:{PP:1,VOX:1,PSOE:0,FA:null,POD:null}},
  {q:"Las ayudas y la vivienda protegida deben dar prioridad a los españoles.", basis:"Moción de Vox (junio de 2026), rechazada por todos los demás grupos. El PP defiende priorizar por «arraigo», no por nacionalidad.", pos:{VOX:1,PP:0,PSOE:-1,FA:-1,POD:-1}},
  {q:"Es acertado regularizar a los inmigrantes que ya viven y trabajan en España.", basis:"Regularización del Gobierno (2026). Vox la recurre; el PP propone acabar con las regularizaciones generalizadas y un régimen transitorio por puntos.", pos:{PSOE:1,FA:1,POD:1,PP:0,VOX:-1}},
  {q:"Hay que reducir por ley la jornada laboral sin bajar el sueldo.", basis:"La ley de 37,5 h (PSOE y Sumar) fue rechazada en sept. de 2025 con los votos de PP, Vox y Junts. Podemos propone 35 h.", pos:{PSOE:1,FA:1,POD:1,PP:-1,VOX:-1}},
  {q:"Hay que poder desalojar a okupas en 24–48 horas.", basis:"Moción del PP aprobada en sept. de 2026: el PSOE se abstuvo y Sumar votó en contra.", pos:{PP:1,VOX:1,PSOE:0,FA:-1,POD:null}}
];

/* ---------- Partidos minoritarios: notas, encuestas en su territorio y otras candidaturas ---------- */
const MINOR_NOTE2 = {
  ERC:"Cabezas de lista: Rufián (Barcelona), Teresa Jordà (Girona), Inés Granollers (Lleida) y Norma Pujol (Tarragona). Podemos no se presenta en Cataluña y apoya su lista. Al Senado va con EH Bildu.",
  JUNTS:"Cabezas de lista: Míriam Nogueras (Barcelona), Marta Madrenas (Girona), Josep Maria Cruset (Tarragona) e Isidre Gavín (Lleida). Puigdemont, que ya puede volver a España, hará campaña en Cataluña.",
  BILDU:"Cabezas de lista: Oskar Matute (Bizkaia), Oihana Etxebarrieta (Gipuzkoa), Mikel Otero (Álava) y Eneka Maiz (Navarra). Al Senado va con ERC.",
  PNV:"Cabezas de lista: Maribel Vaquero (Gipuzkoa), Idoia Sagastizabal (Bizkaia) y Gorka Urtaran (Álava). Va solo; en Navarra está dentro de Geroa Bai.",
  BNG:"Néstor Rego repite como candidato. Va solo en las cuatro provincias gallegas.",
  CC:"Cristina Valido encabeza la lista por Santa Cruz de Tenerife. Va como Coalición Canaria-Municipalistas Primero.",
  UPN:"Va en coalición con el PP en Navarra: UPN pone el 1.º y el 4.º de la lista al Congreso y el PP, el 2.º (Sergio Sayas), el 3.º y el 5.º. En 2023 sacaron un diputado cada uno.",
  AA:"Izquierda andalucista. Va sola en las ocho provincias andaluzas, tras reunir 37.409 avales (le pedían 6.514), y rechazó integrarse en el Frente Amplio. María Alcantud encabeza Granada.",
  CFV:"Compromís, Podemos, EUPV (IU) y ERPV. Àgueda Micó encabeza Valencia y María Teresa Pérez (Podemos), Alicante. Es la única comunidad donde el Frente Amplio no presenta lista propia.",
  UPC:"NC-Bloque Canarista, Podemos, Movimiento Sumar e IU Canaria, en las dos provincias canarias.",
  POD:"Irene Montero encabeza Madrid. Va sola salvo en la C. Valenciana y Canarias, y no se presenta en Cataluña. Su dirección en Aragón dimitió el 22 de octubre.",
  SALF:"Alvise Pérez encabeza Madrid. No se presentó en 2023; en las europeas de 2024 sacó el 4,6%. Varias encuestas no le dan dato propio."
};
const MINOR_LOCAL = {
  ERC:{t:"CEO (Cataluña, generales):", x:"19,0% y 10–11 escaños en Cataluña (2023: 13,2% y 7). Campo del 1 sep. al 5 oct., antes del pacto con Podemos. Sigma Dos (19 oct.) le da 9: Barcelona 6, Girona, Lleida y Tarragona 1.", u:"https://conversesacatalunya.cat/enquesta-ceo-octubre-2026-illa-majoria-eleccions-29n/"},
  JUNTS:{t:"CEO (Cataluña, generales):", x:"10,3% y 4–5 escaños en Cataluña (2023: 11,2% y 7). Sigma Dos (19 oct.) le da 6–7: Barcelona 3, Girona 1–2, Lleida y Tarragona 1.", u:"https://conversesacatalunya.cat/enquesta-ceo-octubre-2026-illa-majoria-eleccions-29n/"},
  BILDU:{t:"Sigma Dos por provincias (19 oct.):", x:"Álava 1, Bizkaia 2–3, Gipuzkoa 2 y Navarra 1. Electodatos (21 oct.) le da 3 en Bizkaia, por delante del PNV.", u:"https://www.sigmados.com/noticia?id=rivzEnwHgHaatUC"},
  PNV:{t:"Sigma Dos por provincias (19 oct.):", x:"Álava 1, Bizkaia 2–3 y Gipuzkoa 2. Electodatos (21 oct.) le da 2 en Bizkaia.", u:"https://www.sigmados.com/noticia?id=rivzEnwHgHaatUC"},
  BNG:{t:"Sigma Dos por provincias (19 oct.):", x:"A Coruña 1 y Pontevedra 1, con opción a un tercero en Lugo. Sondaxe (La Voz de Galicia, sep.): 14,0% en Galicia y 2 escaños.", u:"https://www.galiciapress.es/articulo/politica-galicia/2026-10-20/6057761-sondeos-galicia-29-n-puede-bng-lograr-segundo-diputado-vox-conseguir-escano"},
  CC:{t:"Sigma Dos por provincias (19 oct.):", x:"1 escaño en Santa Cruz de Tenerife.", u:"https://www.sigmados.com/noticia?id=rivzEnwHgHaatUC"},
  UPN:{t:"Sigma Dos por provincias (19 oct.):", x:"La coalición PP-UPN saca 2 escaños en Navarra, sin separar cuántos son de cada partido.", u:"https://www.sigmados.com/noticia?id=rivzEnwHgHaatUC"},
  CFV:{t:"Sigma Dos (C. Valenciana, 21 oct.):", x:"3–4 escaños: 2 en Valencia; en Alicante, 1–2 para la lista que la encuesta llama FA. Electodatos (22 oct.) le da 3.", u:"https://www.eldebate.com/espana/comunidad-valenciana/20261021/encuestas-electorales-29n-psoe-acerca-pp-vox-decanta-mayoria-absoluta-centro-derecha_471957.html"},
  POD:{t:"Sigma Dos por provincias (19 oct.):", x:"1 escaño, en Madrid. El promedio de El Arjonauta (22 oct.) le da un 79% de probabilidad de sacar al menos uno.", u:"https://elarjonauta.substack.com/p/podemos-saca-escano-en-79-de-cada"},
  AA:{t:"El Arjonauta (promedio, 22 oct.):", x:"0,8% en España y en torno al 4,8% en Cádiz, insuficiente para escaño: un 19% de probabilidad de sacar al menos uno.", u:"https://elarjonauta.substack.com/p/podemos-saca-escano-en-79-de-cada"},
  SALF:{t:"El Arjonauta (promedio, 22 oct.):", x:"1,7% y un 8% de probabilidad de sacar escaño.", u:"https://elarjonauta.substack.com/p/podemos-saca-escano-en-79-de-cada"}
};
const OTHER_CANDS = [
  {n:"Democracia21", c:"#6B5CA5", w:"Madrid y Barcelona · con Ciudadanos y UCIN", x:"Partido nuevo de Miriam González. Ha publicado «España Limpia»: eliminar aforamientos, menos asesores, quitar impuestos de vivienda a menores de 35 años y límite de dos mandatos."},
  {n:"Coalición Existe", c:"#4E7D3A", w:"Aragón · Teruel Existe y Aragón Existe", x:"Teruel Existe tuvo un diputado y dos senadores en 2019; en 2023 no sacó escaño. CHA y Frente Amplio no presentan lista al Congreso por Teruel para no dividir el voto."},
  {n:"Drago Canarias", c:"#2E8B57", w:"Canarias", x:"Alberto Rodríguez encabeza Santa Cruz de Tenerife y Héctor Morán, Las Palmas."},
  {n:"Geroa Bai", c:"#B5476B", w:"Navarra · Senado", x:"Con el PNV dentro y Anika Luján como candidata, fuera del pacto progresista del Senado."},
  {n:"ASG y AHI", c:"#5E4FA2", w:"La Gomera y El Hierro · Senado", x:"Ganaron el senador de su isla en 2023. ASG presenta a Yaiza Castilla y AHI propone repetir con Javier Armas."},
  {n:"Aliança Catalana", c:"#2B4466", w:"No se presenta", x:"Sílvia Orriols descarta ir al Congreso. El CEO de octubre la sitúa como tercera fuerza en unas autonómicas catalanas, por delante de Junts."}
];

/* ---------- Voto por grupos ----------
   CIS: voto + simpatía entre quienes nombran un partido (pregunta 19aR del barómetro de octubre), suma 100 por grupo.
   GESOP: intención directa sobre todos los encuestados; solo publicó cuatro partidos.
   Cada fila: [grupo, entrevistas (null si no se publica), ...un valor por partido de "parties"]. El resto hasta 100 es "otros". */
const GROUPS = {
  sources:[
    {id:"cis", firm:"CIS", label:"CIS · 5.025 entrevistas", what:"Voto + simpatía entre quienes nombran un partido", d:"2026-10-14", field:"1–6 oct. · 5.025 entrevistas (4.075 nombran un partido)",
     url:"https://www.cis.es/documents/d/guest/3582-multi_a-xlsx", page:"https://www.cis.es/en/w/avance-de-resultados-del-estudio-3582-bar%C3%B3metro-de-octubre-2026-",
     rest:"Otros partidos", parties:["PSOE","PP","VOX","FA","POD","SALF"],
     note:"Reparto entre las personas que dicen a qué partido votarían o por cuál sienten más simpatía (el 81% de la muestra). Suma 100 en cada grupo. No es la estimación de voto del CIS, que no se publica por grupos. «Sumar» es el nombre que usa el CIS para el Frente Amplio.",
     total:["Todos",4075,35.4,20.9,15.1,7.4,3.0,1.5],
     dims:[
      {id:"sexo", label:"Sexo", rows:[["Hombres",2004,29.3,21.5,17.5,8.0,3.5,2.2],["Mujeres",2070,41.2,20.4,12.8,6.8,2.4,0.8]]},
      {id:"edad", label:"Edad", rows:[["18–24 años",341,26.2,16.4,21.0,10.3,1.1,2.3],["25–34 años",496,21.4,17.6,21.5,11.4,3.6,2.7],["35–44 años",599,24.1,18.4,22.2,10.2,3.7,2.9],["45–54 años",794,30.3,25.5,18.0,7.2,3.2,1.8],["55–64 años",742,38.3,21.0,11.9,7.8,3.8,1.1],["65–74 años",548,46.0,23.1,8.2,5.3,3.1,0.2],["75 años y más",555,58.3,20.6,5.0,1.1,1.2,0.0]]},
      {id:"ocup", label:"Profesión y situación", rows:[["Directivos y gerentes",136,27.4,32.8,15.3,4.9,0.6,0.7],["Profesionales y científicos",549,26.4,23.5,10.7,13.8,3.9,1.6],["Técnicos de nivel medio",338,28.0,19.5,10.9,10.9,5.1,1.9],["Administrativos",161,21.7,25.2,14.4,8.9,4.4,2.1],["Servicios y comercio",362,36.3,15.3,18.9,8.2,3.7,1.1],["Oficiales, operarios y artesanos",227,22.2,23.0,25.9,9.3,2.5,2.5],["Operadores de máquinas",146,28.8,16.8,27.7,7.2,1.0,1.4],["Ocupaciones elementales",138,29.5,12.9,31.0,4.5,0.9,7.1],["Jubilados y pensionistas",969,51.5,20.9,7.5,3.7,2.6,0.4],["Estudiantes",199,25.1,18.8,16.6,15.9,1.4,1.3],["Trabajo doméstico no remunerado",146,42.0,19.6,23.2,0.5,1.4,2.9],["En paro",364,36.2,18.5,18.6,5.2,2.4,1.9]], note:"Se omiten los grupos con menos de 100 entrevistas: agricultores (33), militares y policías (50) y otras ocupaciones."},
      {id:"estudios", label:"Estudios", rows:[["Sin estudios",78,56.6,14.2,16.0,0.0,4.2,0.0],["Primaria",378,53.9,18.7,13.1,2.5,1.9,0.0],["Secundaria (1.ª etapa)",1129,39.2,21.3,17.4,4.5,2.8,1.8],["Secundaria (2.ª etapa)",646,31.9,20.4,14.7,8.5,2.8,1.6],["Formación Profesional",662,30.3,16.9,19.6,6.5,3.2,2.2],["Superiores",1149,28.5,24.2,11.2,12.6,3.5,1.4]], note:"«Sin estudios» tiene solo 78 entrevistas."},
      {id:"clase", label:"Clase social", rows:[["Alta y media alta",129,23.0,27.8,18.0,8.1,2.4,0.4],["Media-media",1598,33.6,27.9,15.5,6.0,1.5,1.4],["Media-baja",519,35.6,19.5,14.7,6.8,2.8,2.1],["Trabajadora u obrera",705,38.9,7.2,9.7,16.2,6.9,0.8],["Baja o pobre",798,36.5,16.4,18.6,4.9,3.4,2.7]], note:"Clase con la que se identifica cada persona, tal como la publica el CIS."},
      {id:"habitat", label:"Municipio", rows:[["Hasta 2.000 hab.",319,47.0,13.2,13.9,9.9,1.3,2.2],["2.001–10.000",648,36.4,18.0,14.4,5.4,4.1,1.7],["10.001–50.000",1150,33.4,20.2,17.0,6.8,3.1,1.6],["50.001–100.000",499,37.5,22.5,16.0,7.3,3.0,1.5],["100.001–400.000",837,36.1,22.2,14.3,6.6,2.4,1.5],["400.001–1.000.000",279,29.8,29.2,13.2,9.8,3.6,1.4],["Más de 1.000.000",344,28.6,24.0,13.5,11.3,2.9,0.5]]},
      {id:"relig", label:"Religión", rows:[["Católicos practicantes",615,23.9,43.4,20.2,1.8,0.6,1.1],["Católicos no practicantes",1546,33.6,26.9,20.9,3.4,0.8,1.9],["Creyentes de otra religión",100,46.0,16.7,16.4,2.5,4.5,2.1],["Agnósticos",535,40.1,10.0,8.2,11.9,5.3,3.0],["Indiferentes o no creyentes",504,42.8,11.3,12.4,10.7,2.8,1.0],["Ateos",740,38.3,5.3,5.3,16.0,7.6,0.4]]},
      {id:"ideo", label:"Ideología", rows:[["1 · Izquierda",902,61.3,1.0,1.0,11.5,7.0,0.0],["2",330,44.1,0.2,1.2,23.5,7.7,0.0],["3",514,51.5,1.4,0.7,17.2,4.8,0.1],["4",302,58.8,6.1,2.7,6.2,1.6,0.0],["5",653,26.4,35.1,15.6,1.1,0.2,3.0],["6",282,9.1,58.5,18.8,0.6,0.0,3.3],["7",342,9.0,46.5,28.1,0.1,0.0,3.5],["8",279,7.3,41.6,40.6,1.4,0.0,1.5],["9",72,8.4,41.0,38.6,0.0,0.6,3.3],["10 · Derecha",316,4.2,34.6,54.4,0.2,0.2,3.0]], note:"Autoubicación de 1 (izquierda) a 10 (derecha). El 9 tiene solo 72 entrevistas."}
     ]},
    {id:"gesop", firm:"GESOP (El Periódico)", label:"GESOP · 1.000 entrevistas", what:"Intención directa de voto sobre todos los encuestados", d:"2026-10-13", field:"6–8 oct. · 1.000 entrevistas (teléfono y online) · error ±3,1%",
     url:"https://electomania.es/radiografia-de-la-intencion-directa-de-voto-segun-gesop/",
     rest:"Otros, indecisos y no votarían", parties:["PSOE","PP","VOX","FA"],
     note:"Intención directa sobre todos los encuestados, también indecisos y quienes no votarían: por eso los porcentajes son bajos y el resto es grande. Solo se publicaron estos cuatro partidos.",
     total:["Todos",1000,22.1,17.9,14.9,6.3],
     dims:[
      {id:"sexo", label:"Sexo", rows:[["Hombres",null,19.1,17.7,16.3,7.5],["Mujeres",null,24.9,18.1,13.6,5.1]]},
      {id:"edad", label:"Edad", rows:[["18–29 años",null,22.2,8.2,20.1,9.0],["30–44 años",null,18.6,13.7,19.6,9.7],["45–59 años",null,16.4,21.9,14.5,4.7],["60 años y más",null,28.6,21.1,10.4,4.5]]},
      {id:"ocup", label:"Profesión y situación", rows:[["Trabaja",null,17.8,18.2,17.7,6.8],["En paro",null,25.1,10.9,14.2,8.5],["Jubilado/a",null,31.8,20.9,8.3,4.0],["Tareas del hogar",null,25.9,14.1,10.2,4.4],["Estudiante",null,30.2,14.1,10.8,10.7]]},
      {id:"estudios", label:"Estudios", rows:[["Bajos",null,33.4,15.0,13.6,3.1],["Medios",null,21.5,13.9,17.4,5.4],["Altos",null,19.5,22.2,13.3,7.9]]},
      {id:"habitat", label:"Municipio", rows:[["Hasta 10.000 hab.",null,22.1,21.8,14.5,6.8],["10.000–100.000",null,23.9,15.2,14.9,6.0],["100.000–500.000",null,22.0,19.0,14.8,5.3],["Más de 500.000",null,17.8,17.9,15.5,7.7]]},
      {id:"ideo", label:"Ideología", rows:[["Izquierda",null,44.3,1.5,1.4,14.0],["Centro izquierda",null,45.6,2.2,1.1,7.2],["Centro",null,4.1,26.4,14.9,4.1],["Centro derecha",null,0.7,56.0,20.5,null],["Derecha",null,0.8,28.5,57.5,null],["No sabe / no contesta",null,12.8,9.1,27.6,7.5]], note:"GESOP no da el dato del Frente Amplio en el centro derecha ni en la derecha."}
     ]}
  ],
  extra:[
    {who:"Mayores de 65 años · Sigma Dos", src:"Sigma Dos para El Mundo (oct. 2026), citada por Heraldo de León", url:"https://www.heraldodeleon.es/leon/psoe-pp-situan-pensiones-centro-pugna-voto-senior/20261019200538113813.html", vals:{PP:38.4,PSOE:35.9,VOX:11.5}, note:"Intención de voto entre los jubilados. Es el único grupo de edad en el que el PSOE supera su media (25,3%)."},
    {who:"Jóvenes · análisis de El País", src:"Kiko Llaneras (El País), sobre los barómetros del CIS", url:"https://x.com/kikollan/status/2107756212620243284", vals:null, note:"Vox sube 7–8 puntos entre los 18–24 años respecto a 2023 y es la primera fuerza entre los 18–24 y los 25–34 años. Sumar y Podemos son los que más voto joven pierden."}
  ]
};

/* ---------- Encuestas recientes ----------
   d: fecha (fin de campo o publicación según el agregador). seats: escaños publicados por la propia encuestadora. */
const POLLS = [
  {firm:"40dB", media:"El País / SER", d:"2026-11-20", field:"Seguimiento 15–19 nov. · 2.000 · en línea", PP:32.2,PSOE:30.2,VOX:17.6,FA:3.6,POD:1.1,SALF:1.7, CFV:1.2, seats:"PP 125–137 · PSOE 115–123 · Vox 56–62 · ERC 10 · Bildu 7 · FA 3–5 · Compromís 3 · Junts 3 · PNV 3 · AA 3 · BNG 2 · UPN 2 · Ara Més 0–1 · CC 1 · Podemos 0–1"},
  {firm:"Sigma Dos", media:"El Mundo", d:"2026-11-19", field:"Seguimiento 12–18 nov. · 4.491", PP:31.0,PSOE:27.1,VOX:19.4,FA:7.1,POD:0.8,SALF:null, ERC:2.3,JUNTS:1.4,BILDU:1.6,PNV:1.0,BNG:1.1,CC:0.4,AA:1.7, seats:"PP (con UPN) 125–131 · PSOE 110–116 · Vox 59–64 · FA con Compromís y UPC 11–14 · ERC 8–9 · Bildu 6–8 · Junts 4–5 · PNV 4–5 · AA 3–4 · BNG 2–3 · CC 0–1 · Podemos 0"},
  {firm:"Data10", media:"OKdiario", d:"2026-11-19", field:"Seguimiento 16–19 nov. · 2.600", PP:31.5,PSOE:26.9,VOX:19.4,FA:6.5,POD:2.1,SALF:1.5, ERC:2.4,JUNTS:1.4,BILDU:1.3,PNV:0.7,BNG:0.9,CC:0.4,UPN:0.3,AA:1.7, seats:"PP 129 · PSOE 112 · Vox 66 · FA 9"},
  {firm:"EM-Analytics", media:"Electomanía (ElectoPanel)", d:"2026-11-19", field:"Seguimiento 9–18 nov. · 5.704 · en línea", PP:30.4,PSOE:27.6,VOX:18.7,FA:5.8,POD:1.1,SALF:2.4, AA:1.6, seats:"PP 127 · PSOE 120 · Vox 60 · FA con Compromís 13 · AA 4 · Podemos 1"},
  {firm:"Public First", media:"POLITICO Europe", d:"2026-11-19", field:"15–17 nov. · 1.375 · en línea", PP:29.5,PSOE:27.2,VOX:19.6,FA:5.9,POD:2.2,SALF:2.0, ERC:2.9,JUNTS:1.0,BILDU:1.3,PNV:0.9,BNG:0.9,AA:1.8},
  {firm:"SW Demoscopia", media:"La Séptima", d:"2026-11-18", field:"Seguimiento diario 26 oct.–17 nov. · 10.000 · telefónica", PP:29.1,PSOE:31.9,VOX:16.4,FA:7.3,POD:1.6,SALF:2.0, ERC:2.8,JUNTS:1.3,BILDU:1.3,PNV:0.7,BNG:1.0,CC:0.4,UPN:0.2,AA:1.6, seats:"PSOE 129–134 · PP 115–122 · Vox 51–58 · ERC 11–13 · FA con Compromís y UPC 10–13 · Bildu 7 · Junts 3–4 · PNV 3 · AA 3 · UPN-PP 2 · BNG 2 · CC 1 · Podemos 0–1"},
  {firm:"Sondaxe", media:"La Voz de Galicia", d:"2026-11-18", field:"Seguimiento 13–17 nov. · 1.000", PP:28.5,PSOE:27.8,VOX:19.6,FA:5.1,POD:1.0,SALF:2.7, CFV:1.8, ERC:2.7,JUNTS:1.0,BILDU:1.9,PNV:0.5,BNG:1.0,CC:0.2,AA:1.3, seats:"PP (con UPN) 121 · PSOE 112 · Vox 69 · ERC 12 · Bildu 10 · FA 8 · Compromís 6 · Junts 4 · AA 3 · PNV 2 · BNG 2 · SALF 1"},
  {firm:"Invymark", media:"laSexta", d:"2026-11-16", field:"9–13 nov.", PP:32.2,PSOE:28.2,VOX:19.1,FA:6.4,POD:null,SALF:null},
  {firm:"40dB", media:"El País / SER", d:"2026-11-16", field:"Seguimiento 10–15 nov. · 2.500 · en línea", PP:31.5,PSOE:30.3,VOX:18.0,FA:3.7,POD:1.1,SALF:1.7, CFV:1.2, seats:"PP (con UPN) 125–136 · PSOE 118–124 · Vox 57–64 · ERC 10 · Bildu 7 · FA 5–6 · Compromís 3 · Junts 3 · PNV 3 · AA 3 · BNG 2 · UPC 1 · Ara Més 1 · CC 1 · Podemos 0–1"},
  {firm:"NC Report", media:"La Razón", d:"2026-11-16", field:"6–12 nov.", PP:32.1,PSOE:26.1,VOX:19.0,FA:7.6,POD:1.5,SALF:null, ERC:1.9,JUNTS:1.6,BILDU:1.4,PNV:0.8,BNG:1.0,CC:0.4,UPN:0.4,AA:1.8, seats:"PP 135–137 · PSOE 102–104 · Vox 66–68 · FA 11–12 · ERC 7–9 · Junts 7–9 · Bildu 7–8 · PNV 4 · AA 3 · UPN 2 · BNG 2 · CC 1 · Podemos 0–1"},
  {firm:"IMOP Insights", media:"El Confidencial", d:"2026-11-16", field:"10–13 nov.", PP:31.5,PSOE:26.9,VOX:19.0,FA:6.9,POD:0.9,SALF:1.6, ERC:2.9,BILDU:1.7,BNG:1.3,AA:2.2, seats:"PP 128 · PSOE 109 · Vox 66 · ERC 12 · Bildu 8 · FA 7 · Compromís 4 · Junts 4 · PNV 4 · AA 4 · BNG 3 · CC 1 · Podemos 0"},
  {firm:"Target Point", media:"El Debate", d:"2026-11-16", field:"12 nov. · 1.013 · en línea", PP:30.6,PSOE:27.0,VOX:18.7,FA:7.3,POD:1.6,SALF:null, seats:"PP 125–129 · PSOE 110–114 · Vox 66 · ERC 13–14 · FA unos 11 · Junts 3–4 · AA 3–4 · PNV 3"},
  {firm:"SW Demoscopia", media:"La Séptima", d:"2026-11-15", field:"Seguimiento diario 26 oct.–14 nov. · 8.500 · telefónica", PP:28.4,PSOE:31.7,VOX:16.9,FA:7.3,POD:1.7,SALF:2.0, ERC:2.8,JUNTS:1.3,BILDU:1.4,PNV:0.8,BNG:1.1,CC:0.4,UPN:0.2,AA:1.5, seats:"PSOE 133 · PP 114 · Vox 59 · ERC 11 · FA con Compromís y UPC 11 · Bildu 7 · Junts 4 · PNV 3 · AA 3 · UPN-PP 2 · BNG 2 · CC 1"},
  {firm:"Sigma Dos", media:"El Mundo", d:"2026-11-15", field:"Seguimiento 3–13 nov. · 5.370", PP:31.0,PSOE:25.6,VOX:19.7,FA:5.6,POD:1.4,SALF:null, CFV:1.1, ERC:2.7,JUNTS:1.3,BILDU:1.4,PNV:0.8,BNG:1.1,CC:0.4,AA:1.9, seats:"PP (con UPN) 126–132 · PSOE 105–111 · Vox 62–67 · FA 9–10 · Bildu 6–8 · Compromís 3–5 · AA 3–5 · Junts 4–5 · PNV 3–4 · BNG 2–3 · UPC 1 · CC 0–1"},
  {firm:"SocioMétrica", media:"El Español", d:"2026-11-15", field:"Acumulado 1 sep.–15 nov. · 5.923 · en línea", PP:31.6,PSOE:27.8,VOX:19.1,FA:4.7,POD:1.2,SALF:2.2, CFV:0.9, ERC:2.5,JUNTS:1.3,BILDU:1.5,PNV:0.8,BNG:1.0,CC:0.4,UPN:0.5,AA:1.6, seats:"PP 130 · PSOE 110 · Vox 67 · ERC 9 · Bildu 8 · FA 6 · Junts 5 · PNV 4 · Compromís 3 · AA 3 · UPN-PP 2 · BNG 2 · CC 1 · Podemos 0"},
  {firm:"EM-Analytics", media:"Electomanía (ElectoPanel)", d:"2026-11-15", field:"Seguimiento hasta el 14 nov. · 2.617 · en línea", PP:30.7,PSOE:26.7,VOX:19.0,FA:6.0,POD:1.4,SALF:2.1, ERC:2.5,AA:1.4, seats:"PP 126 · PSOE 109 · Vox 65 · FA 12 · ERC 10 · AA 3 · Podemos 2"},
  {firm:"Sondaxe", media:"La Voz de Galicia", d:"2026-11-14", field:"Seguimiento 9–13 nov. · 1.000", PP:30.8,PSOE:26.4,VOX:18.2,FA:6.4,POD:2.2,SALF:1.6, ERC:2.9,JUNTS:1.4,BILDU:1.5,PNV:0.7,BNG:0.9,CC:0.5,AA:2.3, seats:"PP 128 · PSOE 106 · Vox 65 · Bildu 9 · ERC 9 · FA 8 · Junts 6 · PNV 5 · AA 3 · Compromís 2 · Podemos 2 · UPN-PP 2 · BNG 2 · UPC 1 · Ara Més 1 · CC 1"},
  {firm:"YouGov", media:"Ara", d:"2026-11-14", field:"26 oct.–2 nov. · 1.221 · en línea", PP:29.6,PSOE:25.9,VOX:20.3,FA:9.2,POD:1.8,SALF:null, ERC:2.9,JUNTS:1.3,BILDU:1.1,PNV:0.7, seats:"PP (con UPN) 120 · PSOE 104 · Vox 72 · FA con Compromís y UPC 19 · ERC 13 · Bildu 7 · Junts 4 · AA 4 · PNV 3 · BNG 2 · CC 1 · Podemos 1"},
  {firm:"Winston", media:"Artículo14", d:"2026-11-13", field:"5–8 nov. · 1.501 · en línea", PP:31.1,PSOE:26.4,VOX:18.7,FA:8.4,POD:1.6,SALF:2.5, ERC:2.3,JUNTS:1.1,BILDU:1.1,PNV:1.0,BNG:1.0,CC:0,AA:1.9, seats:"PP (con UPN) 134 · PSOE 109 · Vox 64 · FA con Compromís y UPC 17 · ERC 8 · AA 5 · Bildu 5 · Junts 3 · PNV 3 · BNG 2"},
  {firm:"CIS", media:"Preelectoral (estudio 3584)", d:"2026-11-12", field:"7–30 oct. · 45.074 · telefónica", PP:25.5,PSOE:33.3,VOX:18.4,FA:4.7,POD:1.1,SALF:1.4, CFV:1.6, ERC:3.1,JUNTS:1.2,BILDU:1.8,PNV:0.7,BNG:1.0,CC:0.2,UPN:0.1,AA:1.5, cis:true, seats:"PSOE 134–143 · PP 98–106 · Vox 57–65 · ERC 10–14 · FA 7–11 · Bildu 7–10 · Compromís 4–6 · AA 3–4 · Junts 2–4 · PNV 2–4 · BNG 2–3 · UPC 0–2 · Podemos 0–1"},
  {firm:"DYM", media:"20minutos", d:"2026-11-10", field:"4–6 nov. · 1.025 · en línea", PP:33.1,PSOE:27.3,VOX:18.6,FA:5.6,POD:1.9,SALF:0.4, seats:"PP (con UPN) 135–139 · PSOE 104–108 · Vox 63–66 · FA 8–10 · Podemos 1–2"},
  {firm:"SW Demoscopia", media:"La Séptima", d:"2026-11-09", field:"Seguimiento diario 26 oct.–8 nov. · 5.500 · telefónica", PP:28.3,PSOE:31.1,VOX:17.3,FA:7.6,POD:1.7,SALF:2.0, ERC:2.6,JUNTS:1.3,BILDU:1.4,PNV:0.8,BNG:1.0,CC:0.4,UPN:0.2,AA:1.4, seats:"PSOE 128 · PP 114 · Vox 63 · FA con Compromís y UPC 13 · ERC 10 · Bildu 7 · Junts 4 · PNV 3 · AA 3 · UPN-PP 2 · BNG 2 · CC 1"},
  {firm:"Data10", media:"OKdiario", d:"2026-11-09", field:"2–3 nov. · 1.500", PP:32.4,PSOE:24.7,VOX:19.8,FA:6.9,POD:3.1,SALF:1.5, ERC:2.3,JUNTS:1.5,BILDU:1.3,PNV:0.7,BNG:1.0,CC:0.4,AA:1.3, seats:"PP 134 · PSOE 97 · Vox 69 · FA 14 · ERC 9 · Bildu 7 · Junts 6 · PNV 4 · AA 3 · Podemos 2 · BNG 2 · UPN 2 · CC 1"},
  {firm:"40dB", media:"El País / SER", d:"2026-11-09", field:"2–4 nov. · 2.000 · en línea", PP:31.9,PSOE:29.9,VOX:18.0,FA:5.0,POD:1.2,SALF:2.0, seats:"PP 124–137 · PSOE 115–123 · Vox 58–64 · FA con Compromís y UPC 7–11 · ERC 10 · Bildu 7 · Junts 3 · PNV 3 · AA 3 · UPN-PP 2 · BNG 2 · CC 1 · Podemos 0–1"},
  {firm:"GAD3", media:"ABC", d:"2026-11-09", field:"3–5 nov. · 1.502 · telefónica", PP:31.9,PSOE:25.9,VOX:18.6,FA:5.7,POD:1.4,SALF:1.3, CFV:1.5, ERC:2.7,JUNTS:1.4,BILDU:1.5,PNV:0.9,BNG:0.9,CC:0.4,UPN:0,AA:1.6, seats:"PP (con UPN) 136 · PSOE 103 · Vox 63 · ERC 12 · Bildu 8 · FA 7 · Compromís 5 · Junts 5 · PNV 4 · AA 3 · BNG 2 · CC 1 · Podemos 1"},
  {firm:"NC Report", media:"La Razón", d:"2026-11-09", field:"2–5 nov. · 1.000", PP:33.0,PSOE:25.6,VOX:19.3,FA:6.9,POD:2.4,SALF:null, ERC:2.0,JUNTS:1.8,BILDU:1.4,PNV:0.9,BNG:0.8,CC:0.4,AA:1.2, seats:"PP (con UPN) 138–140 · PSOE 99–101 · Vox 67–69 · FA 9–10 · Junts 8–9 · ERC 7–8 · Bildu 6–7 · PNV 4–5 · AA 2–3 · BNG 2 · CC 1 · Podemos 0–1"},
  {firm:"Sigma Dos", media:"El Mundo", d:"2026-11-08", field:"30 oct.–6 nov. · 4.172", PP:31.0,PSOE:25.2,VOX:19.4,FA:6.5,POD:1.6,SALF:null, CFV:1.2, ERC:2.9,JUNTS:1.2,BILDU:1.3,PNV:0.9,BNG:1.0,CC:0.4,UPN:0.2,AA:1.6, seats:"PP 131–137 · PSOE 101–106 · Vox 62–70 · FA 9–11 · ERC 8–9 · Bildu 6–8 · Junts 5–6 · PNV 4–6 · Compromís 3–4 · AA 3–4 · BNG 2 · CC 0–1 · UPC 0–1 · Podemos 0"},
  {firm:"Ateneo del Dato", media:"elDiario.es", d:"2026-11-08", field:"2–5 nov. · 2.000 · en línea", PP:31.5,PSOE:28.6,VOX:18.6,FA:6.1,POD:1.5,SALF:1.7, seats:"PP 123–133 · PSOE 108–116 · Vox 61–69 · FA 9–11"},
  {firm:"SocioMétrica", media:"El Español", d:"2026-11-08", field:"Acumulado 1 sep.–8 nov. · 5.460 · en línea", PP:32.0,PSOE:27.7,VOX:18.9,FA:4.4,POD:1.2,SALF:2.2, CFV:0.9, ERC:2.4,JUNTS:1.4,BILDU:1.6,PNV:0.8,BNG:1.0,CC:0.5,UPN:0.3,AA:1.7, seats:"PP 134 · PSOE 108 · Vox 66 · ERC 9 · Bildu 8 · Junts 6 · FA 5 · AA 3 · PNV 3 · Compromís 2 · BNG 2 · UPN-PP 2 · CC 1 · Podemos 0"},
  {firm:"IMOP Insights", media:"El Confidencial", d:"2026-11-08", field:"2–6 nov. · 1.000", PP:29.8,PSOE:25.9,VOX:19.9,FA:8.1,POD:1.2,SALF:1.7, ERC:2.6,JUNTS:1.2,BILDU:1.6,PNV:0.7,BNG:1.3,CC:0.5,UPN:0,AA:1.8, seats:"PP (con UPN) 126 · PSOE 106 · Vox 70 · FA 13 · ERC 11 · Bildu 7 · Junts 4 · PNV 4 · AA 4 · BNG 3 · CC 1 · Podemos 1"},
  {firm:"Sondaxe", media:"La Voz de Galicia", d:"2026-11-08", field:"2–4 nov. · 1.200", PP:29.7,PSOE:27.3,VOX:18.6,FA:7.1,POD:2.2,SALF:1.6, ERC:2.9,JUNTS:1.4,BILDU:1.5,PNV:0.7,BNG:0.9,CC:0.5,UPN:0,AA:2.3},
  {firm:"EM-Analytics", media:"Electomanía (ElectoPanel)", d:"2026-11-08", field:"1–6 nov. · 1.860", PP:31.1,PSOE:25.3,VOX:19.2,FA:6.1,POD:1.8,SALF:1.9, CFV:1.5, ERC:2.2,JUNTS:1.2,BILDU:1.4,PNV:0.9,BNG:0.9,CC:0.3,AA:1.0, seats:"PP 131 · PSOE 108 · Vox 66 · FA 12 · ERC 8 · Bildu 8 · Junts 5 · PNV 4 · Compromís 3 · AA 2 · BNG 2 · Podemos 1"},
  {firm:"Celeste-Tel", media:"Onda Cero", d:"2026-11-06", field:"29 oct.–3 nov. · 1.100 · telefónica", PP:31.4,PSOE:25.7,VOX:19.2,FA:6.8,POD:1.9,SALF:1.6, CFV:1.2, ERC:2.2,JUNTS:1.5,BILDU:1.4,PNV:0.9,BNG:0.8,CC:0.5,UPN:0.4,AA:1.2, seats:"PP 136 · PSOE 101 · Vox 66 · FA 10 · ERC 8 · Bildu 7 · Junts 6 · PNV 4 · Compromís 3 · AA 3 · UPN 2 · BNG 2 · CC 1 · Podemos 1"},
  {firm:"More in Common", media:"Pulso electoral", d:"2026-11-03", field:"21–25 oct. · 2.210 · en línea", PP:28.3,PSOE:27.6,VOX:20.8,FA:7.8,POD:2.6,SALF:2.4},
  {firm:"Target Point", media:"El Debate", d:"2026-11-02", field:"28–30 oct. · 1.024 · en línea", PP:31.8,PSOE:25.5,VOX:19.9,FA:6.6,POD:2.4,SALF:2.6, seats:"PP (con UPN) 131–135 · PSOE 99–103 · Vox 68–72 · FA (con Compromís y UPC) 9–11 · Podemos 1"},
  {firm:"Hamalgama Métrica", media:"Vozpópuli", d:"2026-11-02", field:"22–28 oct. · 1.000", PP:32.4,PSOE:26.4,VOX:19.9,FA:5.4,POD:2.2,SALF:1.8, ERC:1.9,JUNTS:1.7,BILDU:1.3,PNV:0.9,BNG:0.8,CC:0,UPN:0.2,AA:1.1, seats:"PP+UPN 137 · PSOE 106 · Vox 70 · FA 7 · ERC 7 · Junts 7 · Bildu 7 · PNV 4 · AA 2 · BNG 2 · Podemos 1"},
  {firm:"NC Report", media:"La Razón", d:"2026-11-02", field:"26–29 oct. · 1.000", PP:33.0,PSOE:25.6,VOX:19.3,FA:6.9,POD:2.4,SALF:null, ERC:2.0,JUNTS:1.8,BILDU:1.4,PNV:0.9,BNG:0.8,CC:0.4,AA:1.2, seats:"PP 140–142 · PSOE 100–102 · Vox 66–68 · FA 9–10 · Junts 8–9 · ERC 7–8 · Bildu 6–7 · PNV 4–5 · AA 2–3 · BNG 2 · CC 1 · Podemos 0–1"},
  {firm:"Sigma Dos", media:"El Mundo", d:"2026-11-01", field:"29–30 oct. · 2.505", PP:31.1,PSOE:24.6,VOX:19.3,FA:7.1,POD:1.9,SALF:null, CFV:0.9, ERC:3.0,JUNTS:1.1,BILDU:1.3,PNV:0.9,BNG:1.0,CC:0.4,UPN:0.2,AA:1.4, seats:"PP 133–139 · PSOE 97–103 · Vox 63–69 · FA 9–11 · ERC 9–11 · Bildu 7–8 · Junts 6 · PNV 5–6 · AA 3–4 · Compromís 2–3 · BNG 2 · Podemos 0–1 · CC 0–1 · UPC 0–1"},
  {firm:"SocioMétrica", media:"El Español", d:"2026-11-01", field:"Acumulado 1 sep.–1 nov. · 4.893", PP:32.7,PSOE:26.6,VOX:19.1,FA:4.9,POD:1.7,SALF:2.5, CFV:0.9, ERC:2.5,JUNTS:1.4,BILDU:1.4,PNV:0.8,BNG:0.9,CC:0.5,AA:1.4, seats:"PP+UPN 139 · PSOE 106 · Vox 64 · FA 7 (10 con Compromís y UPC) · ERC 9 · Bildu 7 · Junts 6 · PNV 4 · AA 2 · BNG 2 · CC 1"},
  {firm:"EM-Analytics", media:"Electomanía (ElectoPanel)", d:"2026-11-01", field:"28–30 oct. · 1.527", PP:31.5,PSOE:25.8,VOX:19.2,FA:6.2,POD:1.7,SALF:1.6, seats:"PP 133 · PSOE 108 · Vox 64 · FA 12 · Podemos 1"},
  {firm:"Sondaxe", media:"La Voz de Galicia", d:"2026-11-01", field:"26–28 oct. · 1.200", PP:29.2,PSOE:26.9,VOX:19.2,FA:7.2,POD:2.0,SALF:2.4, ERC:2.6,JUNTS:1.3,BILDU:1.4,PNV:0.9,BNG:0.9,CC:0.3,UPN:0,AA:2.0},
  {firm:"Winston", media:"Artículo14", d:"2026-10-26", field:"21–23 oct. · 1.200 · en línea", PP:29.4,PSOE:27.1,VOX:19.2,FA:5.6,POD:null,SALF:null, seats:"PP 121 · PSOE 115 · Vox 69 · FA 9 · Podemos 2"},
  {firm:"Sigma Dos", media:"El Mundo", d:"2026-10-26", field:"8–22 oct. · 3.122", PP:30.6,PSOE:26.1,VOX:19.9,FA:7.4,POD:2.8,SALF:null, CFV:0.8, ERC:2.5,JUNTS:1.2,BILDU:1.2,PNV:0.9,BNG:0.9,CC:0.4,UPN:0.2,AA:1.0, seats:"PP+UPN 125–131 · PSOE 103–109 · Vox 66–69 · FA 10–12 · ERC 8–9 · Bildu 7–8 · Junts 6–7 · PNV 4–5 · Compromís 2–3 · AA 2–3 · BNG 2 · Podemos 1 · CC 0–1"},
  {firm:"NC Report", media:"La Razón", d:"2026-10-26", field:"22–24 oct.", PP:32.9,PSOE:25.8,VOX:19.0,FA:6.6,POD:2.6,SALF:null, ERC:2.0,JUNTS:1.8,BILDU:1.4,PNV:0.9,AA:1.3, seats:"PP 141–143 · PSOE 100–102 · Vox 64–66 · FA 8–9 · Junts 8–9 · ERC 7–8 · Bildu 6–7 · PNV 4–5 · AA 3 · BNG 1–2 · Podemos 1 · CC 1 · UPN 1"},
  {firm:"SocioMétrica", media:"El Español", d:"2026-10-26", field:"Acumulado desde el 1 sep. · 3.223", PP:32.1,PSOE:27.0,VOX:18.6,FA:4.6,POD:1.9,SALF:null, ERC:2.5,JUNTS:1.7,BILDU:1.3,PNV:0.8,BNG:0.9,CC:0.4,UPN:0.2,AA:1.2, seats:"PP 135 · PSOE 108 · Vox 63 · ERC 9 · Junts 7 · Bildu 7 · FA 6 · PNV 4 · AA 2 · BNG 2 · UPN-PP 2 · CC 1 · Podemos 0"},
  {firm:"Ateneo del Dato", media:"elDiario.es", d:"2026-10-25", field:"20–22 oct. · en línea", PP:31.1,PSOE:27.6,VOX:19.8,FA:6.8,POD:2.7,SALF:null, seats:"PP 119–134 · PSOE 102–117 · Vox 64–77 · FA 11–17 · Podemos 0–3"},
  {firm:"EM-Analytics", media:"Electomanía (ElectoPanel)", d:"2026-10-25", field:"17–23 oct. · 4.309", PP:30.9,PSOE:26.7,VOX:19.0,FA:5.8,POD:1.7,SALF:1.7, CFV:1.2, ERC:2.2,JUNTS:1.3,BILDU:1.4,PNV:1.0,BNG:1.0,CC:0.3,AA:1.1, seats:"PP 132 · PSOE 111 · Vox 62 · FA 11 · ERC 8 · Bildu 7 · PNV 6 · Junts 5 · BNG 3 · Compromís 2 · AA 2 · Podemos 1"},
  {firm:"IMOP Insights", media:"El Confidencial", d:"2026-10-23", field:"13–16 oct. · 1.000", PP:28.5,PSOE:27.1,VOX:20.0,FA:8.9,POD:1.9,SALF:1.2, ERC:2.2,JUNTS:1.2,BILDU:1.3,PNV:1.0,BNG:1.1,CC:0.6, seats:"PP 123 · PSOE 113 · Vox 72 · FA 14 · ERC 8 · Bildu 6 · PNV 5 · Junts 4 · BNG 2 · Podemos 1 · AA 1 · CC 1"},
  {firm:"Sigma Dos", media:"El Mundo", d:"2026-10-19", field:"1–14 oct. · 3.007", PP:31.5,PSOE:25.3,VOX:19.5,FA:7.2,POD:2.8,SALF:null, CFV:0.9, ERC:2.5,JUNTS:1.2,BILDU:1.2,PNV:0.9,BNG:0.8,CC:0.5,UPN:0.2,AA:0.8, seats:"PP 132–137 · PSOE 101–106 · Vox 65–68 · ERC 9 · FA 9–10 · Bildu 6–7 · Junts 6–7 · PNV 5–6 · Compromís 3–4 · BNG 2 · AA 1–2 · Podemos 1 · CC 1 · UPN 1"},
  {firm:"EM-Analytics", media:"Electomanía (ElectoPanel)", d:"2026-10-18", field:"15–17 oct. · 3.141", PP:31.8,PSOE:27.1,VOX:18.9,FA:4.9,POD:2.0,SALF:1.7, CFV:1.3, ERC:2.1,JUNTS:1.2,BILDU:1.4,PNV:1.0,BNG:1.0,CC:0.3,AA:1.1, seats:"PP 134 · PSOE 111 · Vox 62 · ERC 8 · FA 7 · Compromís 3 · AA 3 · Podemos 1"},
  {firm:"Opina 360", media:"El Plural", d:"2026-10-17", field:"Reestimación de los datos del CIS", out:true, PP:28.0,PSOE:28.0,VOX:17.8,FA:7.3,POD:3.5,SALF:1.6, seats:"PP 119 · PSOE 118 · Vox 67 · Sumar 13 · Podemos 1"},
  {firm:"CIS", media:"Barómetro de octubre", d:"2026-10-14", field:"1–6 oct. · 5.025", PP:22.2,PSOE:34.0,VOX:17.1,FA:6.1,POD:3.1,SALF:1.8, ERC:3.0,JUNTS:1.1,BILDU:1.6,PNV:0.6,BNG:0.9,CC:0.2,UPN:0.1, cis:true},
  {firm:"Ateneo del Dato · reestimación", media:"elDiario.es", d:"2026-10-14", field:"Reestimación de los datos del CIS", out:true, PP:28.2,PSOE:28.6,VOX:17.5,FA:7.9,POD:3.0,SALF:null, seats:"PP 119 · PSOE 116 · Vox 66 · Sumar 15 · Podemos 2"},
  {firm:"GAD3", media:"ABC", d:"2026-10-12", field:"6–8 oct. · 1.077", PP:31.4,PSOE:26.4,VOX:18.2,FA:7.4,POD:2.3,SALF:1.8, ERC:2.6,JUNTS:1.5,BILDU:1.5,PNV:1.0,BNG:0.9,CC:0.4,UPN:0.1,AA:1.0, seats:"PP 133 · PSOE 107 · Vox 65 · Sumar 10 · ERC 10 · Bildu 8 · Podemos 2"},
  {firm:"GESOP", media:"Prensa Ibérica", d:"2026-10-12", field:"6–8 oct. · 1.000", PP:28.7,PSOE:26.1,VOX:18.9,FA:8.0,POD:2.6,SALF:2.0, ERC:2.5,JUNTS:1.9, seats:"PP 121–125 · PSOE 108–112 · Vox 68–72 · FA 14–17 · ERC 9–11 · Podemos 2"},
  {firm:"EM-Analytics", media:"Electomanía (ElectoPanel)", d:"2026-10-11", field:"5–9 oct. · 4.125", PP:31.5,PSOE:26.9,VOX:19.1,FA:4.9,POD:3.4,SALF:1.7, CFV:1.1, ERC:2.0,JUNTS:1.1,BILDU:1.4,PNV:1.1,BNG:1.0,CC:0.3,UPN:0.2,AA:1.1, seats:"PP 131 · PSOE 107 · Vox 67 · Sumar 8 · ERC 8 · Compromís 3 · AA 3 · Podemos 2"},
  {firm:"SocioMétrica", media:"El Español", d:"2026-10-11", field:"10–11 oct. · 1.000", PP:32.6,PSOE:26.2,VOX:18.8,FA:4.9,POD:2.8,SALF:2.1, CFV:0.9, ERC:2.0,JUNTS:1.5,BILDU:1.3,PNV:0.8,BNG:0.9,CC:0.5,UPN:0.2,AA:0.9, seats:"PP 141 · PSOE 104 · Vox 64 · Sumar 5 · Compromís 3 · ERC 8 · Podemos 2"},
  {firm:"Sigma Dos", media:"El Mundo", d:"2026-10-11", field:"1–8 oct. · 2.017", PP:31.9,PSOE:25.3,VOX:19.1,FA:7.6,POD:3.1,SALF:null, ERC:2.6,JUNTS:1.2,BILDU:1.1,PNV:0.9,BNG:0.9,CC:0.5,UPN:0.2,AA:0.8, seats:"PP 135 · PSOE 103 · Vox 68 · Sumar 9 · ERC 9 · Podemos 2 · AA 2"},
  {firm:"Target Point", media:"El Debate", d:"2026-10-11", field:"6–9 oct. · 1.002", PP:32.0,PSOE:25.9,VOX:18.7,FA:6.9,POD:3.4,SALF:1.3, seats:"PP 131–137 · PSOE 102–105 · Vox 62–66 · FA 10 · Podemos 2"},
  {firm:"Hamalgama Métrica", media:"Vozpópuli", d:"2026-10-11", field:"5–8 oct. · 1.000", PP:33.4,PSOE:25.3,VOX:19.6,FA:5.4,POD:3.3,SALF:1.8, ERC:1.9,JUNTS:1.7,BILDU:1.3,PNV:0.9,BNG:0.8,CC:0.5,UPN:0.2, seats:"PP 144 · PSOE 103 · Vox 68 · Sumar 5 · Podemos 2"},
  {firm:"40dB", media:"El País / SER", d:"2026-10-09", field:"7–8 oct. · 800", PP:31.9,PSOE:28.1,VOX:18.9,FA:5.3,POD:2.3,SALF:1.8, seats:"PP 123–140 · PSOE 105–117 · Vox 63–74 · Sumar 5–7 · Podemos 2"},
  {firm:"IMOP Insights", media:"El Confidencial", d:"2026-10-09", field:"5–7 oct. · 900", PP:30.4,PSOE:26.5,VOX:19.0,FA:7.6,POD:2.3,SALF:1.9, seats:"PP 130 · PSOE 110 · Vox 70 · Sumar 11 · Podemos 1"},
  {firm:"DYM", media:"20minutos", d:"2026-10-09", field:"5–7 oct. · 1.011", PP:34.0,PSOE:28.2,VOX:18.2,FA:3.6,POD:2.6,SALF:0.5, seats:"PP 139–143 · PSOE 107–111 · Vox 61–65 · Sumar 3–5 · Podemos 1–2"},
  {firm:"Invymark", media:"laSexta", d:"2026-10-09", PP:32.8,PSOE:28.0,VOX:18.8,FA:6.3,POD:3.2,SALF:1.8, ERC:1.9,JUNTS:1.2,BILDU:1.5,PNV:1.1},
  {firm:"NC Report", media:"La Razón", d:"2026-10-08", field:"1–6 oct. · 1.000", PP:34.1,PSOE:25.0,VOX:18.2,FA:5.3,POD:3.9,SALF:null, ERC:1.8,JUNTS:2.9,BILDU:1.4,PNV:0.9,BNG:0.7,CC:0.4,UPN:0.2, seats:"PP 146–148 · PSOE 98–102 · Vox 61–64 · Junts 10–11 · Sumar 6–8 · Podemos 2–4"},
  {firm:"EM-Analytics", media:"Electomanía", d:"2026-10-03", PP:31.3,PSOE:26.9,VOX:19.4,FA:6.3,POD:3.4,SALF:1.7, ERC:2.0,JUNTS:1.1,BILDU:1.4,PNV:1.1,BNG:1.0,CC:0.3,UPN:0.2,AA:1.1},
  {firm:"SocioMétrica", media:"El Español", d:"2026-10-03", PP:33.4,PSOE:26.5,VOX:18.1,FA:5.3,POD:3.1,SALF:2.2, ERC:2.2,JUNTS:1.2,BILDU:1.3,PNV:1.1,BNG:0.9,CC:0.6,UPN:0.2},
  {firm:"Ateneo del Dato", media:"", d:"2026-10-01", PP:33.2,PSOE:27.5,VOX:19.2,FA:7.0,POD:3.3,SALF:null},
  {firm:"40dB", media:"El País / SER", d:"2026-09-28", PP:31.6,PSOE:27.4,VOX:18.4,FA:5.6,POD:2.7,SALF:2.0},
  {firm:"SocioMétrica", media:"El Español", d:"2026-09-26", PP:33.9,PSOE:25.7,VOX:18.0,FA:5.7,POD:3.3,SALF:2.0, ERC:2.0,JUNTS:1.2,BILDU:1.4,PNV:0.9,BNG:1.0,CC:0.6,UPN:0.2, seats:"PP 145 · PSOE 107 · Vox 62 · Sumar 5"},
  {firm:"Celeste-Tel", media:"Onda Cero", d:"2026-09-21", PP:33.9,PSOE:25.4,VOX:17.8,FA:6.4,POD:3.3,SALF:1.7, ERC:2.0,JUNTS:1.5,BILDU:1.4,PNV:1.1,BNG:0.8,CC:0.5,UPN:0.2},
  {firm:"DYM", media:"Henneo", d:"2026-09-21", PP:34.7,PSOE:26.3,VOX:17.3,FA:4.5,POD:3.7,SALF:1.0, seats:"PP 144–148 · PSOE 102–105 · Vox 58–61 · Sumar 6–7"},
  {firm:"Invymark", media:"laSexta", d:"2026-09-11", PP:33.7,PSOE:26.8,VOX:18.6,FA:6.1,POD:3.3,SALF:1.8},
  {firm:"Target Point", media:"El Debate", d:"2026-09-10", PP:31.5,PSOE:25.6,VOX:18.9,FA:6.9,POD:2.8,SALF:2.5},
  {firm:"Hamalgama Métrica", media:"Vozpópuli", d:"2026-09-08", PP:33.6,PSOE:25.1,VOX:19.3,FA:5.6,POD:3.8,SALF:1.6, ERC:1.9,JUNTS:1.4,BILDU:1.3,PNV:0.9,BNG:0.8,CC:0.5,UPN:0.2},
  {firm:"CIS", media:"Barómetro de septiembre", d:"2026-09-04", PP:25.5,PSOE:31.0,VOX:16.6,FA:5.7,POD:3.7,SALF:1.8, ERC:2.5,JUNTS:0.7,BILDU:1.3,PNV:0.7,BNG:0.7,CC:0.2,UPN:0.1, cis:true},
  {firm:"NC Report", media:"La Razón", d:"2026-09-03", PP:34.5,PSOE:24.9,VOX:18.3,FA:5.7,POD:3.4,SALF:null, ERC:2.0,JUNTS:1.6,BILDU:1.4,PNV:1.0,BNG:0.8,CC:0.4,UPN:0.2},
  {firm:"GAD3", media:"", d:"2026-09-03", PP:31.1,PSOE:26.1,VOX:18.2,FA:7.0,POD:3.1,SALF:1.5, ERC:2.3,JUNTS:1.2,BILDU:1.5,PNV:0.9,BNG:0.9,CC:0.3,UPN:0.2,AA:1.0},
  {firm:"More in Common", media:"", d:"2026-08-28", PP:28.7,PSOE:27.0,VOX:20.3,FA:6.6,POD:3.6,SALF:2.3},
  {firm:"Data10", media:"OKdiario", d:"2026-08-27", PP:34.3,PSOE:25.4,VOX:18.1,FA:6.3,POD:3.6,SALF:null, ERC:2.0,JUNTS:1.4,BILDU:1.4,PNV:0.9,BNG:0.9,CC:0.5,UPN:0.2,AA:0.7, seats:"PP 145 · PSOE 100 · Vox 63 · Sumar 8"},
  {firm:"Sigma Dos", media:"El Mundo", d:"2026-08-26", PP:33.1,PSOE:25.4,VOX:17.9,FA:6.6,POD:2.8,SALF:null, ERC:2.4,JUNTS:1.1,BILDU:1.2,PNV:1.0,BNG:0.8,CC:0.5,UPN:0.2,AA:0.8, seats:"PP 143 · PSOE 101 · Vox 61 · Sumar 10"},
  {firm:"Cluster17", media:"Agenda Pública", d:"2026-08-25", PP:30.1,PSOE:28.1,VOX:16.1,FA:6.1,POD:3.6,SALF:1.7, ERC:2.0,JUNTS:1.6,BILDU:1.3,PNV:1.1}
];
const MINOR_DEFAULTS = {ERC:2.07,JUNTS:1.33,BILDU:1.38,PNV:1.02,BNG:0.87,CC:0.43,UPN:0.2,AA:1.0};

/* Serie 2026 para la evolución (sin CIS). [mes(1-11), PP, PSOE, Vox, Sumar, Podemos, SALF] */
const TREND = [
 [1,32.4,26.1,17.8,8.2,4.6,null],[1,32.1,26.1,20.0,5.8,4.1,1.8],[1,34.4,27.0,16.6,5.0,5.1,0.5],[1,32.1,26.0,19.9,5.6,4.2,1.7],[1,32.2,26.5,17.9,7.2,4.2,1.5],[1,33.7,27.1,16.9,5.2,4.9,0.7],[1,32.6,26.5,19.4,5.2,4.1,1.6],[1,30.0,26.1,19.2,8.0,3.2,1.8],[1,30.0,26.5,17.8,8.3,4.3,1.7],[1,32.5,25.7,17.9,6.5,3.8,2.1],[1,32.3,26.9,19.7,5.0,4.0,1.5],[1,33.5,26.3,17.6,6.1,4.4,null],[1,31.5,27.1,17.9,5.9,3.5,2.1],[1,32.2,26.8,19.8,4.7,4.5,1.5],
 [2,31.9,26.4,18.3,8.4,4.1,null],[2,32.0,26.5,20.1,5.7,3.8,2.2],[2,30.2,27.7,18.8,5.9,3.3,2.3],[2,29.4,27.0,20.3,7.2,3.8,null],[2,31.9,26.5,20.3,5.2,3.8,2.4],[2,30.5,25.8,20.3,6.7,3.7,2.4],[2,32.1,25.0,18.4,7.2,4.2,2.5],[2,33.1,25.9,18.1,6.0,4.3,null],[2,32.0,26.7,20.1,5.7,4.0,2.0],[2,31.6,26.0,19.5,6.6,2.2,2.9],[2,31.8,27.0,19.6,6.0,3.9,1.8],[2,31.2,27.7,18.0,6.4,3.7,1.6],
 [3,32.5,27.7,17.1,7.7,3.5,null],[3,31.6,28.8,19.3,5.4,3.9,1.6],[3,31.7,27.6,18.3,6.9,3.3,2.2],[3,31.1,28.6,18.7,5.8,2.7,1.6],[3,34.6,27.9,15.8,4.9,3.8,0.8],[3,31.9,26.5,18.0,6.6,3.6,2.5],[3,31.1,29.0,19.8,5.1,3.8,1.6],[3,30.7,28.9,20.3,5.1,3.8,1.9],[3,31.0,28.4,19.2,5.2,3.6,1.9],[3,30.5,28.3,19.5,5.0,3.3,1.9],
 [4,32.3,28.4,17.2,6.9,3.5,null],[4,31.3,28.4,17.9,5.7,2.5,2.3],[4,31.7,27.5,18.4,5.6,3.8,2.6],[4,31.1,28.0,17.1,7.7,2.9,1.8],[4,31.9,28.5,18.0,5.9,3.8,2.0],[4,32.4,27.5,17.7,6.5,3.5,1.9],[4,31.8,27.0,16.9,6.6,3.4,2.6],[4,31.5,28.7,18.1,5.7,3.7,1.9],[4,31.2,29.1,18.4,5.8,3.7,1.8],[4,32.8,26.9,18.3,5.8,3.8,null],[4,30.9,28.4,18.3,5.8,1.8,2.2],[4,30.8,29.3,18.7,5.6,3.7,1.8],
 [5,33.9,25.9,17.4,5.7,2.2,2.5],[5,33.1,27.8,17.6,5.5,3.6,1.7],[5,32.2,28.8,18.5,5.8,3.8,1.9],[5,31.2,25.4,18.9,5.3,3.1,2.0],[5,33.1,26.8,17.1,5.9,3.1,1.4],[5,34.7,25.1,17.9,6.3,3.6,null],[5,34.8,27.7,16.0,5.7,3.5,1.1],[5,32.0,29.1,18.5,6.0,3.8,1.8],[5,32.0,28.7,18.3,6.2,3.8,2.0],[5,32.0,29.0,18.2,6.0,3.8,2.0],[5,32.0,28.3,17.9,5.9,3.8,2.0],
 [6,32.0,28.0,17.2,5.8,3.1,2.1],[6,31.2,27.1,18.5,7.6,1.8,1.9],[6,31.3,25.7,17.1,8.2,3.3,2.2],[6,33.5,27.3,17.5,5.7,3.5,1.7],[6,33.0,26.8,18.2,5.9,3.6,1.8],[6,33.0,27.1,18.1,5.9,3.6,1.8],[6,32.0,25.6,18.1,7.2,3.2,2.2],[6,32.8,27.7,18.2,5.9,3.6,1.8],[6,32.6,26.4,17.2,7.0,3.4,null],[6,32.4,28.2,18.3,5.9,3.6,1.9],[6,32.4,27.7,17.4,6.2,2.3,2.1],
 [7,32.5,27.0,18.3,5.9,3.5,2.0],[7,34.9,27.0,16.5,3.8,4.1,1.0],[7,32.8,26.1,17.3,7.4,3.0,null],[7,32.5,26.3,17.8,6.6,3.6,1.5],[7,32.1,26.1,17.6,6.1,2.7,2.4],[7,32.5,27.5,18.3,6.1,3.3,2.0],[7,32.8,27.1,18.5,6.0,3.5,1.8],[7,29.5,27.0,19.2,7.2,3.7,1.6],[7,29.4,26.5,17.8,7.7,4.0,2.0],[7,33.8,25.9,18.8,5.9,3.8,1.6],[7,33.6,25.7,16.9,6.0,2.8,2.2],[7,33.0,27.1,18.3,5.9,3.6,1.8],[7,34.5,25.0,17.8,6.1,3.6,null],
 [8,32.3,25.7,19.0,6.4,3.6,2.0],[8,34.3,25.4,18.1,6.3,3.6,null],[8,33.1,25.4,17.9,6.6,2.8,null],[8,30.1,28.1,16.1,6.1,3.6,1.7],[8,32.0,26.1,19.0,6.4,3.5,2.0],[8,31.8,26.2,19.2,6.5,3.7,1.8],[8,32.1,26.2,19.1,6.2,3.9,1.9],[8,33.8,26.0,17.0,5.9,2.7,2.3],[8,34.2,25.2,18.0,5.9,3.5,null],[8,32.5,27.2,18.6,5.9,3.7,2.0],[8,28.7,27.0,20.3,6.6,3.6,2.3],
 [9,31.1,26.1,18.2,7.0,3.1,1.5],[9,34.5,24.9,18.3,5.7,3.4,null],[9,33.6,25.1,19.3,5.6,3.8,1.6],[9,31.5,25.6,18.9,6.9,2.8,2.5],[9,33.7,26.8,18.6,6.1,3.3,1.8],[9,34.7,26.3,17.3,4.5,3.7,1.0],[9,33.9,25.4,17.8,6.4,3.3,1.7],[9,33.9,25.7,18.0,5.7,3.3,2.0],[9,31.6,27.4,18.4,5.6,2.7,2.0],
 [10,33.2,27.5,19.2,7.0,3.3,null],[10,33.4,26.5,18.1,5.3,3.1,2.2],[10,31.3,26.9,19.4,6.3,3.4,1.7],
 [10,34.1,25.0,18.2,5.3,3.9,null],[10,32.8,28.0,18.8,6.3,3.2,1.8],[10,31.9,28.1,18.9,5.3,2.3,1.8],[10,30.4,26.5,19.0,7.6,2.3,1.9],[10,34.0,28.2,18.2,3.6,2.6,0.5],[10,33.4,25.3,19.6,5.4,3.3,1.8],[10,31.9,25.3,19.1,7.6,3.1,null],[10,32.0,25.9,18.7,6.9,3.4,1.3],[10,32.6,26.2,18.8,5.8,2.8,2.1],[10,31.5,26.9,19.1,6.0,3.4,1.7],[10,31.4,26.4,18.2,7.4,2.3,1.8],[10,28.7,26.1,18.9,8.0,2.6,2.0],[10,31.8,27.1,18.9,6.2,2.0,1.7],[10,31.5,25.3,19.5,8.1,2.8,null],
 [10,28.5,27.1,20.0,8.9,1.9,1.2],[10,30.9,26.7,19.0,7.0,1.7,1.7],[10,31.1,27.6,19.8,6.8,2.7,null],[10,32.1,27.0,18.6,4.6,1.9,null],[10,32.9,25.8,19.0,6.6,2.6,null],[10,30.6,26.1,19.9,8.2,2.8,null],
 [10,29.4,27.1,19.2,5.6,null,null],
 [11,32.2,30.2,17.6,4.8,1.1,1.7],[11,31.0,27.1,19.4,7.1,0.8,null],[11,31.5,26.9,19.4,6.5,2.1,1.5],[11,30.4,27.6,18.7,5.8,1.1,2.4],[11,29.5,27.2,19.6,5.9,2.2,2.0],[11,29.1,31.9,16.4,7.3,1.6,2.0],[11,28.5,27.8,19.6,6.9,1.0,2.7],[11,32.2,28.2,19.1,6.4,null,null],
 [11,31.5,30.3,18.0,4.9,1.1,1.7],[11,32.1,26.1,19.0,7.6,1.5,null],[11,31.5,26.9,19.0,6.9,0.9,1.6],[11,30.6,27.0,18.7,7.3,1.6,null],[11,28.4,31.7,16.9,7.3,1.7,2.0],[11,31.0,25.6,19.7,6.7,1.4,null],[11,31.6,27.8,19.1,5.6,1.2,2.2],[11,30.7,26.7,19.0,6.0,1.4,2.1],[11,30.8,26.4,18.2,6.4,2.2,1.6],[11,29.6,25.9,20.3,9.2,1.8,null],[11,31.1,26.4,18.7,8.4,1.6,2.5],
 [11,33.1,27.3,18.6,5.6,1.9,0.4],[11,28.3,31.1,17.3,7.6,1.7,2.0],[11,32.4,24.7,19.8,6.9,3.1,1.5],[11,31.9,29.9,18.0,5.0,1.2,2.0],[11,31.9,25.9,18.6,7.2,1.4,1.3],[11,33.0,25.6,19.3,6.9,2.4,null],[11,31.0,25.2,19.4,7.7,1.6,null],[11,31.5,28.6,18.6,6.1,1.5,1.7],[11,32.0,27.7,18.9,5.3,1.2,2.2],[11,29.8,25.9,19.9,8.1,1.2,1.7],[11,29.7,27.3,18.6,7.1,2.2,1.6],[11,31.1,25.3,19.2,7.6,1.8,1.9],[11,31.4,25.7,19.2,8.0,1.9,1.6],[11,28.3,27.6,20.8,7.8,2.6,2.4],
 [11,31.8,25.5,19.9,6.6,2.4,2.6],[11,32.4,26.4,19.9,5.4,2.2,1.8],[11,33.0,25.6,19.3,6.9,2.4,null],[11,31.1,24.6,19.3,8.0,1.9,null],[11,32.7,26.6,19.1,5.8,1.7,2.5],[11,31.5,25.8,19.2,6.2,1.7,1.6],[11,29.2,26.9,19.2,7.2,2.0,2.4],
];

/* ---------- Calendario (RD 806/2026 y LOREG) ---------- */
const CALENDAR = [
  {d:"2026-10-05", t:"Sánchez anuncia la disolución de las Cortes", k:"hecho"},
  {d:"2026-10-06", t:"El BOE publica el Real Decreto 806/2026 de convocatoria", k:"hecho"},
  {d:"2026-10-14", t:"Primarias abiertas de Podemos (14–15 oct.): Irene Montero, candidata con el 90%", k:"hecho"},
  {d:"2026-10-16", t:"Cierre del plazo de coaliciones: nueve registradas, sin acuerdo entre Frente Amplio y Podemos", k:"hecho"},
  {d:"2026-10-17", t:"Presentación del Frente Amplio con Ada Colau; el PSOE proclama a Sánchez candidato", k:"hecho"},
  {d:"2026-10-19", t:"Feijóo firma su «Contrato con España»; Vox ofrece al PP un entendimiento para el Senado", k:"hecho"},
  {d:"2026-10-20", t:"ERC aprueba sus listas al Congreso y al Senado", k:"hecho"},
  {d:"2026-10-21", t:"Se abre la presentación de candidaturas", k:"hecho"},
  {d:"2026-10-22", t:"El PSOE acepta el cara a cara del 16 de noviembre; el PP cierra su lista por Madrid", k:"hecho"},
  {d:"2026-10-23", t:"Publicación definitiva del censo electoral", k:"hecho"},
  {d:"2026-10-24", t:"Sánchez promete blindar el aborto en la Constitución; el Frente Amplio propone jubilación a los 65 y ninguna pensión por debajo del SMI", k:"hecho"},
  {d:"2026-10-26", t:"Cierra el plazo de candidaturas. PP y Vox anuncian su acuerdo para el Senado", k:"hecho"},
  {d:"2026-10-27", t:"Los Comuns retiran sus listas al Senado en Girona, Lleida y Tarragona en favor del PSC", k:"hecho"},
  {d:"2026-10-28", t:"El BOE publica las 929 candidaturas presentadas. El Gobierno entrega al Supremo la lista de la «ley de nietos». Accidente ferroviario de Urda (Toledo): los partidos, salvo Vox, suspenden la precampaña", k:"hecho"},
  {d:"2026-10-29", t:"Tres días de luto oficial (29–31 de octubre)", k:"hecho"},
  {d:"2026-10-31", t:"Sorteo de los miembros de las mesas electorales (31 oct.–4 nov.; la notificación llega como tarde el 7)", k:"hecho"},
  {d:"2026-11-02", t:"Las juntas electorales proclaman las candidaturas. Los partidos retoman la precampaña tras el luto", k:"hecho"},
  {d:"2026-11-03", t:"El BOE publica las candidaturas proclamadas. Óscar Puente dimite como ministro de Transportes y renuncia a encabezar la lista del PSOE por Valladolid", k:"hecho"},
  {d:"2026-11-04", t:"Carlos Cuerpo asume Transportes de forma transitoria. Recursos contra la proclamación de candidaturas (4–5 nov.); amparo ante el Constitucional hasta el 9", k:"hecho"},
  {d:"2026-11-09", t:"El Supremo rechaza suspender el voto de los hijos de los nacionalizados por la «ley de nietos». PSOE y PP aceptan que la Academia de Televisión organice los debates", k:"hecho"},
  {d:"2026-11-10", t:"Feijóo presenta el programa del PP (249 medidas). El Gobierno aprueba el decreto de familias monoparentales. Funeral en Toledo por las víctimas de Urda", k:"hecho"},
  {d:"2026-11-11", t:"Huelga general de 24 horas por la vivienda y los salarios (CCOO, UGT, CGT y Sindicato de Inquilinas)", k:"hecho"},
  {d:"2026-11-12", t:"La Diputación Permanente convalida un decreto de vivienda (35–34) y tumba el de prórroga automática de alquileres. Vox y Frente Amplio presentan sus programas", k:"hecho"},
  {d:"2026-11-13", t:"Empieza la campaña electoral (00:00 h)", k:"hecho"},
  {d:"2026-11-15", t:"El PSOE presenta su programa en Alcorcón", k:"hecho"},
  {d:"2026-11-17", t:"Podemos presenta su programa. EH Bildu y Junts publican los suyos entre el 16 y el 19", k:"hecho"},
  {d:"2026-11-19", t:"Cara a cara Sánchez–Feijóo, organizado por la Academia de Televisión: casi 10 millones de espectadores (69,7% de cuota)", k:"hecho"},
  {d:"2026-11-19", t:"Último día para solicitar el voto por correo", k:"hecho"},
  {d:"2026-11-23", t:"Último día en que pueden publicarse encuestas", k:"plazo"},
  {d:"2026-11-23", t:"Debate de ocho portavoces en RTVE (22:00), moderado por Xabier Fortes: PP, PSOE, Vox, Frente Amplio, ERC, Junts, EH Bildu y PNV. La Junta Electoral rechazó que entrara Podemos", k:"debate"},
  {d:"2026-11-25", t:"Último día para depositar el voto por correo en Correos", k:"votante"},
  {d:"2026-11-26", t:"Debate a cuatro de la Academia de Televisión, en RTVE: Sánchez, Feijóo, Abascal y Colau. La Junta Electoral decide si entra Irene Montero", k:"debate"},
  {d:"2026-11-27", t:"Termina la campaña (24:00 h)", k:"plazo"},
  {d:"2026-11-28", t:"Jornada de reflexión", k:"plazo"},
  {d:"2026-11-29", t:"Elecciones generales: Congreso y Senado", k:"votante"},
  {d:"2026-12-23", t:"Sesión constitutiva de las nuevas Cortes (10:00 h)", k:"plazo"}
];

/* ---------- Novedades (Resumen · «Lo último») ---------- */
const NEWS = [
  ["16–20 nov.","Ocho encuestas nuevas: el PSOE sigue recortando y en la media (sin CIS) queda en PP 30,9%, PSOE 27,4%, Vox 19,0% y Frente Amplio con Compromís 6,8%. Todas dan mayoría a PP y Vox salvo SW Demoscopia, que pone primero al PSOE (31,9%). La última semana para publicar encuestas acaba el 23."],
  ["19 nov.","Cara a cara Sánchez–Feijóo: casi 10 millones de espectadores (69,7% de cuota). En la encuesta de elDiario.es, el 45,2% ve ganador a Feijóo y el 31,9% a Sánchez, pero solo un 1% dice que cambiará su voto. PSOE y PP se atribuyen la victoria."],
  ["19 nov.","Ya han publicado programa todos los partidos con representación: EH Bildu («Posible Egin», pensión mínima de 1.220 € y semana de 32 horas) y Junts («Catalunya en el centro») fueron los últimos."],
  ["18 nov.","La Junta Electoral rechaza que Podemos entre en el debate de portavoces del 23 en RTVE. Falta su decisión sobre el debate a cuatro del 26."],
  ["17 nov.","Podemos presenta su programa, «Así de básico: paz, casa y trabajo» (442 propuestas): alquileres un 40% más bajos por ley, 30 horas, salario mínimo de 1.800 €, nacionalizar Repsol y salir de la OTAN."],
  ["15 nov.","El PSOE presenta su programa, «La fuerza de seguir avanzando»: vivienda como derecho fundamental, 100.000 viviendas públicas, 37,5 horas y pensiones con el IPC en la Constitución."],
  ["12 nov.","Vox («Es sentido común», 115 medidas) y Frente Amplio («100+15») presentan sus programas. El CIS preelectoral da ganador al PSOE (33,3%) y es el único que no da mayoría a PP y Vox."],
  ["12 nov.","La Diputación Permanente convalida por 35 a 34 el decreto principal de vivienda y tumba el de prórroga automática de los alquileres."],
  ["10 nov.","El PP («La reconstrucción nacional», 249 medidas) y SALF («Contrato electoral simplificado», 119 medidas) presentan sus programas."],
];


const CONTEXT = [
  ["23 jul. 2023","Elecciones generales: PP 137 escaños, PSOE 121. Sánchez es investido en noviembre con 179 votos (PSOE, Sumar, ERC, Junts, Bildu, PNV, BNG y CC)."],
  ["Oct. 2025","Junts retira su apoyo al Gobierno. Desde entonces cada votación depende de acuerdos puntuales y no hay Presupuestos para 2026."],
  ["Dic. 2025 – may. 2026","Elecciones autonómicas en Extremadura, Aragón, Castilla y León y Andalucía. El PP gana y gobierna con Vox en las cuatro comunidades."],
  ["Verano 2026","Las encuestas recogen la crisis de Ceuta: PP y Vox superan juntos el 50% de estimación en varios sondeos."],
  ["23 sep. 2026","Desahucio de Maricarmen, de 87 años, en Madrid. Siguen protestas masivas por la vivienda."],
  ["2 oct. 2026","El Congreso tumba los dos decretos de vivienda del Gobierno con los votos de PP, Vox y Junts."],
  ["5–6 oct. 2026","Sánchez convoca elecciones para el 29 de noviembre y el Gobierno vuelve a aprobar los decretos, ahora con un fondo de 10.000 millones para la primera compra."],
  ["16–17 oct. 2026","Cierre de coaliciones sin unidad entre Frente Amplio y Podemos. Colau, candidata del Frente Amplio; Montero, de Podemos."],
  ["19–22 oct. 2026","Feijóo presenta su «Contrato con España» y cierra su lista por Madrid. PP y Vox negocian cómo no dividir el voto de la derecha en el Senado."],
  ["26 oct. 2026","Cierre de candidaturas. PP y Vox anuncian un acuerdo para el Senado: Vox se retira en seis provincias y el PP en tres."],
  ["28 oct. 2026","El BOE publica 929 candidaturas. Accidente ferroviario de Urda (Toledo), con al menos 68 muertos: tres días de luto oficial y precampaña suspendida salvo por Vox."],
  ["1–2 nov. 2026","Primeras encuestas tras Urda: el PSOE cae en todas y PP y Vox amplían su ventaja. Proclamación de candidaturas y fin del luto."],
  ["3–4 nov. 2026","Óscar Puente dimite como ministro de Transportes y deja la cabeza de lista del PSOE por Valladolid. Carlos Cuerpo asume la cartera."],
  ["10 nov. 2026","El PP presenta su programa, el primero de los grandes partidos. La campaña empieza el 13."],
  ["12–15 nov. 2026","Vox (12), Frente Amplio (12) y PSOE (15) presentan sus programas. Se cierran los debates: cara a cara el 19, portavoces el 23 y debate a cuatro el 26."],
  ["17–19 nov. 2026","Podemos, EH Bildu y Junts publican sus programas. Cara a cara Sánchez–Feijóo, con casi 10 millones de espectadores."]
];

/* ---------- Parlamentos autonómicos (resultado de las últimas elecciones de cada comunidad) ----------
   seats: [nombre, escaños, clave de PARTIES o color, familia]  — ordenados de izquierda a derecha en el hemiciclo.
   familia: PP, PSOE, VOX o "OTR" (para el recuento total). gov: partido de la presidencia; gt: abs (mayoría absoluta), coal (coalición), min (minoría). */
const PARLIAMENTS = [
  {n:"Andalucía", ch:"Parlamento de Andalucía", el:"2026-05-17", pres:"Juanma Moreno", gov:"PP", gt:"coal", how:"Coalición PP–Vox. Investido el 2 jul. 2026 con los votos de PP y Vox, tras fallar la primera votación.",
   seats:[["Adelante Andalucía",8,"AA","OTR"],["Por Andalucía",5,"#8C3F7A","OTR"],["PSOE-A",28,"PSOE","PSOE"],["PP",53,"PP","PP"],["Vox",15,"VOX","VOX"]],
   src:"https://www.eldebate.com/espana/20260517/moreno-queda-dos-escanos-mayoria-absoluta-sanchez-lleva-psoe-mayor-batacazo-andalucia_418519.html"},
  {n:"Aragón", ch:"Cortes de Aragón", el:"2026-02-08", pres:"Jorge Azcón", gov:"PP", gt:"coal", how:"Coalición PP–Vox. Investido el 29 abr. 2026 con 39 votos (PP y Vox).",
   seats:[["IU-Sumar",1,"FA","OTR"],["CHA",6,"#C2410C","OTR"],["PSOE",18,"PSOE","PSOE"],["Existe",2,"#7A5BA6","OTR"],["PP",26,"PP","PP"],["Vox",14,"VOX","VOX"]],
   src:"https://es.wikipedia.org/wiki/Elecciones_a_las_Cortes_de_Arag%C3%B3n_de_2026"},
  {n:"Asturias", ch:"Junta General del Principado", el:"2023-05-28", pres:"Adrián Barbón", gov:"PSOE", gt:"coal", how:"Coalición PSOE–IU-Convocatoria por Asturies.",
   seats:[["Podemos",1,"POD","OTR"],["IU-Convocatoria",3,"#A3243B","OTR"],["PSOE",19,"PSOE","PSOE"],["Foro",1,"#2C6FB0","OTR"],["PP",17,"PP","PP"],["Vox",4,"VOX","VOX"]],
   src:"https://theobjective.com/espana/politica/2023-06-02/voto-exterior-ratifica-psoe-asturias/"},
  {n:"Baleares", ch:"Parlament de les Illes Balears", el:"2023-05-28", pres:"Marga Prohens", gov:"PP", gt:"min", how:"Gobierno del PP en minoría; Vox apoyó su investidura.",
   seats:[["Podem-EUIB",1,"POD","OTR"],["Més per Mallorca",4,"#E36F1E","OTR"],["Més per Menorca",2,"#3AA0A0","OTR"],["PSIB-PSOE",18,"PSOE","PSOE"],["Sa Unió (Formentera)",1,"#4C7FBF","OTR"],["PP",25,"PP","PP"],["Vox",8,"VOX","VOX"]],
   src:"https://www.vilaweb.cat/noticies/directe-eleccions-parlament-balear-corts-valencianes/"},
  {n:"Canarias", ch:"Parlamento de Canarias", el:"2023-05-28", pres:"Fernando Clavijo", gov:"CC", gt:"coal", how:"Coalición CC–PP.",
   seats:[["NC-BC",5,"#F28C28","OTR"],["PSOE",23,"PSOE","PSOE"],["ASG",3,"ASG","OTR"],["CC",19,"CC","OTR"],["AHI",1,"AHI","OTR"],["PP",15,"PP","PP"],["Vox",4,"VOX","VOX"]],
   src:"https://www.parcan.es/"},
  {n:"Cantabria", ch:"Parlamento de Cantabria", el:"2023-05-28", pres:"María José Sáenz de Buruaga", gov:"PP", gt:"min", how:"Gobierno del PP en minoría.",
   seats:[["PSOE",8,"PSOE","PSOE"],["PRC",8,"#C9A227","OTR"],["PP",15,"PP","PP"],["Vox",4,"VOX","VOX"]],
   src:"https://parlamento-cantabria.es/"},
  {n:"Castilla-La Mancha", ch:"Cortes de Castilla-La Mancha", el:"2023-05-28", pres:"Emiliano García-Page", gov:"PSOE", gt:"abs", how:"Mayoría absoluta del PSOE.",
   seats:[["PSOE",17,"PSOE","PSOE"],["PP",12,"PP","PP"],["Vox",4,"VOX","VOX"]],
   src:"https://www.cortesclm.es/"},
  {n:"Castilla y León", ch:"Cortes de Castilla y León", el:"2026-03-15", pres:"Alfonso Fernández Mañueco", gov:"PP", gt:"coal", how:"Coalición PP–Vox. Investido el 9 jun. 2026 con 47 votos (PP y Vox).",
   seats:[["PSOE",30,"PSOE","PSOE"],["UPL",3,"#B0234F","OTR"],["Soria ¡Ya!",1,"#2B7A78","OTR"],["Por Ávila",1,"#3A8F5C","OTR"],["PP",33,"PP","PP"],["Vox",14,"VOX","VOX"]],
   src:"https://www.publico.es/resultados-elecciones/autonomicas/2026/castilla-y-leon"},
  {n:"Cataluña", ch:"Parlament de Catalunya", el:"2024-05-12", pres:"Salvador Illa", gov:"PSOE", gt:"min", how:"Gobierno del PSC en minoría; investido con los votos de ERC y Comuns.",
   seats:[["CUP",4,"#D4C400","OTR"],["Comuns",6,"FA","OTR"],["ERC",20,"ERC","OTR"],["PSC",42,"PSOE","PSOE"],["Junts",35,"JUNTS","OTR"],["PP",15,"PP","PP"],["Vox",11,"VOX","VOX"],["Aliança Catalana",2,"AC","OTR"]],
   src:"https://www.parlament.cat/"},
  {n:"C. Valenciana", ch:"Corts Valencianes", el:"2023-05-28", pres:"Juanfran Pérez Llorca", gov:"PP", gt:"min", how:"Gobierno del PP en minoría con apoyo externo de Vox; sustituyó a Carlos Mazón en 2025. Ha descartado adelantar las autonómicas.",
   seats:[["Compromís",15,"CFV","OTR"],["PSPV-PSOE",31,"PSOE","PSOE"],["PP",40,"PP","PP"],["Vox",13,"VOX","VOX"]],
   src:"https://www.infobae.com/espana/agencias/2026/10/06/perez-llorca-no-se-plantea-adelantar-las-elecciones-en-la-comunitat-valenciana/"},
  {n:"Extremadura", ch:"Asamblea de Extremadura", el:"2025-12-21", pres:"María Guardiola", gov:"PP", gt:"coal", how:"Coalición PP–Vox desde abril de 2026, tras fallar la investidura de marzo.",
   seats:[["Unidas por Extremadura",7,"#7B3F8E","OTR"],["PSOE",18,"PSOE","PSOE"],["PP",29,"PP","PP"],["Vox",11,"VOX","VOX"]],
   src:"https://rtvc.es/resultado-de-las-elecciones-en-extremadura-21-de-diciembre-de-2025/"},
  {n:"Galicia", ch:"Parlamento de Galicia", el:"2024-02-18", pres:"Alfonso Rueda", gov:"PP", gt:"abs", how:"Mayoría absoluta del PP.",
   seats:[["BNG",25,"BNG","OTR"],["PSdeG-PSOE",9,"PSOE","PSOE"],["Democracia Ourensana",1,"#7C5C2E","OTR"],["PP",40,"PP","PP"]],
   src:"https://www.parlamentodegalicia.gal/"},
  {n:"Madrid", ch:"Asamblea de Madrid", el:"2023-05-28", pres:"Isabel Díaz Ayuso", gov:"PP", gt:"abs", how:"Mayoría absoluta del PP.",
   seats:[["Más Madrid",27,"#25A783","OTR"],["PSOE",27,"PSOE","PSOE"],["PP",70,"PP","PP"],["Vox",11,"VOX","VOX"]],
   src:"https://www.asambleamadrid.es/"},
  {n:"Murcia", ch:"Asamblea Regional de Murcia", el:"2023-05-28", pres:"Fernando López Miras", gov:"PP", gt:"min", how:"Gobierno del PP en minoría desde que Vox salió en julio de 2024.",
   seats:[["Podemos-IU-AV",2,"POD","OTR"],["PSOE",13,"PSOE","PSOE"],["PP",21,"PP","PP"],["Vox",9,"VOX","VOX"]],
   src:"https://www.asambleamurcia.es/"},
  {n:"Navarra", ch:"Parlamento de Navarra", el:"2023-05-28", pres:"María Chivite", gov:"PSOE", gt:"coal", how:"Coalición PSN–Geroa Bai–Contigo-Zurekin, en minoría.",
   seats:[["EH Bildu",9,"BILDU","OTR"],["Contigo-Zurekin",3,"#8E44AD","OTR"],["PSN-PSOE",11,"PSOE","PSOE"],["Geroa Bai",7,"GBAI","OTR"],["UPN",15,"UPN","OTR"],["PP",3,"PP","PP"],["Vox",2,"VOX","VOX"]],
   src:"https://parlamentodenavarra.es/"},
  {n:"País Vasco", ch:"Parlamento Vasco", el:"2024-04-21", pres:"Imanol Pradales", gov:"PNV", gt:"coal", how:"Coalición PNV–PSE-EE, con mayoría absoluta entre los dos.",
   seats:[["EH Bildu",27,"BILDU","OTR"],["Sumar",1,"FA","OTR"],["PSE-EE",12,"PSOE","PSOE"],["PNV",27,"PNV","OTR"],["PP",7,"PP","PP"],["Vox",1,"VOX","VOX"]],
   src:"https://www.legebiltzarra.eus/"},
  {n:"La Rioja", ch:"Parlamento de La Rioja", el:"2023-05-28", pres:"Gonzalo Capellán", gov:"PP", gt:"abs", how:"Mayoría absoluta del PP.",
   seats:[["Podemos-IU",2,"POD","OTR"],["PSOE",12,"PSOE","PSOE"],["PP",17,"PP","PP"],["Vox",2,"VOX","VOX"]],
   src:"https://nuevecuatrouno.com/2023/06/02/elecciones-28m-voto-extranjero-podemos-iu-conserva-dos-diputados/"},
  {n:"Ceuta", ch:"Asamblea de Ceuta", city:true, el:"2023-05-28", pres:"Juan Jesús Vivas", gov:"PP", gt:"min", how:"Gobierno del PP en minoría.",
   seats:[["Ceuta Ya!",2,"#D9822B","OTR"],["MDyC",3,"#2E8B57","OTR"],["PSOE",6,"PSOE","PSOE"],["PP",9,"PP","PP"],["Vox",5,"VOX","VOX"]],
   src:"https://www.idpbarcelona.net/docs/public/iccaa/2023/ceutaymelilla_2023.pdf"},
  {n:"Melilla", ch:"Asamblea de Melilla", city:true, el:"2023-05-28", pres:"Juan José Imbroda", gov:"PP", gt:"abs", how:"Mayoría absoluta del PP.",
   seats:[["CpM",5,"#2E8B57","OTR"],["PSOE",3,"PSOE","PSOE"],["Somos Melilla",1,"#E6A33E","OTR"],["PP",14,"PP","PP"],["Vox",2,"VOX","VOX"]],
   src:"https://theobjective.com/espana/tribunales/2023-07-04/justicia-rechaza-repetir-elecciones-melilla/"}
];

const SOURCES = [
  ["40dB., seguimiento del 20 nov. (PDF)","https://ep00.epimg.net/infografias/encuestas40db/2026/11-tracking-electoral/informe_tracking_dia08.pdf"],
  ["Sigma Dos, 19 nov. (El Mundo)","https://www.elmundo.es/elecciones/elecciones-generales/2026/11/19/6aff2a9afc6c83886c8b459b.html"],
  ["Data10, 19 nov. (OKDiario)","https://okdiario.com/espana/feijoo-llega-debate-46-puntos-ventaja-sobre-sanchez-historica-mayoria-absoluta-vox-21189868"],
  ["ElectoPanel, 19 nov. (Electomanía)","https://electomania.es/tracking-electopanel-19-nov-sanchez-mete-el-turbo-a-costa-de-su-izquierda-con-la-derecha-en-187-escanos/"],
  ["Public First, 19 nov. (POLITICO Europe)","https://www.politico.eu/article/spanish-election-race-tightens-final-week-poll/"],
  ["SW Demoscopia, barómetro n.º 14 (PDF)","https://laseptima.com/wp-content/uploads/2026/11/barometro-n14-17nov2026.pdf"],
  ["Sondaxe, 18 nov. (La Voz de Galicia)","https://www.lavozdegalicia.es/noticia/espana/2026/11/18/psoe-roza-empate-votos-pp-superaria-holgura-absoluta-vox/00031795030786200396610.htm"],
  ["Invymark, 16 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-invymark-261116.html"],
  ["Programa de Podemos (PDF)","https://podemos.info/wp-content/uploads/2026/11/29N-programa-Podemos.-Paz-casa-y-trabajo.pdf"],
  ["Resumen del programa de Podemos (El Mirón de Soria)","https://elmirondesoria.es/nacional/politica/paz-casa-y-trabajo-vertebran-las-propuestas-del-programa-electoral-de-podemos"],
  ["Programa de EH Bildu (BilbaoHiria)","https://bilbaohiria.com/euskal-herria/programa-electoral-eh-bildu-29n-pensiones-32-horas"],
  ["Programas del 29N, con el de Junts (ElNacional.cat)","https://www.elnacional.cat/es/politica/elecciones-generales-2026-estos-son-programas-electorales-partidos-29n_1727909_102.html"],
  ["Programa de SALF (The Objective)","https://theobjective.com/espana/politica/2026-11-10/alvise-megacarcel-diputado/"],
  ["Audiencia del cara a cara (elDiario.es)","https://www.eldiario.es/vertele/audiencias-tv/jueves-19-noviembre-2026-cara-cara-sanchez-feijoo-tv-10-millones-espectadores-antena-3-lider-rtve-cuatro-telecinco-podio_1_13679241.html"],
  ["Encuesta sobre el cara a cara (elDiario.es)","https://www.eldiario.es/politica/45-ve-feijoo-vencedor-cara-cara-pedro-sanchez-voto-apenas-mueve_1_13678798.html"],
  ["Podemos y la Junta Electoral (El Constitucional)","https://www.elconstitucional.es/en/national/politics/irene-montero-again-accuses-the-psoe-and-the-broad-front-of-wanting-to-leave-podemos-out-of-the-electoral-debate-on-november-26-there-is-third-option-in-this-country_10350_102.html"],
  ["CIS: avance del preelectoral (estudio 3584)","https://www.cis.es/es/w/avance-de-resultados-del-estudio-3584-preelectoral-elecciones-generales-2026-"],
  ["El CIS preelectoral y el resto de encuestas (elDiario.es)","https://www.eldiario.es/politica/cis-preelectoral-aleja-resto-encuestas-situa-suma-pp-vox-lejos-mayoria-absoluta_1_13658236.html"],
  ["Reestimación del CIS de Ateneo del Dato (elDiario.es)","https://www.eldiario.es/politica/calculo-alternativo-cis-preelectoral-da-mayoria-absoluta-pp-vox-psoe-seria-primera-fuerza_1_13659317.html"],
  ["40dB., seguimiento del 16 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-40db-261116.html"],
  ["NC Report, 16 nov. (Demócrata)","https://www.democrata.es/encuestas/elecciones-generales/encuesta-elecciones-generales-psoe-recorta-distancias-pero-pp-vox-conservan-hasta-205-escanos-segun-nc-report/"],
  ["IMOP, 16 nov. (Demócrata)","https://www.democrata.es/encuestas/elecciones-generales/encuesta-elecciones-generales-pp-psoe-suben-vox-pierde-cuatro-escanos-derecha-mantiene-mayoria-segun-imop/"],
  ["Target Point, 16 nov. (El Debate)","https://www.eldebate.com/espana/20261116/psoe-activa-medio-millon-votantes-recorta-no-pone-riesgo-mayoria-absoluta-pp-vox_480764.html"],
  ["Sigma Dos, 15 nov. (El Mundo)","https://www.elmundo.es/elecciones/elecciones-generales/2026/11/15/6af8afeae9cf4ab47b8b4586.html"],
  ["SocioMétrica, 15 nov. (El Español)","https://www.elespanol.com/espana/politica/20261115/sondeo-semanas-psoe-recorta-medio-punto-pp-derecha-mantiene-escanos-frente-sanchez-socios/1003744459132_0.html"],
  ["SW Demoscopia, 15 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-sw-demoscopia-261115.html"],
  ["ElectoPanel, 15 nov. (Electomanía)","https://electomania.es/tracking-electopanel-15-nov-vox-recupera-el-19-y-arana-escanos-a-pp-y-psoe/"],
  ["Sondaxe, 14 nov. (La Voz de Galicia)","https://www.lavozdegalicia.es/noticia/espana/2026/11/14/suma-pp-vox-superaria-absoluta-195-escanos-frente-106-psoe/00031794683613056404784.htm"],
  ["YouGov, 14 nov. (Ara)","https://www.ara.cat/politica/eleccions-generals/fort-ascens-vox-garanteix-majoria-absoluta-dretes-29-n_1_5907814.html"],
  ["Winston, 13 nov. (Artículo14)","https://www.articulo14.es/politica/el-pp-arranca-la-campana-con-25-escanos-de-ventaja-sobre-el-psoe-y-una-mayoria-holgada-con-vox-20261113.html"],
  ["Programa del PSOE «La fuerza de seguir avanzando» (PDF)","https://www.psoe.es/media-content/2026/11/PROGRAMAPSOE29N26.pdf"],
  ["Resumen del programa del PSOE (Infobae)","https://www.infobae.com/espana/2026/11/15/consulta-en-pdf-el-programa-electoral-del-psoe-para-las-elecciones-generales-impuesto-a-fondos-buitre-aborto-blindado-y-rechazo-al-5-en-defensa/"],
  ["Programa de Vox «Es sentido común» (PDF)","https://votasentidocomun.es/general/files/programa-elecct-vox.pdf"],
  ["Resumen del programa de Vox (Infobae)","https://www.infobae.com/espana/2026/11/12/vox-lleva-al-29-n-un-programa-electoral-con-repatriaciones-y-deportaciones-de-migrantes-prioridad-nacional-y-derogacion-de-leyes-de-genero/"],
  ["Programa «100+15» del Frente Amplio (GC Diario/Europa Press)","https://gcdiario.com/politica/615234-29n-frente-amplio-propone-una-ap-9-gratis-prestacion-de-200-euros-por-menor-y-una-farmaceutica-publica-en-santiago/"],
  ["Programa de ERC (PDF)","https://www.esquerrarepublicana.cat/documents/e2026-programa.pdf"],
  ["Programa del PNV (Demócrata)","https://www.democrata.es/en/politics/the-pnv-reaffirms-in-its-program-the-right-to-decide-national-recognition-and-a-new-political-status/"],
  ["Calendario de debates (Vozpópuli)","https://www.vozpopuli.com/espana/politica/el-calendario-de-los-debates-electorales-ya-esta-cerrado-estas-son-las-citas-claves-antes-del-29-n.html"],
  ["Cara a cara del 19 de noviembre (elDiario.es)","https://www.eldiario.es/vertele/noticias/debate-cara-a-cara-sanchez-feijoo-sera-jueves-19-noviembre-academia-tv_1_13662406.html"],
  ["Debate de ocho en RTVE (elDiario.es)","https://www.eldiario.es/vertele/noticias/rtve-confirma-debate-parlamentario-siete-planton-junts-moderado-xabier-fortes_1_13660805.html"],
  ["Decretos de vivienda en la Diputación Permanente (idealista)","https://www.idealista.com/news/inmobiliario/vivienda/2026/11/12/923779-la-diputacion-permanente-convalida-el-decreto-de-vivienda-y-rechaza-el-de"],
  ["Encuestas del 6 al 10 de noviembre (Electográfica: GAD3)","https://www.electografica.com/2026/11/encuesta-gad3-261109.html"],
  ["Sigma Dos, 8 nov. (sigmados.com)","https://www.sigmados.com/noticia?id=Zr7XEKTN9GLN00s"],
  ["40dB., informe preelectoral de noviembre (PDF)","https://ep00.epimg.net/infografias/encuestas40db/2026/11-preelectoral/2026_11_preelectoral_informe.pdf"],
  ["NC Report, 9 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-nc-report-261109.html"],
  ["DYM, 10 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-dym-261110.html"],
  ["Data10, 9 nov. (OKdiario)","https://okdiario.com/espana/psoe-paga-tragedia-urda-hunde-hasta-97-escanos-mientras-pp-vox-suman-203-20728358"],
  ["SocioMétrica, 8 nov. (El Español)","https://www.elespanol.com/espana/politica/20261108/pp-vox-suman-escanos-sanchez-recupera-perdio-urda-dimision-puente-sondeo-noche/1003744450645_0.html"],
  ["IMOP Insights, 8 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-imop-insights-261108.html"],
  ["Ateneo del Dato, 8 nov. (elDiario.es)","https://www.eldiario.es/politica/psoe-crece-dimision-oscar-puente-pp-vox-mantienen-mayoria-absoluta_1_13643551.html"],
  ["Sondaxe, 8 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-sondaxe-261108.html"],
  ["ElectoPanel, 8 nov. (Electomanía)","https://electomania.es/electopanel-8-nov-el-bipartidismo-cede-terreno-vox-sube-en-escanos-y-eh-bildu-se-distancia-del-pnv/"],
  ["Celeste-Tel, barómetro del 4 nov. (PDF)","https://www.celeste-tel.es/wp-content/uploads/2026/11/Bar%C3%B3metro-Electoral-Elecciones-29-N-4-Noviembre-2026-1.pdf"],
  ["SW Demoscopia, seguimiento del 9 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-sw-demoscopia-261109.html"],
  ["More in Common, pulso de octubre (Electográfica)","https://www.electografica.com/2026/11/encuesta-more-in-common-261103.html"],
  ["Programa del PP «La reconstrucción nacional» (PDF publicado por Demócrata)","https://www.democrata.es/uploads/s1/35/09/79/8/la-reconstruccion-nacional.pdf"],
  ["El PP presenta su programa (Infobae, 10 nov.)","https://www.infobae.com/espana/2026/11/10/el-pp-presenta-su-programa-electoral-para-concurrir-al-29-n-el-proyecto-no-tiene-unicornios-dice-la-verdad/"],
  ["Dimisión de Óscar Puente (The Objective, 3 nov.)","https://theobjective.com/espana/politica/2026-11-03/oscar-puente-crisis-ferroviaria/"],
  ["Puente seguirá en la papeleta de Valladolid (El Debate/EFE)","https://www.eldebate.com/espana/20261103/puente-figurara-como-numero-papeleta-psoe-valladolid-pese-renuncia_476934.html"],
  ["Carlos Cuerpo asume Transportes (El Plural)","https://www.elplural.com/politica/espana/sanchez-despide-emotivamente-puente-nombra-carlos-cuerpo-nuevo-ministro-transportes_803181102"],
  ["Debates: la Academia de TV acepta organizarlos (elDiario.es, 10 nov.)","https://www.eldiario.es/vertele/noticias/academia-tv-acepta-organizar-debates-electorales-29n-veto-feijoo-rtve_1_13651287.html"],
  ["El PP acepta la Academia de TV: fechas propuestas (Moncloa.com)","https://www.moncloa.com/2026/11/09/debates-electorales-29n-academia-television-3464779"],
  ["Supremo y voto de los hijos de nacionalizados por la ley de nietos (elDiario.es)","https://www.eldiario.es/politica/supremo-rechaza-peticion-vox-impedir-votar-29n-hijos-nacionalizados-ley-nietos_1_13649698.html"],
  ["Decretos de vivienda: votación el 12 de noviembre (idealista)","https://www.idealista.com/news/inmobiliario/vivienda/2026/11/05/922768-la-diputacion-permantente-votara-el-12-de-noviembre-los-decretos-de-vivienda-del"],
  ["Decreto de familias monoparentales (Deia, 10 nov.)","https://www.deia.eus/politica/2026/11/10/consejo-ministros-aprueba-decreto-ley-11740535.html"],
  ["Huelga general del 11 de noviembre (Infobae)","https://www.infobae.com/espana/2026/11/05/huelga-general-del-11-de-noviembre-estos-son-los-horarios-servicios-minimos-y-sectores-afectados/"],
  ["Cartel y lema de Vox (El Diario Alerta)","https://www.eldiarioalerta.com/articulo/politica/abascal-lanza-campana-vox-29-n-tres-prioridades-inmigracion-burocracia-acceso-servicios-publicos/20261108123552585942.html"],
  ["Colau propone expropiar viviendas a fondos (Artículo14)","https://www.articulo14.es/politica/ada-colau-candidata-de-frente-amplio-para-el-29n-si-de-mi-depende-los-fondos-buitre-seran-expulsados-de-este-pais-20261108.html"],
  ["Montero propone jubilarse a los 63 (Demócrata)","https://www.democrata.es/politica/irene-montero-propone-jubilarse-a-los-63-anos-y-elevar-las-pensiones-minimas-y-no-contributivas/"],
  ["Encuestas del 1 y 2 de noviembre (Electográfica: Sigma Dos)","https://www.electografica.com/2026/11/encuesta-sigmados-261101.html"],
  ["SocioMétrica, 1 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-sociometrica-261101.html"],
  ["Target Point, 2 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-target-point-261102.html"],
  ["Hamalgama Métrica, 2 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-hamalgama-metrica-261102.html"],
  ["NC Report, 2 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-nc-report-261102.html"],
  ["Sondaxe, 1 nov. (Electográfica)","https://www.electografica.com/2026/11/encuesta-sondaxe-261101.html"],
  ["ElectoPanel, 1 nov. (Electomanía)","https://electomania.es/electopanel-1-nov-el-psoe-baja-y-vuelve-a-minimos/"],
  ["Proclamación de candidaturas (Público/EFE)","https://www.publico.es/politica/juntas-electorales-proclaman-lunes-candidaturas-elecciones-29n.html"],
  ["Sánchez y Feijóo tras el luto (El Plural)","https://www.elplural.com/politica/espana/sanchez-feijoo-rearman-estrategias-luto-urda_802998102"],
  ["Senado: opciones de tres quintos (El Español)","https://www.elespanol.com/espana/politica/20261102/tragedia-urda-pp-vox-hoy-opciones-lograr-mayoria-quintos-senado/1003744443526_0.html"],
  ["Sondeo interno de Vox (The Objective)","https://theobjective.com/espana/2026-11-01/sondeo-vox-71-escanos/"],
  ["Encuesta de Winston para Artículo14 (Enpapel)","https://enpapel.es/elecciones-29n/encuesta-winston-pp-psoe-distancia-29n/"],
  ["Michavila (GAD3): «cambio abrupto de voto» (The Objective)","https://theobjective.com/espana/politica/2026-10-31/gad3-cambio-intencion-voto-accidente-ferroviario-urda/"],
  ["Gobiernos autonómicos en 2026 (Política Electoral)","https://www.politicaelectoral.com/es/espana/gobiernos-autonomicos"],
  ["Sánchez rechazó la dimisión de Puente (Infobae/EFE)","https://www.infobae.com/america/agencias/2026/10/30/puente-puso-su-cargo-a-disposicion-de-sanchez-pero-este-rechazo-su-dimision-al-considerarla-injusta/"],
  ["Candidaturas presentadas (BOE núm. 267, 28 oct. 2026)","https://www.boe.es/boe/dias/2026/10/28/pdfs/BOE-A-2026-22607.pdf"],
  ["Precampaña suspendida por el accidente de Urda (Demócrata)","https://democrata.es/elecciones-generales-espana/tragedia-urda-campana-29n-cronica-sanchez-feijoo-abascal"],
  ["Acuerdo PP–Vox para el Senado (El Español, 26 oct.)","https://www.elespanol.com/espana/politica/20261026/pp-vox-llegan-acuerdo-listas-senado-abascal-retiran-provincias-feijoo/1003744434759_0.html"],
  ["Listas unitarias de la izquierda valenciana al Senado (elDiario.es)","https://www.eldiario.es/comunitat-valenciana/politica/son-listas-unitarias-izquierda-valenciana-senado_1_13616147.html"],
  ["Encuestas del 25 y 26 de octubre (Electográfica)","https://www.electografica.com/2026/10/encuesta-sigmados-261026.html"],
  ["Calendario electoral (Diario de Avisos)","https://diariodeavisos.elespanol.com/2026/10/elecciones-voto-por-correo/"],
  ["Reparto de escaños del RD 806/2026 (Artículo14)","https://www.articulo14.es/espana-por-la-igualdad/estas-son-las-provincias-que-ganan-escanos-y-las-que-pierden-de-cara-a-las-elecciones-del-29-n-20261006.html"],
  ["Encuestas recientes (PolitPro)","https://politpro.eu/en/spain"],
  ["Encuestas recientes (Bundestagwahlumfrage.de)","https://bundestagwahlumfrage.de/spanien/umfragen/"],
  ["Serie de encuestas 2026 (Wikipedia)","https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Spanish_general_election"],
  ["Escaños publicados por SocioMétrica y DYM (Diario de Avisos)","https://diariodeavisos.elespanol.com/2026/10/sondeos-elecciones-canarias/"],
  ["Resultados de 2023 por provincia (Wikipedia)","https://en.wikipedia.org/wiki/Results_breakdown_of_the_2023_Spanish_general_election_(Congress)"],
  ["Convocatoria y contexto (Semanario Universidad / EFE)","https://semanariouniversidad.com/?p=394276"],
  ["Decretos de vivienda (idealista)","https://www.idealista.com/news/finanzas/economia/2026/09/29/916383-el-gobierno-acuerda-proteger-los-desahucios-hasta-2030-y-prohibir-la-compra-por-fondos"],
  ["Coaliciones registradas ante la JEC (El Debate, 17 oct.)","https://www.eldebate.com/espana/20261017/nueve-coaliciones-registran-ante-junta-electoral-elecciones-29n_470781.html"],
  ["Listas a la izquierda del PSOE por comunidad (Infobae, 17 oct.)","https://www.infobae.com/espana/2026/10/17/asi-quedan-los-acuerdos-de-la-izquierda-para-las-elecciones-generales-del-29-n-estas-son-las-listas-a-la-izquierda-del-psoe-en-cada-comunidad-autonoma/"],
  ["Encuestas de octubre (elecciones29noviembre.com)","https://elecciones29noviembre.com/encuestas/"],
  ["Barómetro del CIS de octubre (Electomanía)","https://electomania.es/barometro-del-cis-oct26-la-izquierda-se-dispara-con-el-psoe-en-el-34/"],
  ["Cruces del CIS de octubre por grupos (Excel del CIS)","https://www.cis.es/en/w/avance-de-resultados-del-estudio-3582-bar%C3%B3metro-de-octubre-2026-"],
  ["Intención directa por grupos de GESOP (Electomanía)","https://electomania.es/radiografia-de-la-intencion-directa-de-voto-segun-gesop/"],
  ["Encuesta Sigma Dos del 19 oct. (Electográfica)","https://www.electografica.com/2026/10/encuesta-sigmados-261019.html"],
  ["Negociación PP–Vox para el Senado (RTVC, 20 oct.)","https://rtvc.es/el-pp-negocia-con-vox-las-listas-del-senado-20-octubre-2026/"],
  ["Pacto PP–Vox para el Senado (Moncloa.com, 22 oct.)","https://www.moncloa.com/2026/10/22/pacto-pp-vox-senado-listas-3453557"],
  ["Sigma Dos: escaños por provincia (19 oct.)","https://www.sigmados.com/noticia?id=rivzEnwHgHaatUC"],
  ["CEO: generales en Cataluña (Converses a Catalunya)","https://conversesacatalunya.cat/enquesta-ceo-octubre-2026-illa-majoria-eleccions-29n/"],
  ["Sigma Dos para el Senado (Electomanía, 20 oct.)","https://electomania.es/encuesta-al-senado-sigma-dos-20oct-pp-y-vox-a-6-escanos-del-control-total/"],
  ["Probabilidad de escaño de los partidos pequeños (El Arjonauta, 22 oct.)","https://elarjonauta.substack.com/p/podemos-saca-escano-en-79-de-cada"],
  ["Debates: posturas de PSOE y PP (elDiario.es, 22 oct.)","https://www.eldiario.es/politica/sanchez-acepta-cara-cara-electoral-feijoo-16-noviembre_1_13607508.html"],
  ["Directo del 22 de octubre (Infobae)","https://www.infobae.com/espana/2026/10/22/elecciones-generales-29-n-en-directo-ultima-hora-de-los-sondeos-propuestas-de-los-partidos-y-actos-de-los-candidatos/"],
  ["Ley de nietos: el Constitucional inadmite el recurso (Diario de Avisos)","https://diariodeavisos.elespanol.com/2026/10/constitucional-voto-ley-nietos-elecciones-29-noviembre/"],
  ["Debates del 29-N (Infobae, 9 oct.)","https://www.infobae.com/espana/2026/10/09/los-tres-debates-de-las-elecciones-generales-del-29n-ya-tienen-fecha-y-el-ultimo-se-celebrara-tres-dias-antes-de-los-comicios/"],
  ["Aliança Catalana no se presenta (Ara, 5 oct.)","https://es.ara.cat/politica/alianca-catalana-no-presenta-elecciones-espanolas_1_5870081.html"],
  ["Democracia21 (El Español, 10 oct.)","https://www.elespanol.com/espana/20261010/democracia-presenta-elecciones-madrid-barcelona-liderados-miriam-gonzalez/1003744416434_0.html"],
  ["Senado de Progreso: reparto de puestos (Nuevatribuna, 17 oct.)","https://www.nuevatribuna.es/articulo/actualidad/senadoras-senadores-democracia-celebra-que-hayan-conseguido-listas-unitarias-izquierda-senado/20261017090815255307.html"],
  ["Cómo concurre la izquierda en cada circunscripción (Público)","https://www.publico.es/politica/partidos/concurre-izquierda-elecciones-cada-circunscripcion.html"],
  ["Formentera, nueva circunscripción del Senado (Iberley)","https://www.iberley.es/noticias/entra-vigor-reforma-art-69-3-ce-36485"],
  ["Senadores designados por las comunidades (senado.es)","https://www.senado.es/web/composicionorganizacion/senadores/composicionsenado/consultaprocedenciageografica/designados/index.html"],
  ["Designados por partido (Europa Press/Infobae, 10 oct.)","https://www.infobae.com/espana/agencias/2026/10/10/el-senado-ya-tiene-casi-60-escanos-asignados-al-margen-de-las-elecciones-23-para-el-pp-y-19-para-el-psoe/"],
  ["Resultados del Senado 2023 (Última Hora)","https://www.ultimahora.es/elecciones/23j/senado/total-estatal.html"],
  ["PP y Vox ante el Senado (El Español, 18 oct.)","https://www.elespanol.com/espana/politica/20261018/vox-dispuesto-demostrar-altura-miras-frente-popular-senado-lunes-decidira-pacta-pp/1003744424775_0.html"],
  ["Coalición UPN-PP (Artículo14, 13 oct.)","https://www.articulo14.es/espana-por-la-igualdad/principio-de-acuerdo-entre-pp-y-upn-para-ir-en-coalicion-a-las-elecciones-del-29n-20261013.html"],
  ["Entrevista de Feijóo en la SER (Diario de Avisos, 23 oct.)","https://diariodeavisos.elespanol.com/2026/10/feijoo-reforma-eutanasia-subida-salario-minimo/"],
  ["Novedades del 23 de octubre (Infobae)","https://www.infobae.com/espana/2026/10/23/elecciones-generales-en-espana-29-n-en-directo-ultima-hora-de-los-sondeos-los-debates-y-las-entrevistas-a-pedro-sanchez-y-feijoo/"],
  ["Encuesta IMOP Insights, 23 oct. (Electografica)","https://www.electografica.com/2026/10/encuesta-imop-insights-261023.html"]
];

if (typeof module !== "undefined") module.exports = {POLLS, TREND, PARTIES, MINOR_DEFAULTS, STATEMENTS};
