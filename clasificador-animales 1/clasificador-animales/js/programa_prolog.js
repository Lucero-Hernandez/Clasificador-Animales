/* Copia generada de prolog/animales.pl (no editar aquí: editar el .pl y ejecutar node actualizar_copia.js) */
window.PROGRAMA_PROLOG = String.raw`:- encoding(utf8).   % Debe ir en la primera línea: acentos y emojis en SWI-Prolog

/* ==========================================================
   animales.pl — Sistema experto de clasificación de animales
   Paradigma: PROGRAMACIÓN LÓGICA (Prolog)

   Funciona en el navegador (Tau Prolog) y en SWI-Prolog:
       ?- consult('animales.pl').
       ?- ficha(vaca, F).
       ?- dieta(X, piscivoro).
       ?- come(Quien, insectos).

   Los hechos NO dicen si un animal es herbívoro u ovíparo:
   eso lo DEDUCEN las reglas de la parte final del archivo.
   ========================================================== */

:- use_module(library(lists)).

% Los hechos de cada animal van juntos, aunque sean de predicados distintos
:- discontiguous((animal/7, emoji/2, come/2, alias/2, rasgo/2, nota/2, respira_propio/2)).

% ------------------------------------------------------------
% CLASES BIOLÓGICAS
% ------------------------------------------------------------
% clase(Clase, Nombre).
clase(mamifero, 'Mamífero').
clase(ave, 'Ave').
clase(reptil, 'Reptil').
clase(anfibio, 'Anfibio').
clase(pez, 'Pez').
clase(insecto, 'Insecto').
clase(aracnido, 'Arácnido').
clase(molusco, 'Molusco').
clase(anelido, 'Anélido').

% vertebrado(Clase).   pone_huevos(Clase).
vertebrado(mamifero). vertebrado(ave). vertebrado(reptil). vertebrado(anfibio). vertebrado(pez).
pone_huevos(ave). pone_huevos(reptil). pone_huevos(anfibio). pone_huevos(pez). pone_huevos(insecto). pone_huevos(aracnido). pone_huevos(molusco). pone_huevos(anelido).

% respiracion_clase(Clase, Tipo).   temperatura_clase(Clase, Tipo).
respiracion_clase(mamifero, 'Pulmonar').
respiracion_clase(ave, 'Pulmonar con sacos aéreos').
respiracion_clase(reptil, 'Pulmonar').
respiracion_clase(anfibio, 'Branquial (larva), pulmonar y cutánea (adulto)').
respiracion_clase(pez, 'Branquial').
respiracion_clase(insecto, 'Traqueal').
respiracion_clase(aracnido, 'Pulmones en libro').
respiracion_clase(molusco, 'Branquial').
respiracion_clase(anelido, 'Cutánea (a través de la piel)').
temperatura_clase(mamifero, 'Sangre caliente (endotermo)').
temperatura_clase(ave, 'Sangre caliente (endotermo)').
temperatura_clase(reptil, 'Sangre fría (ectotermo)').
temperatura_clase(anfibio, 'Sangre fría (ectotermo)').
temperatura_clase(pez, 'Sangre fría (ectotermo)').
temperatura_clase(insecto, 'Sangre fría (ectotermo)').
temperatura_clase(aracnido, 'Sangre fría (ectotermo)').
temperatura_clase(molusco, 'Sangre fría (ectotermo)').
temperatura_clase(anelido, 'Sangre fría (ectotermo)').

% ------------------------------------------------------------
% ALIMENTOS: tipo(Alimento, Tipo).
% ------------------------------------------------------------
tipo(pasto, vegetal). tipo(heno, vegetal). tipo(granos, vegetal). tipo(verduras, vegetal).
tipo(frutas, vegetal). tipo('raíces', vegetal). tipo('bambú', vegetal). tipo(hojas, vegetal).
tipo(corteza, vegetal). tipo(hierbas, vegetal). tipo(semillas, vegetal). tipo('néctar', vegetal).
tipo(nueces, vegetal). tipo(algas, vegetal). tipo(flores, vegetal). tipo(polen, vegetal).
tipo(brotes, vegetal). tipo('plantas acuáticas', vegetal). tipo('pastos marinos', vegetal).
tipo(carne, carne). tipo(roedores, carne). tipo(aves, carne). tipo(conejos, carne).
tipo(lagartijas, carne). tipo('carroña', carne). tipo(focas, carne). tipo('mamíferos', carne).
tipo(peces, pez).
tipo(insectos, insecto). tipo(hormigas, insecto). tipo(termitas, insecto). tipo(larvas, insecto).
tipo(gusanos, invertebrado). tipo('arañas', invertebrado). tipo(caracoles, invertebrado).
tipo(krill, marino). tipo(calamares, marino). tipo('crustáceos', marino). tipo(moluscos, marino).
tipo(zooplancton, marino).
tipo('materia orgánica', organico).

% ------------------------------------------------------------
% ANIMALES
% ------------------------------------------------------------
% animal(Id, Nombre, NombreCientifico, Clase, Orden, Familia, Habitat).
% emoji(Id, Emoji).  come(Id, Alimento).  alias(OtroNombre, Id).
% rasgo(Id, Excepcion).  nota(Id, Texto).  respira_propio(Id, Tipo).

% ===== MAMÍFEROS =====

animal(vaca, 'vaca', 'Bos taurus', mamifero, 'Artiodactyla', 'Bovidae', 'Granjas y praderas').
emoji(vaca, '🐄').
come(vaca, pasto). come(vaca, heno). come(vaca, granos).
alias(toro, vaca). alias(buey, vaca). alias(becerro, vaca).

animal(caballo, 'caballo', 'Equus ferus caballus', mamifero, 'Perissodactyla', 'Equidae', 'Praderas y granjas').
emoji(caballo, '🐎').
come(caballo, pasto). come(caballo, heno). come(caballo, granos).
alias(yegua, caballo). alias(potro, caballo).

animal(perro, 'perro', 'Canis lupus familiaris', mamifero, 'Carnivora', 'Canidae', 'Doméstico').
emoji(perro, '🐕').
come(perro, carne). come(perro, granos). come(perro, verduras).
alias(perrito, perro). alias(can, perro).

animal(gato, 'gato', 'Felis catus', mamifero, 'Carnivora', 'Felidae', 'Doméstico').
emoji(gato, '🐈').
come(gato, carne). come(gato, peces). come(gato, roedores).
alias(gatito, gato). alias(minino, gato).

animal(leon, 'león', 'Panthera leo', mamifero, 'Carnivora', 'Felidae', 'Sabanas de África').
emoji(leon, '🦁').
come(leon, carne). come(leon, 'mamíferos').

animal(tigre, 'tigre', 'Panthera tigris', mamifero, 'Carnivora', 'Felidae', 'Selvas y bosques de Asia').
emoji(tigre, '🐅').
come(tigre, carne). come(tigre, 'mamíferos').

animal(lobo, 'lobo', 'Canis lupus', mamifero, 'Carnivora', 'Canidae', 'Bosques y tundras').
emoji(lobo, '🐺').
come(lobo, carne). come(lobo, 'mamíferos'). come(lobo, roedores).

animal(oso_pardo, 'oso pardo', 'Ursus arctos', mamifero, 'Carnivora', 'Ursidae', 'Bosques y montañas').
emoji(oso_pardo, '🐻').
come(oso_pardo, frutas). come(oso_pardo, 'raíces'). come(oso_pardo, peces). come(oso_pardo, carne). come(oso_pardo, insectos).
alias(oso, oso_pardo).

animal(panda_gigante, 'panda gigante', 'Ailuropoda melanoleuca', mamifero, 'Carnivora', 'Ursidae', 'Bosques de bambú de China').
emoji(panda_gigante, '🐼').
come(panda_gigante, 'bambú').
alias(panda, panda_gigante). alias(oso_panda, panda_gigante).

animal(elefante, 'elefante', 'Loxodonta africana', mamifero, 'Proboscidea', 'Elephantidae', 'Sabanas y selvas de África').
emoji(elefante, '🐘').
come(elefante, pasto). come(elefante, hojas). come(elefante, corteza). come(elefante, frutas).

animal(jirafa, 'jirafa', 'Giraffa camelopardalis', mamifero, 'Artiodactyla', 'Giraffidae', 'Sabanas de África').
emoji(jirafa, '🦒').
come(jirafa, hojas). come(jirafa, brotes).

animal(conejo, 'conejo', 'Oryctolagus cuniculus', mamifero, 'Lagomorpha', 'Leporidae', 'Praderas y madrigueras').
emoji(conejo, '🐇').
come(conejo, pasto). come(conejo, hierbas). come(conejo, verduras).

animal(cerdo, 'cerdo', 'Sus scrofa domesticus', mamifero, 'Artiodactyla', 'Suidae', 'Granjas').
emoji(cerdo, '🐖').
come(cerdo, granos). come(cerdo, verduras). come(cerdo, 'raíces'). come(cerdo, insectos). come(cerdo, gusanos).
alias(puerco, cerdo). alias(cochino, cerdo). alias(marrano, cerdo).

animal(oveja, 'oveja', 'Ovis aries', mamifero, 'Artiodactyla', 'Bovidae', 'Granjas y pastizales').
emoji(oveja, '🐑').
come(oveja, pasto). come(oveja, heno).
alias(borrego, oveja). alias(carnero, oveja).

animal(cabra, 'cabra', 'Capra hircus', mamifero, 'Artiodactyla', 'Bovidae', 'Montañas y granjas').
emoji(cabra, '🐐').
come(cabra, pasto). come(cabra, hojas). come(cabra, hierbas).
alias(chivo, cabra).

animal(cebra, 'cebra', 'Equus quagga', mamifero, 'Perissodactyla', 'Equidae', 'Sabanas de África').
emoji(cebra, '🦓').
come(cebra, pasto).

animal(hipopotamo, 'hipopótamo', 'Hippopotamus amphibius', mamifero, 'Artiodactyla', 'Hippopotamidae', 'Ríos y lagos de África').
emoji(hipopotamo, '🦛').
come(hipopotamo, pasto).

animal(canguro, 'canguro', 'Osphranter rufus', mamifero, 'Diprotodontia', 'Macropodidae', 'Llanuras de Australia').
emoji(canguro, '🦘').
come(canguro, pasto). come(canguro, hojas).
nota(canguro, 'Es marsupial: la cría termina de desarrollarse en la bolsa de la madre.').

animal(chimpance, 'chimpancé', 'Pan troglodytes', mamifero, 'Primates', 'Hominidae', 'Selvas de África').
emoji(chimpance, '🐒').
come(chimpance, frutas). come(chimpance, hojas). come(chimpance, insectos). come(chimpance, carne).
alias(mono, chimpance).

animal(raton, 'ratón', 'Mus musculus', mamifero, 'Rodentia', 'Muridae', 'Campos y casas').
emoji(raton, '🐁').
come(raton, semillas). come(raton, granos). come(raton, insectos).

animal(zorro, 'zorro', 'Vulpes vulpes', mamifero, 'Carnivora', 'Canidae', 'Bosques y campos').
emoji(zorro, '🦊').
come(zorro, roedores). come(zorro, aves). come(zorro, insectos). come(zorro, frutas).

animal(ballena_azul, 'ballena azul', 'Balaenoptera musculus', mamifero, 'Artiodactyla (Cetacea)', 'Balaenopteridae', 'Océanos').
emoji(ballena_azul, '🐋').
come(ballena_azul, krill).
alias(ballena, ballena_azul).

animal(delfin, 'delfín', 'Delphinus delphis', mamifero, 'Artiodactyla (Cetacea)', 'Delphinidae', 'Océanos templados y tropicales').
emoji(delfin, '🐬').
come(delfin, peces). come(delfin, calamares).

animal(foca, 'foca', 'Phoca vitulina', mamifero, 'Carnivora', 'Phocidae', 'Costas frías').
emoji(foca, '🦭').
come(foca, peces). come(foca, calamares). come(foca, 'crustáceos').

animal(murcielago, 'murciélago', 'Pipistrellus pipistrellus', mamifero, 'Chiroptera', 'Vespertilionidae', 'Cuevas y bosques').
emoji(murcielago, '🦇').
come(murcielago, insectos).

animal(oso_hormiguero, 'oso hormiguero', 'Myrmecophaga tridactyla', mamifero, 'Pilosa', 'Myrmecophagidae', 'Sabanas y selvas de América').
emoji(oso_hormiguero, '🐾').
come(oso_hormiguero, hormigas). come(oso_hormiguero, termitas).

animal(ornitorrinco, 'ornitorrinco', 'Ornithorhynchus anatinus', mamifero, 'Monotremata', 'Ornithorhynchidae', 'Ríos de Australia').
emoji(ornitorrinco, '🐾').
come(ornitorrinco, gusanos). come(ornitorrinco, larvas). come(ornitorrinco, 'crustáceos').
rasgo(ornitorrinco, monotrema).
nota(ornitorrinco, 'Es uno de los pocos mamíferos que ponen huevos.').

animal(armadillo, 'armadillo', 'Dasypus novemcinctus', mamifero, 'Cingulata', 'Dasypodidae', 'Bosques y pastizales de América').
emoji(armadillo, '🐾').
come(armadillo, insectos). come(armadillo, larvas). come(armadillo, gusanos).

% ===== AVES =====

animal(gallina, 'gallina', 'Gallus gallus domesticus', ave, 'Galliformes', 'Phasianidae', 'Granjas').
emoji(gallina, '🐔').
come(gallina, granos). come(gallina, semillas). come(gallina, insectos). come(gallina, gusanos).
alias(pollo, gallina). alias(gallo, gallina).

animal(aguila_real, 'águila real', 'Aquila chrysaetos', ave, 'Accipitriformes', 'Accipitridae', 'Montañas y llanuras').
emoji(aguila_real, '🦅').
come(aguila_real, roedores). come(aguila_real, conejos). come(aguila_real, aves).
alias(aguila, aguila_real).

animal(buho, 'búho', 'Bubo bubo', ave, 'Strigiformes', 'Strigidae', 'Bosques y montañas').
emoji(buho, '🦉').
come(buho, roedores). come(buho, aves). come(buho, insectos).
alias(tecolote, buho).

animal(pinguino_emperador, 'pingüino emperador', 'Aptenodytes forsteri', ave, 'Sphenisciformes', 'Spheniscidae', 'Antártida').
emoji(pinguino_emperador, '🐧').
come(pinguino_emperador, peces). come(pinguino_emperador, krill). come(pinguino_emperador, calamares).
alias(pinguino, pinguino_emperador).

animal(colibri, 'colibrí', 'Archilochus colubris', ave, 'Apodiformes', 'Trochilidae', 'Jardines y bosques de América').
emoji(colibri, '🐦').
come(colibri, 'néctar'). come(colibri, insectos).
alias(chupamirto, colibri). alias(picaflor, colibri).

animal(guacamaya_roja, 'guacamaya roja', 'Ara macao', ave, 'Psittaciformes', 'Psittacidae', 'Selvas de México a Sudamérica').
emoji(guacamaya_roja, '🦜').
come(guacamaya_roja, semillas). come(guacamaya_roja, frutas). come(guacamaya_roja, nueces).
alias(guacamaya, guacamaya_roja). alias(papagayo, guacamaya_roja).

animal(pato, 'pato', 'Anas platyrhynchos', ave, 'Anseriformes', 'Anatidae', 'Lagos y ríos').
emoji(pato, '🦆').
come(pato, semillas). come(pato, 'plantas acuáticas'). come(pato, insectos). come(pato, caracoles).

animal(avestruz, 'avestruz', 'Struthio camelus', ave, 'Struthioniformes', 'Struthionidae', 'Sabanas de África').
emoji(avestruz, '🐦').
come(avestruz, hierbas). come(avestruz, semillas). come(avestruz, insectos).

animal(paloma, 'paloma', 'Columba livia', ave, 'Columbiformes', 'Columbidae', 'Ciudades y campos').
emoji(paloma, '🕊️').
come(paloma, semillas). come(paloma, granos).

animal(pelicano, 'pelícano', 'Pelecanus occidentalis', ave, 'Pelecaniformes', 'Pelecanidae', 'Costas').
emoji(pelicano, '🐦').
come(pelicano, peces).

animal(zopilote, 'zopilote', 'Coragyps atratus', ave, 'Cathartiformes', 'Cathartidae', 'Campos y ciudades de América').
emoji(zopilote, '🐦‍⬛').
come(zopilote, 'carroña').
alias(buitre, zopilote). alias(zopilote_negro, zopilote).
nota(zopilote, 'Es carroñero: se alimenta de animales muertos.').

% ===== REPTILES =====

animal(cocodrilo, 'cocodrilo', 'Crocodylus acutus', reptil, 'Crocodilia', 'Crocodylidae', 'Ríos, lagunas y manglares').
emoji(cocodrilo, '🐊').
come(cocodrilo, peces). come(cocodrilo, aves). come(cocodrilo, 'mamíferos').
alias(caiman, cocodrilo). alias(lagarto, cocodrilo).

animal(tortuga_verde, 'tortuga verde', 'Chelonia mydas', reptil, 'Testudines', 'Cheloniidae', 'Mares tropicales').
emoji(tortuga_verde, '🐢').
come(tortuga_verde, algas). come(tortuga_verde, 'pastos marinos').
alias(tortuga, tortuga_verde). alias(tortuga_marina, tortuga_verde).

animal(iguana, 'iguana', 'Iguana iguana', reptil, 'Squamata', 'Iguanidae', 'Selvas tropicales de América').
emoji(iguana, '🦎').
come(iguana, hojas). come(iguana, flores). come(iguana, frutas).
alias(iguana_verde, iguana).

animal(serpiente_de_cascabel, 'serpiente de cascabel', 'Crotalus durissus', reptil, 'Squamata', 'Viperidae', 'Zonas áridas y bosques de América').
emoji(serpiente_de_cascabel, '🐍').
come(serpiente_de_cascabel, roedores). come(serpiente_de_cascabel, aves). come(serpiente_de_cascabel, lagartijas).
alias(cascabel, serpiente_de_cascabel). alias(vibora, serpiente_de_cascabel). alias(vibora_de_cascabel, serpiente_de_cascabel). alias(serpiente, serpiente_de_cascabel).
rasgo(serpiente_de_cascabel, ovoviviparo).

animal(boa, 'boa', 'Boa constrictor', reptil, 'Squamata', 'Boidae', 'Selvas de América').
emoji(boa, '🐍').
come(boa, roedores). come(boa, aves). come(boa, lagartijas).
alias(boa_constrictor, boa). alias(mazacuata, boa).
rasgo(boa, ovoviviparo).

animal(camaleon, 'camaleón', 'Chamaeleo calyptratus', reptil, 'Squamata', 'Chamaeleonidae', 'Bosques de Arabia').
emoji(camaleon, '🦎').
come(camaleon, insectos).

% ===== ANFIBIOS =====

animal(rana_toro, 'rana toro', 'Lithobates catesbeianus', anfibio, 'Anura', 'Ranidae', 'Lagos y estanques').
emoji(rana_toro, '🐸').
come(rana_toro, insectos). come(rana_toro, gusanos). come(rana_toro, 'arañas').
alias(rana, rana_toro).

animal(sapo, 'sapo', 'Rhinella marina', anfibio, 'Anura', 'Bufonidae', 'Zonas húmedas de América').
emoji(sapo, '🐸').
come(sapo, insectos). come(sapo, gusanos). come(sapo, caracoles).

animal(ajolote, 'ajolote', 'Ambystoma mexicanum', anfibio, 'Caudata', 'Ambystomatidae', 'Canales de Xochimilco (México)').
emoji(ajolote, '🦎').
come(ajolote, gusanos). come(ajolote, larvas). come(ajolote, 'crustáceos'). come(ajolote, peces).
alias(axolote, ajolote). alias(axolotl, ajolote).
nota(ajolote, 'Especie endémica de México en peligro de extinción.').

animal(salamandra, 'salamandra', 'Salamandra salamandra', anfibio, 'Caudata', 'Salamandridae', 'Bosques húmedos de Europa').
emoji(salamandra, '🦎').
come(salamandra, insectos). come(salamandra, gusanos). come(salamandra, caracoles).
rasgo(salamandra, ovoviviparo).

% ===== PECES =====

animal(tiburon_blanco, 'tiburón blanco', 'Carcharodon carcharias', pez, 'Lamniformes', 'Lamnidae', 'Océanos templados').
emoji(tiburon_blanco, '🦈').
come(tiburon_blanco, peces). come(tiburon_blanco, focas).
alias(tiburon, tiburon_blanco).
rasgo(tiburon_blanco, ovoviviparo).

animal(salmon, 'salmón', 'Salmo salar', pez, 'Salmoniformes', 'Salmonidae', 'Ríos y océano Atlántico').
emoji(salmon, '🐟').
come(salmon, insectos). come(salmon, 'crustáceos'). come(salmon, peces).

animal(pez_payaso, 'pez payaso', 'Amphiprion ocellaris', pez, 'Perciformes', 'Pomacentridae', 'Arrecifes de coral').
emoji(pez_payaso, '🐠').
come(pez_payaso, algas). come(pez_payaso, zooplancton).

animal(tilapia, 'tilapia', 'Oreochromis niloticus', pez, 'Cichliformes', 'Cichlidae', 'Ríos y lagos de agua dulce').
emoji(tilapia, '🐟').
come(tilapia, algas). come(tilapia, 'plantas acuáticas'). come(tilapia, insectos).
alias(mojarra, tilapia).

animal(guppy, 'guppy', 'Poecilia reticulata', pez, 'Cyprinodontiformes', 'Poeciliidae', 'Ríos y acuarios').
emoji(guppy, '🐠').
come(guppy, algas). come(guppy, larvas). come(guppy, zooplancton).
alias(lebistes, guppy). alias(gupi, guppy).
rasgo(guppy, ovoviviparo).

animal(caballito_de_mar, 'caballito de mar', 'Hippocampus kuda', pez, 'Syngnathiformes', 'Syngnathidae', 'Arrecifes y praderas marinas').
emoji(caballito_de_mar, '🐠').
come(caballito_de_mar, 'crustáceos'). come(caballito_de_mar, zooplancton).
alias(hipocampo, caballito_de_mar).
nota(caballito_de_mar, 'La hembra deposita los huevos en la bolsa del macho, que los incuba.').

% ===== INSECTOS =====

animal(abeja, 'abeja', 'Apis mellifera', insecto, 'Hymenoptera', 'Apidae', 'Colmenas en campos y jardines').
emoji(abeja, '🐝').
come(abeja, 'néctar'). come(abeja, polen).

animal(mariposa_monarca, 'mariposa monarca', 'Danaus plexippus', insecto, 'Lepidoptera', 'Nymphalidae', 'Bosques de Michoacán y Norteamérica').
emoji(mariposa_monarca, '🦋').
come(mariposa_monarca, 'néctar'). come(mariposa_monarca, hojas).
alias(mariposa, mariposa_monarca). alias(monarca, mariposa_monarca).

animal(mantis_religiosa, 'mantis religiosa', 'Mantis religiosa', insecto, 'Mantodea', 'Mantidae', 'Jardines y pastizales').
emoji(mantis_religiosa, '🦗').
come(mantis_religiosa, insectos).
alias(mantis, mantis_religiosa). alias(campamocha, mantis_religiosa).

% ===== ARÁCNIDOS =====

animal(tarantula, 'tarántula', 'Brachypelma hamorii', aracnido, 'Araneae', 'Theraphosidae', 'Zonas secas del Pacífico mexicano').
emoji(tarantula, '🕷️').
come(tarantula, insectos). come(tarantula, 'arañas').
alias(arana, tarantula).

animal(alacran, 'alacrán', 'Centruroides limpidus', aracnido, 'Scorpiones', 'Buthidae', 'Zonas cálidas de México').
emoji(alacran, '🦂').
come(alacran, insectos). come(alacran, 'arañas').
alias(escorpion, alacran).
rasgo(alacran, viviparo).
nota(alacran, 'A diferencia de casi todos los arácnidos, las crías nacen vivas y viajan sobre la espalda de la madre.').

% ===== MOLUSCOS =====

animal(pulpo, 'pulpo', 'Octopus vulgaris', molusco, 'Octopoda', 'Octopodidae', 'Fondos rocosos marinos').
emoji(pulpo, '🐙').
come(pulpo, 'crustáceos'). come(pulpo, moluscos). come(pulpo, peces).

animal(caracol_de_jardin, 'caracol de jardín', 'Cornu aspersum', molusco, 'Stylommatophora', 'Helicidae', 'Jardines húmedos').
emoji(caracol_de_jardin, '🐌').
come(caracol_de_jardin, hojas). come(caracol_de_jardin, verduras). come(caracol_de_jardin, frutas).
alias(caracol, caracol_de_jardin).
respira_propio(caracol_de_jardin, 'Pulmonar (cavidad paleal)').

% ===== ANÉLIDOS =====

animal(lombriz_de_tierra, 'lombriz de tierra', 'Lumbricus terrestris', anelido, 'Crassiclitellata', 'Lumbricidae', 'Suelos húmedos').
emoji(lombriz_de_tierra, '🪱').
come(lombriz_de_tierra, 'materia orgánica').
alias(lombriz, lombriz_de_tierra). alias(gusano, lombriz_de_tierra).

% ============================================================
% REGLAS
% ============================================================

% es(X, Clase): X pertenece a la clase biológica Clase
es(X, Clase) :- animal(X, _, _, Clase, _, _, _).

es_vertebrado(X) :- es(X, Clase), vertebrado(Clase).

% tipos_alimento(X, Tipos): tipos distintos de lo que come X (setof ordena y quita repetidos)
tipos_alimento(X, Tipos) :- setof(T, A^(come(X, A), tipo(A, T)), Tipos).

% todos_en(Lista, Permitidos): cada elemento de Lista está en Permitidos
todos_en(Lista, Permitidos) :- forall(member(E, Lista), member(E, Permitidos)).

% ---------- DIETA ----------
% Las cláusulas van de lo más específico a lo más general;
% once/1 se queda con la PRIMERA que se cumple (como un corte local).
dieta(X, Dieta) :-
    tipos_alimento(X, Tipos),
    once(regla_dieta(Tipos, D)),
    Dieta = D.

regla_dieta(T, herbivoro)   :- todos_en(T, [vegetal]).
regla_dieta(T, detritivoro) :- todos_en(T, [organico]).
regla_dieta(T, insectivoro) :- todos_en(T, [insecto, invertebrado]).
regla_dieta(T, piscivoro)   :- todos_en(T, [pez]).
regla_dieta(T, carnivoro)   :- \+ member(vegetal, T), \+ member(organico, T).
regla_dieta(T, omnivoro)    :- member(vegetal, T), member(Otro, T), Otro \== vegetal.

% Subtipos: un insectívoro o un piscívoro también es carnívoro
subtipo_de(insectivoro, carnivoro).
subtipo_de(piscivoro, carnivoro).

motivo_dieta(herbivoro,   'todo lo que come es de origen vegetal').
motivo_dieta(detritivoro, 'se alimenta de materia orgánica en descomposición').
motivo_dieta(insectivoro, 'come solo insectos y otros invertebrados pequeños').
motivo_dieta(piscivoro,   'se alimenta exclusivamente de peces').
motivo_dieta(carnivoro,   'solo consume alimentos de origen animal').
motivo_dieta(omnivoro,    'combina alimentos vegetales y animales').

% ---------- REPRODUCCIÓN ----------
% Primero las excepciones (rasgos), después la regla general de la clase
reproduccion(X, Tipo) :-
    es(X, _),
    once(regla_reproduccion(X, T, _)),
    Tipo = T.

motivo_reproduccion(X, Motivo) :- once(regla_reproduccion(X, _, Motivo)).

regla_reproduccion(X, ovoviviparo, 'los huevos se desarrollan y eclosionan dentro de la madre') :- rasgo(X, ovoviviparo).
regla_reproduccion(X, viviparo, 'es una excepción de su clase: las crías nacen vivas') :- rasgo(X, viviparo).
regla_reproduccion(X, oviparo, 'es un monotrema, mamífero que pone huevos') :- rasgo(X, monotrema).
regla_reproduccion(X, viviparo, 'es mamífero: el embrión se desarrolla dentro de la madre') :- es(X, mamifero).
regla_reproduccion(X, oviparo, 'su clase se reproduce poniendo huevos') :- es(X, Clase), pone_huevos(Clase).

% ---------- RESPIRACIÓN Y TEMPERATURA (herencia de la clase) ----------
respiracion(X, Tipo) :-
    es(X, Clase),
    once(( respira_propio(X, T) ; respiracion_clase(Clase, T) )),
    Tipo = T.

temperatura(X, Tipo) :- es(X, Clase), temperatura_clase(Clase, Tipo).

% ---------- NOMBRES PARA MOSTRAR ----------
texto(herbivoro, 'herbívoro').     texto(carnivoro, 'carnívoro').
texto(omnivoro, 'omnívoro').       texto(insectivoro, 'insectívoro').
texto(piscivoro, 'piscívoro').     texto(detritivoro, 'detritívoro').
texto(viviparo, 'vivíparo').       texto(oviparo, 'ovíparo').
texto(ovoviviparo, 'ovovivíparo').

% ---------- BÚSQUEDA POR NOMBRE ----------
% clave(Palabra, Id): el Id del animal o cualquiera de sus alias
clave(Id, Id) :- animal(Id, _, _, _, _, _, _).
clave(Alias, Id) :- alias(Alias, Id).

% identificar(Palabra, Id): también acepta plurales (leones -> leon, vacas -> vaca)
identificar(Palabra, Id) :- once(identificar_(Palabra, Id)).

identificar_(P, Id) :- clave(P, Id).
identificar_(P, Id) :- atom_concat(Base, es, P), clave(Base, Id).
identificar_(P, Id) :- atom_concat(Base, s, P), clave(Base, Id).

% ---------- CONSULTAS PARA LA PÁGINA ----------
quien_come(Alimento, Animales) :- setof(X, come(X, Alimento), Animales).

alimentos(Lista) :- setof(A, T^tipo(A, T), Lista).

claves(Lista) :- findall(C-Id, clave(C, Id), Lista).

% ficha(X, Pares): toda la clasificación de X como lista Clave-Valor
ficha(X, [id-X, nombre-N, emoji-E, cientifico-Ci, clase-C, clase_nombre-CN,
          orden-O, familia-F, habitat-H, come-Alimentos, tipos-Tipos,
          dieta-D, dieta_texto-DT, subtipo_de-Sub, motivo_dieta-MD,
          reproduccion-R, reproduccion_texto-RT, motivo_reproduccion-MR,
          respiracion-Resp, temperatura-Temp, vertebrado-V, nota-Nota]) :-
    animal(X, N, Ci, C, O, F, H),
    emoji(X, E),
    clase(C, CN),
    findall(A, come(X, A), Alimentos),
    tipos_alimento(X, Tipos),
    dieta(X, D), texto(D, DT), motivo_dieta(D, MD),
    ( subtipo_de(D, S) -> texto(S, Sub) ; Sub = '' ),
    reproduccion(X, R), texto(R, RT), motivo_reproduccion(X, MR),
    respiracion(X, Resp),
    temperatura(X, Temp),
    ( es_vertebrado(X) -> V = si ; V = no ),
    ( nota(X, Nota) -> true ; Nota = '' ).

todas_las_fichas(Fichas) :- findall(F, (animal(X, _, _, _, _, _, _), ficha(X, F)), Fichas).
`;
