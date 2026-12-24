import { StyleSheet, View, Text } from "react-native";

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


const styles = StyleSheet.create({
    board: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20, gap: 22 },
    title: { fontSize: 30, fontWeight: '700', color: '#1B2430', textAlign: 'center' },
    subtitle: { fontSize: 22, fontWeight: '700', color: '#5B6675', textAlign: 'center' },
})