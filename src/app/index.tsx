import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Pressable, Text, View } from "react-native";
import { WORDSAMOUNT, SECRETWORDS } from "../constants/characters";

export default function Home() {
  const router = useRouter();

  const [innocents, setInnocents] = useState(2);
  const [impostors, setImpostors] = useState(1);

  const changeInnocents = (value: number) => {
    if (innocents + value >= 0) {
      setInnocents(innocents + value)
    }
  }

  const changeImpostors = (value: number) => {
    if (impostors + value >= 0) {
      setImpostors(impostors + value)
    }
  }

  const startGame = () => {
    const random = Math.floor(Math.random() * WORDSAMOUNT);
    const wordId = SECRETWORDS[random].id;

    let randomCode = '';
    let f = innocents, t = impostors;
    for (; (f + t) > 0;) {
      const r = Math.floor(Math.random() * (f + t));
      if (r < f) {
        if (f > 0) {
          randomCode += 'f';
          f--;
        }
        else {
          randomCode += 't';
          t--;
        }
      }
      else {
        if (t > 0) {
          randomCode += 't';
          t--;
        }
        else {
          randomCode += 'f';
          f--;
        }
      }
    }

    router.push({ pathname: '/curtain_page', params: { code: randomCode, wordId: wordId } })
  }

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={styles.title}>PROYECTO IMPOSTOR</Text>
      <Text style={styles.subtitle}>Cantidad de Inocentes</Text>
      <View style={styles.counter}>
        <Pressable onPress={() => changeInnocents(-1)}><Text style={styles.button}>{'<'}</Text></Pressable>
        <Text style={styles.button}>{innocents}</Text>
        <Pressable onPress={() => { changeInnocents(1) }}><Text style={styles.button}>{'>'}</Text></Pressable>
      </View>
      <Text style={styles.subtitle}>Cantidad de Impostores</Text>
      <View style={styles.counter}>
        <Pressable onPress={() => changeImpostors(-1)}><Text style={styles.button}>{'<'}</Text></Pressable>
        <Text style={styles.button}>{impostors}</Text>
        <Pressable onPress={() => { changeImpostors(1) }}><Text style={styles.button}>{'>'}</Text></Pressable>
      </View>
      <Pressable
        onPress={startGame}
      >
        <Text style={styles.subtitle}>Iniciar</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  board: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20, gap: 22 },
  title: { fontSize: 30, fontWeight: '700', color: '#1B2430', textAlign: 'center' },
  subtitle: { fontSize: 22, fontWeight: '700', color: '#5B6675', textAlign: 'center' },
  button: { fontSize: 40, padding: 10 },
  counter: { backgroundColor: '#b9b9b9', padding: 12, flexDirection: 'row' },
})