import { useLocalSearchParams, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";
import CharacterCard from "../components/CharacterCard";
import { CATEGORIES } from "../constants/characters_categories";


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
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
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


const styles = StyleSheet.create({
    board: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20, gap: 22 },
    title: { fontSize: 30, fontWeight: '700', color: '#1B2430', textAlign: 'center' },
    subtitle: { fontSize: 22, fontWeight: '700', color: '#5B6675', textAlign: 'center' },
})