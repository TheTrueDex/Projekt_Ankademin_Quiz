const tf = (question, answer) => ({ question, type: `tf`, options: [`True`, `False`], answer: [answer] });
const mc = (question, options, answer) => ({ question, type: `mc`, options, answer: [answer] });
const multi = (question, options, answer) => ({ question, type: `multi`, options, answer });
//const withImage = (question, src, alt) => ({ ...question, media: { type: `image`, src, alt } });
//const withAudio = (question, src) => ({ ...question, media: { type: `audio`, src } });

const quizTopics = {
    Movies: [
        tf(`In The Matrix, Neo takes the red pill.`, `True`),
        tf(`The head of a horse is front-and-center in an infamous scene from The Godfather.`, `True`),
        tf(`Henry Fonda played Juror Number 8 in 12 Angry Men.`, `True`),
        tf(`Bill Murray plays himself in Zombieland.`, `True`),
        tf(`Titanic (1997) was directed by Steven Spielberg.`, `False`),
        tf(`The Lion King (1994) is a live-action film.`, `False`),
        mc(`Which film gave Tom Hanks his first Academy Award nomination?`, [`Big`, `Cast Away`, `Forrest Gump`, `Philadelphia`], `Big`),
        mc(`Who directed Inception?`, [`Christopher Nolan`, `Steven Spielberg`, `James Cameron`, `Ridley Scott`], `Christopher Nolan`),
        mc(`Jurassic Park is based on a novel by which author?`, [`Stephen King`, `Michael Crichton`, `Dan Brown`, `Isaac Asimov`], `Michael Crichton`),
        multi(`Which of these films were directed by Christopher Nolan?`, [`Interstellar`, `Gladiator`, `The Dark Knight`, `Inception`], [`Interstellar`, `The Dark Knight`, `Inception`]),
        multi(`Which of these are Star Wars films?`, [`Return of the Jedi`, `Blade Runner`, `The Empire Strikes Back`, `Alien`], [`Return of the Jedi`, `The Empire Strikes Back`]),
        multi(`Which of these won the Academy Award for Best Picture?`, [`The Godfather`, `Inception`, `Forrest Gump`, `Titanic`], [`The Godfather`, `Forrest Gump`, `Titanic`]),
    ],

    Geography: [
        tf(`Stockholm is the capital of Sweden.`, `True`),
        tf(`The Sahara Desert is located in Asia.`, `False`),
        tf(`Mount Everest is located in the Alps.`, `False`),
        tf(`Australia is both a country and a continent.`, `True`),
        mc(`Which is the largest ocean?`, [`Atlantic`, `Pacific`, `Indian`, `Arctic`], `Pacific`),
        mc(`What is the capital of Canada?`, [`Toronto`, `Ottawa`, `Vancouver`, `Montreal`], `Ottawa`),
        mc(`Which is the largest country by area?`, [`Canada`, `China`, `Russia`, `United States`], `Russia`),
        multi(`Which of these are Nordic countries?`, [`Sweden`, `Spain`, `Norway`, `Finland`], [`Sweden`, `Norway`, `Finland`]),
        multi(`Which of these countries are landlocked?`, [`Austria`, `Portugal`, `Switzerland`, `Norway`], [`Austria`, `Switzerland`]),
        multi(`Which of these are capital cities?`, [`Paris`, `Sydney`, `Madrid`, `Toronto`], [`Paris`, `Madrid`]),
    ],

    Games: [
        tf(`Luigi is Mario's brother.`, `True`),
        tf(`Minecraft was created by Markus "Notch" Persson.`, `True`),
        tf(`In The Legend of Zelda, the playable hero is named Zelda.`, `False`),
        tf(`Tetris was created in the Soviet Union.`, `True`),
        tf(`Sonic the Hedgehog is a Nintendo character.`, `False`),
        tf(`Pac-Man was released in 1980.`, `True`),
        mc(`Which company developed Fortnite?`, [`Epic Games`, `Valve`, `Activision`, `Ubisoft`], `Epic Games`),
        mc(`Which Pokémon is number 25 in the Pokédex?`, [`Pikachu`, `Charmander`, `Jigglypuff`, `Eevee`], `Pikachu`),
        mc(`In which fictional kingdom are most Legend of Zelda games set?`, [`Hyrule`, `Azeroth`, `Tamriel`, `Rapture`], `Hyrule`),
        multi(`Which of these are Nintendo franchises?`, [`Pokémon`, `Metroid`, `Halo`, `Kirby`], [`Pokémon`, `Metroid`, `Kirby`]),
        multi(`Which of these games were made by Valve?`, [`Half-Life`, `Portal`, `Overwatch`, `Team Fortress 2`], [`Half-Life`, `Portal`, `Team Fortress 2`]),
        multi(`Which of these are battle royale games?`, [`Fortnite`, `Apex Legends`, `Stardew Valley`, `The Sims`], [`Fortnite`, `Apex Legends`]),
    ],

    Anime: [
        tf(`Naruto Uzumaki dreams of becoming the Hokage.`, `True`),
        tf(`Dragon Ball was created by Akira Toriyama.`, `True`),
        tf(`Spirited Away was directed by Satoshi Kon.`, `False`),
        tf(`Attack on Titan was created by Hajime Isayama.`, `True`),
        tf(`Ryuk, from Death Note, is a shinigami.`, `True`),
        tf(`Goku was born on Earth.`, `False`),
        mc(`Who is the main character of Death Note?`, [`Light Yagami`, `L`, `Ryuk`, `Misa Amane`], `Light Yagami`),
        mc(`Which anime features the Survey Corps?`, [`Attack on Titan`, `Bleach`, `One Piece`, `Fairy Tail`], `Attack on Titan`),
        mc(`In Demon Slayer, what is Tanjiro's sister called?`, [`Nezuko`, `Mitsuri`, `Shinobu`, `Kanao`], `Nezuko`),
        multi(`Which of these are Studio Ghibli films?`, [`Spirited Away`, `Akira`, `Princess Mononoke`, `Your Name`], [`Spirited Away`, `Princess Mononoke`]),
        multi(`Which of these characters are from One Piece?`, [`Zoro`, `Sanji`, `Sasuke`, `Nami`], [`Zoro`, `Sanji`, `Nami`]),
        multi(`Which of these are Hayao Miyazaki films?`, [`Howl's Moving Castle`, `Castle in the Sky`, `Grave of the Fireflies`, `Ponyo`], [`Howl's Moving Castle`, `Castle in the Sky`, `Ponyo`]),
    ],

    SoulsLike: [
        tf(`Radahn's gravity magic was solely learned from a scroll found in Caelid's swamp.`, `False`),
        tf(`Malenia's Scarlet Rot is actually a failed attempt to recreate the Erdtree's golden sap.`, `False`),
        tf(`The Elden Ring was already shattered before the game begins?`, `True`),
        mc(`How many classes can you select from in DS1?`, [`8`, `12`, `6`, `10`], `10`),
        mc(`Which shield was not one of the four winners of the DS1 Shield Design Contest?`, [`Dragon Crest Shield`, `Bloodshield`, `Black Iron Greatshield`, `Sanctus`], `Dragon Crest Shield`),
        mc(`Which Old Firekeeper will give you Human Effigies once you obtain the King's Ring in DS2?`, [`Strowen`, `Griant`, `Milibeth`, `Morrel`], `Strowen`),
        mc(`How many chests in DS3 are actually Mimics?`, [`10`, `50`, `2`, `13`], `13`),
        mc(`Which leg armor in DS3 gives the least poise?`, [`Loincloth`, `Skirt of Prayer`, `Grave Warden Skirt`, `Antiquated Skirt`], `Skirt of Prayer`),
        mc(`Who was the lead writer of Elden Ring?`, [`George R. R. Martin`, `Hidtaka Miyazaki`, `Hironobu Sakaguchi`, `Shigesato Itoi d`], `George R. R. Martin`),
        mc(`What is the name of the mount you receive from Melina?`, [`Roach`, `Torrent`, `Specter`, `Whirlwind`], `Torrent`),
        mc(`What is the term for the starting class you choose at the start of the game?`, [`Lineage`, `Class`, `Origin`, `Archetype`], `Origin`),
    ],
};