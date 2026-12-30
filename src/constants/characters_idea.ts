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

[adult_animation, classic_animation, gen_z_animation, popular_anime, competitive_videogame,
arcade_videogame, narrative_videogame, animated_movie, live_action_movie, comic_book, literature_book];

ADULT_ANIMATION (ej: BoJack Horseman, The Simpsons, ...)
CLASSIC_ANIMATION (ej: Looney Tunes, Mickey Mouse, ...)
GEN_Z_ANIMATION (ej: Bob Esponja, The Amazing World of Gumball)
POPULAR_ANIME (ej: Dragon Ball, Naruto, ...)
COMPETITIVE_VIDEOGAME (ej: Overwatch, League of Legends, ...)
ARCADE_VIDEOGAME (ej: Sonic the Hedgehod, Street Fighters)
NARRATIVE_VIDEOGAME (ej: Read Dead Redemption 2, The Witcher, ...)
ANIMATED_MOVIE (ej: The Little Mermaid, Despicable Me, ...)
LIVE_ACTION_MOVIE (ej: Star Wars, The Matrix, ...)
COMIC_BOOK (ej: Invencible, X-Men, ...)
LITERATURE_BOOK (ej: Harry Potter, Narnia, ...)
*/