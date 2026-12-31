import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";
import CharacterCard from "../components/CharacterCard";
import { CATEGORIES } from "../constants/characters_categories";
import { styles } from "../constants/theme";


export default function ShowPage() {
    const router = useRouter();
    const { code, wordId, category, prevCategories } = useLocalSearchParams<{ code: string, wordId: string, category: string, prevCategories: string }>();
    const secretWord = CATEGORIES[Number(category)].pool.find((sw) => sw.id === wordId)
    const isImpostor = code.charAt(0) === 't' ? false : true;
    
    const nextPage = () => {
        if (code.length == 1) {
            router.push({ pathname: '/', params: { prevCategories: prevCategories } });
        }
        else {
            router.push({ pathname: '/curtain_page', params: { code: code.slice(1), wordId: wordId, category: category, prevCategories: prevCategories } })
        }
    };

    return (
        <View style={styles.main}>
            <CharacterCard
                word={secretWord?.word}
                context={secretWord?.context}
                impostor={isImpostor}
            >
            </CharacterCard>
            <Pressable
                onPress={nextPage}
                style={{padding: 20 , margin: 5}}
            >
                <Text style={styles.title}>Next</Text>
            </Pressable>
        </View>
    );
}