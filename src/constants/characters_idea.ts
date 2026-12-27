export type SecretWord = {
    id: string;
    word: string;
    context: string;
    //image: 
};

export const SECRETWORDS: SecretWord[] = [
    {id: 'ash_ketchum', word: 'Ash Ketchum', context: 'Pokemon'}, // Categoria: 'popular_anime'
    {id: 'garen', word: 'Garen', context: 'League of Legends'}, // Categoria: 'competitive_videogame'
    {id: 'aang', word: 'Aang', context: 'Avatar:The Last Air Bender'}, // Categoria: 'gen_z_animation'
    {id: 'superman', word: 'Superman', context: 'DC Comics'}, // Categoria: 'comic_book'},
    {id: 'toothless', word: 'Chimuelo', context: 'How to Train Your Dragon'}, // Categoria: 'animated_movie'
]


/* Categorias:
[ADULT_ANIMATION, CLASSIC_ANIMATION, GEN_Z_ANIMATION, POPULAR_ANIME, COMPETITIVE_VIDEOGAME,
ARCADE_VIDEOGAME, NARRATIVE_VIDEOGAME, ANIMATED_MOVIE, LIVE_ACTION_MOVIE, COMIC_BOOK, LITERATURE_BOOK];

Animaciones Adultas (ej: BoJack Horseman, The Simpsons, ...)
Animaciones Clasicas (ej: Looney Tunes, Mickey Mouse, ...)
Animaciones Dosmileras (ej: Bob Esponja, The Amazing World of Gumball)
Animes Populares (ej: Dragon Ball, Naruto, ...)
Videojuegos Competitivos (ej: Overwatch, League of Legends, ...)
Videojuegos Arcade (ej: Sonic the Hedgehod, Street Fighters)
Videojuegos Narrativos (ej: Read Dead Redemption 2, The Witcher, ...)
Peliculas Animadas (ej: The Little Mermaid, Despicable Me, ...)
Peliculas Live Action (ej: Star Wars, The Matrix, ...)
Comics (ej: Invencible, X-Men, ...)
Libros (ej: Harry Potter, Narnia, ...)
*/