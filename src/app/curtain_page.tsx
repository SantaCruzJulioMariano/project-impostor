import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";


export default function CurtainPage() {
    const router = useRouter();
    const { code , wordId, category,prevCategories } = useLocalSearchParams<{ code: string, wordId: string, category: string, prevCategories: string }>();
    
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Image source={require("../../assets/images/icon.png")} style={styles.image} resizeMode="contain"></Image>
            <Pressable
                onPress={() => {router.push({ pathname: '/show_page', params: { code: code, wordId: wordId, category: category, prevCategories: prevCategories } })}}
            >
                <Text style={styles.title}>Revelar</Text>
            </Pressable>
        </View>
    );
}


const styles = StyleSheet.create({
    board: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20, gap: 22 },
    title: { fontSize: 30, fontWeight: '700', color: '#1B2430', textAlign: 'center' },
    subtitle: { fontSize: 22, fontWeight: '700', color: '#5B6675', textAlign: 'center' },
    image: { width: 200, height: 200, }
})