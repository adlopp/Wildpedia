const PHOTO_BASE = 'https://upload.wikimedia.org/wikipedia/commons/';

const animals = {
    leon: {
        category: 'mamiferos',
        scientific: 'Panthera leo',
        photo: { path: 'a/a6/020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg', width: 5168, height: 3448, author: 'Giles Laurent', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'León',
            desc: 'Lo llaman «rey de la selva», pero vive en la sabana africana.',
            habitat: 'Sabana africana',
            diet: 'Carnívoro',
            lifespan: '10–14 años',
            wiki: 'Panthera leo',
            alt: 'León macho de melena oscura tumbado sobre una roca'
        },
        en: {
            name: 'Lion',
            desc: 'They call it the “king of the jungle”, but it lives on the African savanna.',
            habitat: 'African savanna',
            diet: 'Carnivore',
            lifespan: '10–14 years',
            wiki: 'Lion',
            alt: 'Dark-maned male lion lying on a rock'
        }
    },
    elefante: {
        category: 'mamiferos',
        scientific: 'Elephantidae',
        photo: { path: '9/94/178_Male_African_bush_elephant_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg', width: 8213, height: 5475, author: 'Giles Laurent', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Elefante',
            desc: 'El animal terrestre más grande, conocido por su inteligencia y memoria.',
            habitat: 'Sabanas y bosques',
            diet: 'Herbívoro',
            lifespan: '60–70 años',
            wiki: 'Elephantidae',
            alt: 'Elefante africano caminando de perfil por hierba seca'
        },
        en: {
            name: 'Elephant',
            desc: 'The largest land animal, known for its intelligence and memory.',
            habitat: 'Savannas and forests',
            diet: 'Herbivore',
            lifespan: '60–70 years',
            wiki: 'Elephant',
            alt: 'African elephant walking side-on through dry grass'
        }
    },
    oso: {
        category: 'mamiferos',
        scientific: 'Ursus arctos',
        photo: { path: '7/71/2010-kodiak-bear-1.jpg', width: 2400, height: 1600, author: 'Yathin S Krishnappa', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' },
        es: {
            name: 'Oso pardo',
            desc: 'Gran mamífero omnívoro que habita en bosques y montañas del hemisferio norte.',
            habitat: 'Bosques y montañas',
            diet: 'Omnívoro',
            lifespan: '20–30 años',
            wiki: 'Ursus arctos',
            alt: 'Oso pardo de pelaje rojizo de pie entre la hierba'
        },
        en: {
            name: 'Brown bear',
            desc: 'Large omnivorous mammal that inhabits forests and mountains of the northern hemisphere.',
            habitat: 'Forests and mountains',
            diet: 'Omnivore',
            lifespan: '20–30 years',
            wiki: 'Brown bear',
            alt: 'Reddish brown bear standing in tall grass'
        }
    },
    perro: {
        category: 'mamiferos',
        scientific: 'Canis familiaris',
        photo: { path: '8/8b/Husky_L.jpg', width: 800, height: 579, author: 'xJaM', license: 'CC BY-SA 3.0', licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/' },
        es: {
            name: 'Perro',
            desc: 'El mejor amigo del hombre, domesticado hace más de 15 000 años.',
            habitat: 'Doméstico',
            diet: 'Omnívoro',
            lifespan: '10–15 años',
            wiki: 'Canis familiaris',
            alt: 'Husky siberiano con arnés rojo, visto de perfil'
        },
        en: {
            name: 'Dog',
            desc: 'Man\'s best friend, domesticated more than 15,000 years ago.',
            habitat: 'Domestic',
            diet: 'Omnivore',
            lifespan: '10–15 years',
            wiki: 'Dog',
            alt: 'Siberian husky in a red harness, seen side-on'
        }
    },
    gato: {
        category: 'mamiferos',
        scientific: 'Felis catus',
        photo: { path: '4/4d/Cat_November_2010-1a.jpg', width: 1795, height: 2397, author: 'Alvesgaspar', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', focus: '50% 15%' },
        es: {
            name: 'Gato',
            desc: 'Felino doméstico ágil y curioso, venerado en culturas antiguas.',
            habitat: 'Doméstico',
            diet: 'Carnívoro',
            lifespan: '12–18 años',
            wiki: 'Felis catus',
            alt: 'Gato atigrado sentado, mirando de frente'
        },
        en: {
            name: 'Cat',
            desc: 'Agile and curious domestic feline, revered in ancient cultures.',
            habitat: 'Domestic',
            diet: 'Carnivore',
            lifespan: '12–18 years',
            wiki: 'Cat',
            alt: 'Tabby cat sitting and facing the camera'
        }
    },
    caballo: {
        category: 'mamiferos',
        scientific: 'Equus ferus caballus',
        photo: { path: 'c/ce/Camargue_Horse_%2826645657776%2C_cropped%29.jpg', width: 3884, height: 2914, author: 'Bernard DUPONT', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0' },
        es: {
            name: 'Caballo',
            desc: 'Herbívoro domesticado que acompaña al ser humano desde hace milenios.',
            habitat: 'Praderas y llanuras',
            diet: 'Herbívoro',
            lifespan: '25–30 años',
            wiki: 'Equus ferus caballus',
            alt: 'Caballo blanco de la Camarga junto al agua'
        },
        en: {
            name: 'Horse',
            desc: 'Domesticated herbivore that has accompanied humans for millennia.',
            habitat: 'Grasslands and plains',
            diet: 'Herbivore',
            lifespan: '25–30 years',
            wiki: 'Horse',
            alt: 'White Camargue horse beside the water'
        }
    },
    oso_polar: {
        category: 'mamiferos',
        scientific: 'Ursus maritimus',
        photo: { path: '0/09/Polar_Bear_-_Alaska.jpg', width: 900, height: 600, author: 'Alan Wilson', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' },
        es: {
            name: 'Oso polar',
            desc: 'El carnívoro terrestre más grande, perfectamente adaptado al hielo ártico.',
            habitat: 'Ártico',
            diet: 'Carnívoro',
            lifespan: '25–30 años',
            wiki: 'Ursus maritimus',
            alt: 'Oso polar avanzando sobre el hielo'
        },
        en: {
            name: 'Polar bear',
            desc: 'The largest land carnivore, perfectly adapted to Arctic ice.',
            habitat: 'Arctic',
            diet: 'Carnivore',
            lifespan: '25–30 years',
            wiki: 'Polar bear',
            alt: 'Polar bear walking across the ice'
        }
    },
    jirafa: {
        category: 'mamiferos',
        scientific: 'Giraffa',
        photo: { path: '6/64/Masai_giraffes_%28Giraffa_tippelskirchi%29_Arusha.jpg', width: 6434, height: 4288, author: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Jirafa',
            desc: 'El animal más alto del mundo, con un cuello que puede alcanzar los 2 metros.',
            habitat: 'Sabanas africanas',
            diet: 'Herbívoro',
            lifespan: '20–25 años',
            wiki: 'Giraffa',
            alt: 'Dos jirafas masái delante de un bosque'
        },
        en: {
            name: 'Giraffe',
            desc: 'The tallest animal in the world, with a neck reaching 2 meters.',
            habitat: 'African savannas',
            diet: 'Herbivore',
            lifespan: '20–25 years',
            wiki: 'Giraffe',
            alt: 'Two Masai giraffes in front of a forest'
        }
    },
    canguro: {
        category: 'mamiferos',
        scientific: 'Macropus',
        photo: { path: '9/9e/Macropus_giganteus_-_Brunkerville.jpg', width: 6285, height: 6279, author: 'JJ Harrison', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', focus: '50% 25%' },
        es: {
            name: 'Canguro',
            desc: 'Marsupial australiano que se desplaza dando grandes saltos.',
            habitat: 'Australia',
            diet: 'Herbívoro',
            lifespan: '6–8 años',
            wiki: 'Macropus',
            alt: 'Hembra de canguro gris erguida junto a su cría'
        },
        en: {
            name: 'Kangaroo',
            desc: 'Australian marsupial that moves by hopping great distances.',
            habitat: 'Australia',
            diet: 'Herbivore',
            lifespan: '6–8 years',
            wiki: 'Macropus',
            alt: 'Female grey kangaroo standing beside her joey'
        }
    },
    murcielago: {
        category: 'mamiferos',
        scientific: 'Chiroptera',
        photo: { path: '7/77/Big-eared-townsend-fledermaus.jpg', width: 617, height: 375, author: 'U.S. Government', license: 'Public domain', licenseUrl: '' },
        es: {
            name: 'Murciélago',
            desc: 'El único mamífero capaz de volar activamente, utiliza la ecolocalización para navegar.',
            habitat: 'Cuevas, bosques',
            diet: 'Insectívoro / Frugívoro',
            lifespan: '5–30 años',
            wiki: 'Chiroptera',
            alt: 'Murciélago orejudo en vuelo con las alas desplegadas'
        },
        en: {
            name: 'Bat',
            desc: 'The only mammal capable of active flight, it uses echolocation to navigate.',
            habitat: 'Caves, forests',
            diet: 'Insectivore / Frugivore',
            lifespan: '5–30 years',
            wiki: 'Bat',
            alt: 'Big-eared bat in flight with its wings spread'
        }
    },
    chimpance: {
        category: 'mamiferos',
        scientific: 'Pan troglodytes',
        photo: { path: '4/42/015_Chimpanzee_at_Kibale_forest_National_Park_Photo_by_Giles_Laurent.jpg', width: 5184, height: 7776, author: 'Giles Laurent', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', focus: '50% 25%' },
        es: {
            name: 'Chimpancé',
            desc: 'Junto con el bonobo, el pariente vivo más cercano del ser humano: compartimos alrededor del 98 % del ADN.',
            habitat: 'Selvas africanas',
            diet: 'Omnívoro',
            lifespan: '40–50 años',
            wiki: 'Pan troglodytes',
            alt: 'Chimpancé sentado en una rama con la mano en el pecho'
        },
        en: {
            name: 'Chimpanzee',
            desc: 'Along with the bonobo, our closest living relative: we share about 98% of our DNA.',
            habitat: 'African jungles',
            diet: 'Omnivore',
            lifespan: '40–50 years',
            wiki: 'Chimpanzee',
            alt: 'Chimpanzee sitting on a branch with a hand on its chest'
        }
    },
    zorro: {
        category: 'mamiferos',
        scientific: 'Vulpes vulpes',
        photo: { path: 'c/ce/Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog_%284%C3%973%29.jpg', width: 3840, height: 2880, author: 'ClaudiaTen', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Zorro',
            desc: 'Cánido astuto y adaptable, presente en casi todos los continentes.',
            habitat: 'Bosques y tundra',
            diet: 'Carnívoro',
            lifespan: '3–6 años',
            wiki: 'Vulpes vulpes',
            alt: 'Zorro rojo de pie sobre la nieve'
        },
        en: {
            name: 'Fox',
            desc: 'Clever and adaptable canine present on almost every continent.',
            habitat: 'Forests and tundra',
            diet: 'Carnivore',
            lifespan: '3–6 years',
            wiki: 'Red fox',
            alt: 'Red fox standing in the snow'
        }
    },
    ciervo: {
        category: 'mamiferos',
        scientific: 'Cervidae',
        photo: { path: '4/4b/Cervus_elaphus_Luc_Viatour_6.jpg', width: 4135, height: 2757, author: 'Lviatour', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' },
        es: {
            name: 'Ciervo',
            desc: 'Mamífero elegante con astas ramificadas que se renuevan cada año.',
            habitat: 'Bosques templados',
            diet: 'Herbívoro',
            lifespan: '10–20 años',
            wiki: 'Cervidae',
            alt: 'Ciervo macho con grandes astas en un claro del bosque'
        },
        en: {
            name: 'Deer',
            desc: 'Elegant mammal with branching antlers that regrow each year.',
            habitat: 'Temperate forests',
            diet: 'Herbivore',
            lifespan: '10–20 years',
            wiki: 'Deer',
            alt: 'Stag with large antlers in a forest clearing'
        }
    },
    pavo_real: {
        category: 'aves',
        scientific: 'Pavo cristatus',
        photo: { path: '1/1c/Pfau_imponierend.jpg', width: 2560, height: 1920, author: 'BS Thurner Hof', license: 'CC BY-SA 3.0', licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/' },
        es: {
            name: 'Pavo real',
            desc: 'Famoso por su espectacular plumaje con ocelos irisados.',
            habitat: 'Bosques del sur de Asia',
            diet: 'Omnívoro',
            lifespan: '15–20 años',
            wiki: 'Pavo cristatus',
            alt: 'Pavo real con la cola desplegada en abanico'
        },
        en: {
            name: 'Peacock',
            desc: 'Famous for its spectacular iridescent plumage with eye-spots.',
            habitat: 'South Asian forests',
            diet: 'Omnivore',
            lifespan: '15–20 years',
            wiki: 'Indian peafowl',
            alt: 'Peacock with its tail fanned out'
        }
    },
    aguila: {
        category: 'aves',
        scientific: 'Aquila chrysaetos',
        photo: { path: 'c/c2/Maakotka_%28Aquila_chrysaetos%29_by_Jarkko_J%C3%A4rvinen.jpg', width: 2802, height: 2048, author: 'Jarkko Järvinen', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0' },
        es: {
            name: 'Águila real',
            desc: 'Una de las aves rapaces más grandes y poderosas, símbolo de fuerza y libertad.',
            habitat: 'Montañas',
            diet: 'Carnívoro',
            lifespan: '20–30 años',
            wiki: 'Aquila chrysaetos',
            alt: 'Águila real posada en la nieve, vista de perfil'
        },
        en: {
            name: 'Golden eagle',
            desc: 'One of the largest and most powerful birds of prey, a symbol of strength and freedom.',
            habitat: 'Mountains',
            diet: 'Carnivore',
            lifespan: '20–30 years',
            wiki: 'Golden eagle',
            alt: 'Golden eagle perched on snow, seen side-on'
        }
    },
    gorrion: {
        category: 'aves',
        scientific: 'Passer domesticus',
        photo: { path: '9/9b/House_sparrow_male_in_Prospect_Park_%2853532%29.jpg', width: 4400, height: 3422, author: 'Rhododendrites', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Gorrión',
            desc: 'Pequeña ave urbana que se ha adaptado perfectamente a la vida en ciudades.',
            habitat: 'Zonas urbanas y rurales',
            diet: 'Omnívoro',
            lifespan: '3–5 años',
            wiki: 'Passer domesticus',
            alt: 'Gorrión macho posado en un borde de piedra'
        },
        en: {
            name: 'Sparrow',
            desc: 'Small urban bird perfectly adapted to city life.',
            habitat: 'Urban and rural areas',
            diet: 'Omnivore',
            lifespan: '3–5 years',
            wiki: 'House sparrow',
            alt: 'Male sparrow perched on a stone ledge'
        }
    },
    pinguino: {
        category: 'aves',
        scientific: 'Spheniscidae',
        photo: { path: 'b/be/SGI-2016-South_Georgia_%28Fortuna_Bay%29%E2%80%93King_penguin_%28Aptenodytes_patagonicus%29_04.jpg', width: 3917, height: 4593, author: 'Godot13', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', focus: '50% 12%' },
        es: {
            name: 'Pingüino',
            desc: 'Ave no voladora perfectamente adaptada a la vida marina en el hemisferio sur.',
            habitat: 'Antártida y costas frías',
            diet: 'Carnívoro',
            lifespan: '15–20 años',
            wiki: 'Spheniscidae',
            alt: 'Pingüino rey de pie sobre un suelo de guijarros'
        },
        en: {
            name: 'Penguin',
            desc: 'Flightless bird perfectly adapted to marine life in the southern hemisphere.',
            habitat: 'Antarctica and cold coasts',
            diet: 'Carnivore',
            lifespan: '15–20 years',
            wiki: 'Penguin',
            alt: 'King penguin standing on pebbles'
        }
    },
    flamenco: {
        category: 'aves',
        scientific: 'Phoenicopterus',
        photo: { path: '8/81/010_Greater_flamingos_male_and_female_in_the_Camargue_during_mating_season_Photo_by_Giles_Laurent.jpg', width: 6429, height: 4286, author: 'Giles Laurent', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Flamenco',
            desc: 'Conocido por su característico color rosa obtenido de su dieta, y por su elegante porte.',
            habitat: 'Humedales',
            diet: 'Omnívoro',
            lifespan: '20–30 años',
            wiki: 'Phoenicopterus',
            alt: 'Pareja de flamencos frente a frente en aguas poco profundas'
        },
        en: {
            name: 'Flamingo',
            desc: 'Known for its characteristic pink color obtained from its diet, and its elegant posture.',
            habitat: 'Wetlands',
            diet: 'Omnivore',
            lifespan: '20–30 years',
            wiki: 'Phoenicopterus',
            alt: 'Pair of flamingos facing each other in shallow water'
        }
    },
    loro: {
        category: 'aves',
        scientific: 'Psittacidae',
        photo: { path: '4/47/Scarlet_macaw_%28Ara_macao_cyanopterus%29_Copan.jpg', width: 5435, height: 3623, author: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Loro',
            desc: 'Ave tropical conocida por su capacidad de imitar sonidos y su plumaje colorido.',
            habitat: 'Selvas tropicales',
            diet: 'Frugívoro',
            lifespan: '30–50 años',
            wiki: 'Psittacidae',
            alt: 'Guacamayo rojo posado entre las ramas de un árbol'
        },
        en: {
            name: 'Parrot',
            desc: 'Tropical bird known for mimicking sounds and colorful plumage.',
            habitat: 'Tropical rainforests',
            diet: 'Frugivore',
            lifespan: '30–50 years',
            wiki: 'Psittacidae',
            alt: 'Scarlet macaw perched among tree branches'
        }
    },
    buho: {
        category: 'aves',
        scientific: 'Bubo bubo',
        photo: { path: '1/14/Bubo_bubo_3_%28Martin_Mecnarowski%29.jpg', width: 850, height: 607, author: 'Martin Mecnarowski', license: 'CC BY-SA 3.0', licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/' },
        es: {
            name: 'Búho real',
            desc: 'Ave rapaz nocturna con una visión y audición excepcionales, símbolo de sabiduría.',
            habitat: 'Bosques',
            diet: 'Carnívoro',
            lifespan: '10–20 años',
            wiki: 'Bubo bubo',
            alt: 'Búho real sobre una roca, con los penachos levantados'
        },
        en: {
            name: 'Eagle owl',
            desc: 'Nocturnal bird of prey with exceptional vision and hearing, a symbol of wisdom.',
            habitat: 'Forests',
            diet: 'Carnivore',
            lifespan: '10–20 years',
            wiki: 'Eurasian eagle-owl',
            alt: 'Eagle-owl on a rock with its ear tufts raised'
        }
    },
    paloma: {
        category: 'aves',
        scientific: 'Columbidae',
        photo: { path: '1/10/Columba_livia_%28Rock_Dove%2C_wild%29%2C_Duncansby_Head%2C_Caithness%2C_Scotland_1.jpg', width: 2048, height: 1536, author: 'william_stephens', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0' },
        es: {
            name: 'Paloma',
            desc: 'Ave domesticada desde la antigüedad, símbolo de paz y mensajera.',
            habitat: 'Ciudades y campos',
            diet: 'Granívoro',
            lifespan: '3–5 años',
            wiki: 'Columbidae',
            alt: 'Paloma bravía gris en la pared de un acantilado'
        },
        en: {
            name: 'Pigeon',
            desc: 'Domesticated bird since ancient times, symbol of peace and messenger.',
            habitat: 'Cities and fields',
            diet: 'Granivore',
            lifespan: '3–5 years',
            wiki: 'Columbidae',
            alt: 'Grey rock dove on a cliff face'
        }
    },
    colibri: {
        category: 'aves',
        scientific: 'Trochilidae',
        photo: { path: 'b/b5/Rufous_Hummingbird%2C_male_01.jpg', width: 2743, height: 2085, author: 'VJAnderson', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Colibrí',
            desc: 'Vuela hacia atrás y bate las alas hasta 80 veces por segundo. A su familia pertenece el ave más pequeña del mundo.',
            habitat: 'Américas',
            diet: 'Nectarívoro',
            lifespan: '3–5 años',
            wiki: 'Trochilidae',
            alt: 'Colibrí rufo suspendido en el aire'
        },
        en: {
            name: 'Hummingbird',
            desc: 'It flies backwards and beats its wings up to 80 times per second. Its family includes the smallest bird in the world.',
            habitat: 'Americas',
            diet: 'Nectarivore',
            lifespan: '3–5 years',
            wiki: 'Hummingbird',
            alt: 'Rufous hummingbird hovering in mid-air'
        }
    },
    ciguena: {
        category: 'aves',
        scientific: 'Ciconia ciconia',
        photo: { path: '1/13/White_stork_%28Ciconia_ciconia%29_Bia%C5%82owieza.jpg', width: 3245, height: 3245, author: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Cigüeña',
            desc: 'Ave migratoria de largas patas asociada a la llegada de la primavera.',
            habitat: 'Humedales y campos',
            diet: 'Carnívoro',
            lifespan: '20–30 años',
            wiki: 'Ciconia ciconia',
            alt: 'Cigüeña blanca caminando por un prado'
        },
        en: {
            name: 'Stork',
            desc: 'Long-legged migratory bird associated with the arrival of spring.',
            habitat: 'Wetlands and fields',
            diet: 'Carnivore',
            lifespan: '20–30 years',
            wiki: 'White stork',
            alt: 'White stork walking across a meadow'
        }
    },
    cuervo: {
        category: 'aves',
        scientific: 'Corvus corax',
        photo: { path: '9/91/Corvus_corax_clarionensis%2C_Point_Reyes_National_Seashore.jpg', width: 6493, height: 4329, author: 'Frank Schulenburg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Cuervo',
            desc: 'Una de las aves más inteligentes, capaz de usar herramientas y resolver problemas.',
            habitat: 'Bosques y montañas',
            diet: 'Omnívoro',
            lifespan: '10–15 años',
            wiki: 'Corvus corax',
            alt: 'Cuervo graznando sobre la hierba, con el agua al fondo'
        },
        en: {
            name: 'Raven',
            desc: 'One of the most intelligent birds, capable of using tools.',
            habitat: 'Forests and mountains',
            diet: 'Omnivore',
            lifespan: '10–15 years',
            wiki: 'Common raven',
            alt: 'Raven calling on grass, with water behind it'
        }
    },
    avestruz: {
        category: 'aves',
        scientific: 'Struthio camelus',
        photo: { path: '9/9d/Struthio_camelus_-_Etosha_2014_%283%29.jpg', width: 1795, height: 1197, author: 'Yathin S Krishnappa', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Avestruz',
            desc: 'El ave más grande del mundo, corre a gran velocidad pero no puede volar.',
            habitat: 'Sabanas africanas',
            diet: 'Herbívoro',
            lifespan: '30–40 años',
            wiki: 'Struthio camelus',
            alt: 'Un avestruz macho y dos hembras en un camino de tierra'
        },
        en: {
            name: 'Ostrich',
            desc: 'The largest bird in the world, runs fast but cannot fly.',
            habitat: 'African savannas',
            diet: 'Herbivore',
            lifespan: '30–40 years',
            wiki: 'Common ostrich',
            alt: 'One male and two female ostriches on a dirt road'
        }
    },
    tortuga: {
        category: 'reptiles',
        scientific: 'Chelonioidea',
        photo: { path: 'a/a3/Green_sea_turtle_%28Chelonia_mydas%29_Moorea.jpg', width: 6671, height: 4448, author: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Tortuga marina',
            desc: 'Viajera incansable de los océanos, algunas especies migran miles de kilómetros cada año.',
            habitat: 'Océanos tropicales',
            diet: 'Omnívoro',
            lifespan: '50–100 años',
            wiki: 'Chelonioidea',
            alt: 'Tortuga verde nadando sobre un fondo de arena'
        },
        en: {
            name: 'Sea turtle',
            desc: 'Tireless traveler of the oceans, some species migrate thousands of kilometers each year.',
            habitat: 'Tropical oceans',
            diet: 'Omnivore',
            lifespan: '50–100 years',
            wiki: 'Sea turtle',
            alt: 'Green turtle swimming above a sandy seabed'
        }
    },
    cocodrilo: {
        category: 'reptiles',
        scientific: 'Crocodylidae',
        photo: { path: 'b/bd/Nile_crocodile_head.jpg', width: 4272, height: 2848, author: 'Leigh Bedford', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0' },
        es: {
            name: 'Cocodrilo',
            desc: 'Uno de los reptiles más grandes. Su linaje se remonta a más de 200 millones de años.',
            habitat: 'Ríos tropicales',
            diet: 'Carnívoro',
            lifespan: '50–70 años',
            wiki: 'Crocodylidae',
            alt: 'Cabeza de un cocodrilo del Nilo apoyada en la roca'
        },
        en: {
            name: 'Crocodile',
            desc: 'One of the largest reptiles. Its lineage goes back more than 200 million years.',
            habitat: 'Tropical rivers',
            diet: 'Carnivore',
            lifespan: '50–70 years',
            wiki: 'Crocodile',
            alt: 'Head of a Nile crocodile resting on rock'
        }
    },
    iguana: {
        category: 'reptiles',
        scientific: 'Iguana iguana',
        photo: { path: '2/23/Polish_20230102_131307806_%281%29.jpg', width: 3593, height: 2730, author: 'Mr.Shaman17', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Iguana',
            desc: 'Lagarto herbívoro de gran tamaño con una distintiva cresta dorsal.',
            habitat: 'Selvas tropicales',
            diet: 'Herbívoro',
            lifespan: '15–20 años',
            wiki: 'Iguana iguana',
            alt: 'Primer plano de una iguana verde con la papada extendida'
        },
        en: {
            name: 'Iguana',
            desc: 'Large herbivorous lizard with a distinctive dorsal crest.',
            habitat: 'Tropical rainforests',
            diet: 'Herbivore',
            lifespan: '15–20 years',
            wiki: 'Green iguana',
            alt: 'Close-up of a green iguana with its dewlap extended'
        }
    },
    serpiente: {
        category: 'reptiles',
        scientific: 'Ophiophagus hannah',
        photo: { path: '4/4d/12_-_The_Mystical_King_Cobra_and_Coffee_Forests.jpg', width: 1080, height: 808, author: 'Michael Allen Smith', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0' },
        es: {
            name: 'Cobra real',
            desc: 'La serpiente venenosa más larga del mundo, venerada y temida en muchas culturas.',
            habitat: 'Selvas asiáticas',
            diet: 'Carnívoro',
            lifespan: '20–30 años',
            wiki: 'Ophiophagus hannah',
            alt: 'Cobra real erguida con el capuchón abierto'
        },
        en: {
            name: 'King cobra',
            desc: 'The longest venomous snake in the world, revered and feared in many cultures.',
            habitat: 'Asian jungles',
            diet: 'Carnivore',
            lifespan: '20–30 years',
            wiki: 'King cobra',
            alt: 'King cobra reared up with its hood open'
        }
    },
    serpiente_cascabel: {
        category: 'reptiles',
        scientific: 'Crotalus',
        photo: { path: 'a/a3/Crotalus_atrox_%282%29.jpg', width: 3008, height: 2000, author: 'Clinton & Charles Robertson', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0' },
        es: {
            name: 'Serpiente de cascabel',
            desc: 'Víbora venenosa con un sonajero en la cola que usa como advertencia.',
            habitat: 'Desiertos y matorrales',
            diet: 'Carnívoro',
            lifespan: '10–20 años',
            wiki: 'Crotalus',
            alt: 'Serpiente de cascabel enroscada, con el cascabel en alto'
        },
        en: {
            name: 'Rattlesnake',
            desc: 'Venomous viper with a rattle on its tail used as a warning.',
            habitat: 'Deserts and scrublands',
            diet: 'Carnivore',
            lifespan: '10–20 years',
            wiki: 'Rattlesnake',
            alt: 'Coiled rattlesnake with its rattle raised'
        }
    },
    camaleon: {
        category: 'reptiles',
        scientific: 'Chamaeleonidae',
        photo: { path: '2/2d/Panther_chameleon_%28Furcifer_pardalis%29_male_Nosy_Be.jpg', width: 4355, height: 2903, author: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Camaleón',
            desc: 'Maestro del camuflaje, capaz de cambiar de color para comunicarse y adaptarse al entorno.',
            habitat: 'Selvas tropicales',
            diet: 'Insectívoro',
            lifespan: '5–10 años',
            wiki: 'Chamaeleonidae',
            alt: 'Camaleón pantera verde con bandas claras sobre una rama fina'
        },
        en: {
            name: 'Chameleon',
            desc: 'Master of camouflage, capable of changing color to communicate and adapt to its environment.',
            habitat: 'Tropical rainforests',
            diet: 'Insectivore',
            lifespan: '5–10 years',
            wiki: 'Chameleon',
            alt: 'Green panther chameleon with pale bands on a thin branch'
        }
    },
    lagartija: {
        category: 'reptiles',
        scientific: 'Lacertidae',
        photo: { path: '1/1e/Podarcis_muralis_near_Entella_river_006.jpg', width: 2657, height: 1992, author: 'Mariomassone', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Lagartija',
            desc: 'Pequeño reptil ágil y veloz que habita en muros y jardines.',
            habitat: 'Roquedales y jardines',
            diet: 'Insectívoro',
            lifespan: '3–5 años',
            wiki: 'Lacertidae',
            alt: 'Lagartija roquera con la cola curvada sobre el suelo'
        },
        en: {
            name: 'Lizard',
            desc: 'Small agile reptile that inhabits walls and gardens.',
            habitat: 'Rocky areas and gardens',
            diet: 'Insectivore',
            lifespan: '3–5 years',
            wiki: 'Lacertidae',
            alt: 'Wall lizard with its tail curled on the ground'
        }
    },
    dragon_komodo: {
        category: 'reptiles',
        scientific: 'Varanus komodoensis',
        photo: { path: 'f/f5/202306_Varanus_komodoensis.jpg', width: 2048, height: 1463, author: 'James Jolokia (james1203)', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0' },
        es: {
            name: 'Dragón de Komodo',
            desc: 'El lagarto más grande del mundo, depredador letal de las islas indonesias.',
            habitat: 'Islas de Indonesia',
            diet: 'Carnívoro',
            lifespan: '30–50 años',
            wiki: 'Varanus komodoensis',
            alt: 'Dragón de Komodo avanzando de frente con la lengua fuera'
        },
        en: {
            name: 'Komodo dragon',
            desc: 'The largest lizard in the world, a lethal predator from Indonesian islands.',
            habitat: 'Indonesian islands',
            diet: 'Carnivore',
            lifespan: '30–50 years',
            wiki: 'Komodo dragon',
            alt: 'Komodo dragon walking forward with its tongue out'
        }
    },
    caiman: {
        category: 'reptiles',
        scientific: 'Caiman',
        photo: { path: 'a/a4/Brillenkaiman_%2801%29_2006-09-19.JPG', width: 1800, height: 1200, author: 'Norbert Kaiser', license: 'CC BY-SA 3.0', licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/' },
        es: {
            name: 'Caimán',
            desc: 'Reptil emparentado con el cocodrilo, presente en ríos y pantanos americanos.',
            habitat: 'Ríos y pantanos',
            diet: 'Carnívoro',
            lifespan: '30–40 años',
            wiki: 'Caiman',
            alt: 'Cabeza de un caimán de anteojos con la boca entreabierta'
        },
        en: {
            name: 'Caiman',
            desc: 'Reptile related to crocodiles, found in American rivers and swamps.',
            habitat: 'Rivers and swamps',
            diet: 'Carnivore',
            lifespan: '30–40 years',
            wiki: 'Caiman',
            alt: 'Head of a spectacled caiman with its mouth ajar'
        }
    },
    gecko: {
        category: 'reptiles',
        scientific: 'Gekkota',
        photo: { path: '8/86/Gekko_gecko_192144834.jpg', width: 1200, height: 900, author: 'Gerard Chartier', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0' },
        es: {
            name: 'Gecko',
            desc: 'Pequeño lagarto con almohadillas adhesivas que trepa por cualquier superficie.',
            habitat: 'Selvas y zonas rocosas',
            diet: 'Insectívoro',
            lifespan: '5–10 años',
            wiki: 'Gekkota',
            alt: 'Gecko tokay gris moteado sobre un mueble de madera'
        },
        en: {
            name: 'Gecko',
            desc: 'Small lizard with adhesive pads that climbs any surface.',
            habitat: 'Jungles and rocky areas',
            diet: 'Insectivore',
            lifespan: '5–10 years',
            wiki: 'Gecko',
            alt: 'Spotted grey tokay gecko on wooden furniture'
        }
    },
    boa: {
        category: 'reptiles',
        scientific: 'Boa constrictor',
        photo: { path: '2/27/Red-tailed_boa_%28Boa_constrictor_constrictor%29_Rio_Napo.jpg', width: 4907, height: 4907, author: 'Charles J. Sharp', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Boa constrictora',
            desc: 'Serpiente no venenosa que mata por constricción, apretando a sus presas.',
            habitat: 'Selvas tropicales',
            diet: 'Carnívoro',
            lifespan: '20–30 años',
            wiki: 'Boa constrictor',
            alt: 'Boa constrictora enroscada en una rama'
        },
        en: {
            name: 'Boa constrictor',
            desc: 'Non-venomous snake that kills by constriction, squeezing its prey.',
            habitat: 'Tropical rainforests',
            diet: 'Carnivore',
            lifespan: '20–30 years',
            wiki: 'Boa constrictor',
            alt: 'Boa constrictor coiled around a branch'
        }
    },
    monstruo_gila: {
        category: 'reptiles',
        scientific: 'Heloderma suspectum',
        photo: { path: 'a/ab/Gila_monster2.JPG', width: 2560, height: 1920, author: 'Blueag9', license: 'CC BY-SA 3.0', licenseUrl: 'http://creativecommons.org/licenses/by-sa/3.0/' },
        es: {
            name: 'Monstruo de Gila',
            desc: 'Un lagarto venenoso de llamativos colores naranja y negro.',
            habitat: 'Desiertos de Norteamérica',
            diet: 'Carnívoro',
            lifespan: '20–30 años',
            wiki: 'Heloderma suspectum',
            alt: 'Monstruo de Gila enroscado, con la piel moteada'
        },
        en: {
            name: 'Gila monster',
            desc: 'A venomous lizard with striking orange and black colors.',
            habitat: 'North American deserts',
            diet: 'Carnivore',
            lifespan: '20–30 years',
            wiki: 'Gila monster',
            alt: 'Curled-up Gila monster with mottled skin'
        }
    },
    falsa_coral: {
        category: 'reptiles',
        scientific: 'Lampropeltis',
        photo: { path: '5/53/Eastern_Milksnake_%28Lampropeltis_triangulum%291.jpg', width: 5128, height: 3832, author: 'Peter Paplanus', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0' },
        es: {
            name: 'Falsa coral',
            desc: 'Serpiente inofensiva que imita los colores de la coral venenosa.',
            habitat: 'Selvas tropicales',
            diet: 'Carnívoro',
            lifespan: '10–15 años',
            wiki: 'Lampropeltis',
            alt: 'Falsa coral de anillos rojos, negros y blancos sobre la roca'
        },
        en: {
            name: 'False coral snake',
            desc: 'Harmless snake that mimics the colors of the venomous coral snake.',
            habitat: 'Tropical rainforests',
            diet: 'Carnivore',
            lifespan: '10–15 years',
            wiki: 'Kingsnake',
            alt: 'Milk snake with red, black and white bands on a rock'
        }
    },
    pezPayaso: {
        category: 'acuaticos',
        scientific: 'Amphiprioninae',
        photo: { path: 'a/ad/Amphiprion_ocellaris_%28Clown_anemonefish%29_by_Nick_Hobgood.jpg', width: 2200, height: 1499, author: 'Nick Hobgood', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' },
        es: {
            name: 'Pez payaso',
            desc: 'Famoso por su simbiosis con las anémonas y su llamativo color naranja con rayas blancas.',
            habitat: 'Arrecifes de coral',
            diet: 'Omnívoro',
            lifespan: '6–10 años',
            wiki: 'Amphiprioninae',
            alt: 'Tres peces payaso entre los tentáculos de una anémona'
        },
        en: {
            name: 'Clownfish',
            desc: 'Famous for its symbiosis with anemones and its striking orange color with white stripes.',
            habitat: 'Coral reefs',
            diet: 'Omnivore',
            lifespan: '6–10 years',
            wiki: 'Clownfish',
            alt: 'Three clownfish among the tentacles of an anemone'
        }
    },
    delfin: {
        category: 'acuaticos',
        scientific: 'Delphinus delphis',
        photo: { path: '7/74/Common_dolphin_noaa.jpg', width: 3008, height: 1960, author: 'NOAA NMFS', license: 'Public domain', licenseUrl: '' },
        es: {
            name: 'Delfín',
            desc: 'Mamífero marino altamente inteligente, conocido por su comportamiento social y acrobático.',
            habitat: 'Océanos',
            diet: 'Carnívoro',
            lifespan: '20–30 años',
            wiki: 'Delphinus delphis',
            alt: 'Dos delfines comunes saltando junto a una ola'
        },
        en: {
            name: 'Dolphin',
            desc: 'Highly intelligent marine mammal, known for its social and acrobatic behavior.',
            habitat: 'Oceans',
            diet: 'Carnivore',
            lifespan: '20–30 years',
            wiki: 'Common dolphin',
            alt: 'Two common dolphins leaping beside a wave'
        }
    },
    tiburon: {
        category: 'acuaticos',
        scientific: 'Carcharodon carcharias',
        photo: { path: '5/56/White_shark.jpg', width: 1200, height: 835, author: 'Pterantula (Terry Goss)', license: 'CC BY 2.5', licenseUrl: 'https://creativecommons.org/licenses/by/2.5' },
        es: {
            name: 'Tiburón blanco',
            desc: 'El mayor pez depredador del océano y una pieza clave en su equilibrio.',
            habitat: 'Océanos',
            diet: 'Carnívoro',
            lifespan: '30–70 años',
            wiki: 'Carcharodon carcharias',
            alt: 'Tiburón blanco nadando sobre un banco de peces'
        },
        en: {
            name: 'Great white shark',
            desc: 'The largest predatory fish in the ocean, and a key part of its balance.',
            habitat: 'Oceans',
            diet: 'Carnivore',
            lifespan: '30–70 years',
            wiki: 'Great white shark',
            alt: 'Great white shark swimming above a shoal of fish'
        }
    },
    ballena_azul: {
        category: 'acuaticos',
        scientific: 'Balaenoptera musculus',
        photo: { path: '1/1c/Anim1754_-_Flickr_-_NOAA_Photo_Library.jpg', width: 2600, height: 1800, author: 'NOAA Photo Library', license: 'Public domain', licenseUrl: '' },
        es: {
            name: 'Ballena azul',
            desc: 'El animal más grande que jamás haya existido en la Tierra.',
            habitat: 'Océanos abiertos',
            diet: 'Carnívoro',
            lifespan: '80–90 años',
            wiki: 'Balaenoptera musculus',
            alt: 'Ballena azul en la superficie, vista desde el aire'
        },
        en: {
            name: 'Blue whale',
            desc: 'The largest animal that has ever existed on Earth.',
            habitat: 'Open oceans',
            diet: 'Carnivore',
            lifespan: '80–90 years',
            wiki: 'Blue whale',
            alt: 'Blue whale at the surface, seen from the air'
        }
    },
    pulpo: {
        category: 'acuaticos',
        scientific: 'Octopus',
        photo: { path: '5/57/Octopus2.jpg', width: 2704, height: 2058, author: 'Albert Kok', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' },
        es: {
            name: 'Pulpo',
            desc: 'Uno de los invertebrados más inteligentes, con capacidad de camuflaje y resolución de problemas.',
            habitat: 'Océanos',
            diet: 'Carnívoro',
            lifespan: '1–5 años',
            wiki: 'Octopus',
            alt: 'Pulpo común con los brazos extendidos sobre el fondo marino'
        },
        en: {
            name: 'Octopus',
            desc: 'One of the most intelligent invertebrates, with camouflage abilities and problem-solving skills.',
            habitat: 'Oceans',
            diet: 'Carnivore',
            lifespan: '1–5 years',
            wiki: 'Octopus',
            alt: 'Common octopus with its arms spread on the seabed'
        }
    },
    orca: {
        category: 'acuaticos',
        scientific: 'Orcinus orca',
        photo: { path: '3/37/Killerwhales_jumping.jpg', width: 2186, height: 1453, author: 'Robert Pittman', license: 'Public domain', licenseUrl: '' },
        es: {
            name: 'Orca',
            desc: 'Depredador marino inteligente que caza en grupo como los lobos.',
            habitat: 'Océanos de todo el mundo',
            diet: 'Carnívoro',
            lifespan: '50–80 años',
            wiki: 'Orcinus orca',
            alt: 'Dos orcas saltando fuera del agua'
        },
        en: {
            name: 'Orca',
            desc: 'Intelligent marine predator that hunts in groups like wolves.',
            habitat: 'Oceans worldwide',
            diet: 'Carnivore',
            lifespan: '50–80 years',
            wiki: 'Orca',
            alt: 'Two orcas leaping out of the water'
        }
    },
    medusa: {
        category: 'acuaticos',
        scientific: 'Medusozoa',
        photo: { path: '7/77/Pelagia_noctiluca_%28Sardinia%29.jpg', width: 3656, height: 2742, author: 'Hans Hillewaert', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Medusa',
            desc: 'Una de las criaturas más antiguas del planeta, con un cuerpo gelatinoso y tentáculos urticantes.',
            habitat: 'Océanos',
            diet: 'Carnívoro',
            lifespan: 'De meses a años',
            wiki: 'Medusozoa',
            alt: 'Medusa luminiscente de color violeta junto a un fondo rocoso'
        },
        en: {
            name: 'Jellyfish',
            desc: 'One of the oldest creatures on the planet, with a gelatinous body and stinging tentacles.',
            habitat: 'Oceans',
            diet: 'Carnivore',
            lifespan: 'Months to years',
            wiki: 'Medusozoa',
            alt: 'Violet mauve stinger jellyfish near a rocky seabed'
        }
    },
    caballito_mar: {
        category: 'acuaticos',
        scientific: 'Hippocampus',
        photo: { path: 'b/b5/LongSnoutedSeahorse1600ppx.jpg', width: 1317, height: 1651, author: 'FASTILY', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', focus: '50% 20%' },
        es: {
            name: 'Caballito de mar',
            desc: 'Pez marino único donde el macho incuba los huevos en una bolsa.',
            habitat: 'Arrecifes de coral',
            diet: 'Carnívoro',
            lifespan: '1–5 años',
            wiki: 'Hippocampus',
            alt: 'Caballito de mar amarillo delante de un coral'
        },
        en: {
            name: 'Seahorse',
            desc: 'Unique marine fish where the male incubates eggs in a pouch.',
            habitat: 'Coral reefs',
            diet: 'Carnivore',
            lifespan: '1–5 years',
            wiki: 'Seahorse',
            alt: 'Yellow seahorse in front of a coral'
        }
    },
    mantarraya: {
        category: 'acuaticos',
        scientific: 'Mobula birostris',
        photo: { path: 'd/df/Manta_birostris-Thailand4.jpg', width: 800, height: 600, author: 'jon hanson', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0' },
        es: {
            name: 'Mantarraya',
            desc: 'Raya gigante que puede alcanzar 7 metros de envergadura.',
            habitat: 'Océanos tropicales',
            diet: 'Carnívoro',
            lifespan: '20–30 años',
            wiki: 'Mobula birostris',
            alt: 'Mantarraya con las aletas extendidas en aguas abiertas'
        },
        en: {
            name: 'Manta ray',
            desc: 'Giant ray that can reach 7 meters in wingspan.',
            habitat: 'Tropical oceans',
            diet: 'Carnivore',
            lifespan: '20–30 years',
            wiki: 'Giant oceanic manta ray',
            alt: 'Manta ray with its fins spread in open water'
        }
    },
    calamar_gigante: {
        category: 'acuaticos',
        scientific: 'Architeuthis',
        photo: { path: '3/3c/Giant_squid_Ranheim.jpg', width: 1161, height: 1742, author: 'NTNU Vitenskapsmuseet', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0', focus: '50% 70%' },
        es: {
            name: 'Calamar gigante',
            desc: 'Molusco de las profundidades, fuente de leyendas sobre monstruos marinos.',
            habitat: 'Océanos profundos',
            diet: 'Carnívoro',
            lifespan: '3–5 años',
            wiki: 'Architeuthis',
            alt: 'Calamar gigante varado en una playa, junto a dos personas; foto antigua en blanco y negro'
        },
        en: {
            name: 'Giant squid',
            desc: 'Deep-sea mollusk, source of legends about sea monsters.',
            habitat: 'Deep oceans',
            diet: 'Carnivore',
            lifespan: '3–5 years',
            wiki: 'Giant squid',
            alt: 'Giant squid stranded on a beach next to two people, in an old black-and-white photo'
        }
    },
    estrella_mar: {
        category: 'acuaticos',
        scientific: 'Asteroidea',
        photo: { path: 'b/bb/Asterias_rubens.jpg', width: 1200, height: 951, author: 'Hans Hillewaert', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Estrella de mar',
            desc: 'Equinodermo con cinco brazos capaz de regenerar extremidades perdidas.',
            habitat: 'Fondos marinos',
            diet: 'Carnívoro',
            lifespan: '5–35 años',
            wiki: 'Asteroidea',
            alt: 'Estrella de mar naranja de cinco brazos sobre fondo negro'
        },
        en: {
            name: 'Starfish',
            desc: 'Echinoderm with five arms capable of regenerating lost limbs.',
            habitat: 'Sea floors',
            diet: 'Carnivore',
            lifespan: '5–35 years',
            wiki: 'Starfish',
            alt: 'Orange five-armed starfish on a black background'
        }
    },
    cangrejo: {
        category: 'acuaticos',
        scientific: 'Brachyura',
        photo: { path: '1/17/Carcinus_maenas.jpg', width: 2563, height: 1924, author: 'Hans Hillewaert', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' },
        es: {
            name: 'Cangrejo',
            desc: 'Crustáceo con caparazón duro que camina de lado y vive en costas y mares.',
            habitat: 'Costas y fondos marinos',
            diet: 'Omnívoro',
            lifespan: '3–10 años',
            wiki: 'Brachyura',
            alt: 'Cangrejo verde europeo con las pinzas abiertas sobre fondo negro'
        },
        en: {
            name: 'Crab',
            desc: 'Crustacean with a hard shell that walks sideways on coasts and seas.',
            habitat: 'Coasts and sea floors',
            diet: 'Omnivore',
            lifespan: '3–10 years',
            wiki: 'Crab',
            alt: 'European green crab with open claws on a black background'
        }
    }
};
