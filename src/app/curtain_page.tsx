import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, Text, View } from "react-native";
import { styles } from "../constants/theme";


export default function CurtainPage() {
    const router = useRouter();
    const { code, wordId, category, prevCategories } = useLocalSearchParams<{ code: string, wordId: string, category: string, prevCategories: string }>();

    return (
        <View style={styles.main}>
            <Image source={require("../../assets/images/icon.png")} style={styles.image} resizeMode="contain"></Image>
            <Pressable
                onPress={() => { router.push({ pathname: '/show_page', params: { code: code, wordId: wordId, category: category, prevCategories: prevCategories } }) }}
            >
                <Text style={styles.title}>Revelar</Text>
            </Pressable>
        </View>
    );
}