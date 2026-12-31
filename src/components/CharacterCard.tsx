import { Text, View } from "react-native";
import { styles } from "../constants/theme";

export type CharacterCardProps = {
    word?: string,
    context?: string,
    impostor?: boolean,
}

export default function CharacterCard({ word, context, impostor }: CharacterCardProps) {
    return (
        <View style={styles.board}>
            <Text style={styles.subtitle}>{impostor ? "El personaje es" : "Te tocó ser..."}</Text>
            <Text style={styles.title}>{impostor ? word : "Impostor"}</Text>
            <Text style={styles.subtitle}>{impostor ? context : ""}</Text>
        </View>
    );
}