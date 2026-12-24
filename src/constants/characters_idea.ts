export type SecretWord = {
    id: string;
    word: string;
    context: string;
    //image: 
};

export const SECRETWORDS: SecretWord[] = [
    {id: 'ash_ketchum', word: 'Ash Ketchum', context: 'Pokemon'},
    {id: 'garen', word: 'Garen', context: 'League of Legends'},
    {id: 'luffy', word: 'Monkey D. Luffy', context: 'One Pice'},
    {id: 'superman', word: 'Superman', context: 'DC Comics'},
]