import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import PopupMenu, { PopupMenuOption } from "../components/PopupMenu";
import { CATEGORIES } from "../constants/characters_categories";

export default function Home() {
  const router = useRouter();
  const [innocents, setInnocents] = useState(2);
  const [impostors, setImpostors] = useState(1);
  const [menuVisible, setMenuVisible] = useState(false);
  const { prevCategories } = useLocalSearchParams<{ prevCategories?: string }>();

  let temp = CATEGORIES.map(() => false);

  if (prevCategories) {
    for (let i = 0; i < prevCategories.length;) {
      const index = Number(prevCategories.slice(i, i + 2));
      temp[index] = true;
      i = i + 2;
    }
  }
  else {
    temp = temp.map(() => true);
  }

  const [selectedCategories, setSelectedCategories] = useState(temp);

  const changeInnocents = (value: number) => {
    if (innocents + value >= 0) {
      setInnocents(innocents + value);
    }
  }

  const changeImpostors = (value: number) => {
    if (impostors + value >= 0) {
      setImpostors(impostors + value);
    }
  }

  const changeCategories = (index: number) => {
    setSelectedCategories(selectedCategories.map((c, i) => i === index ? !c : c));
  }

  const enableToString = (enableCategories: number[]) => {
    let actualCategories = "";
    console.log("ants: " +actualCategories);
    
    enableCategories.map((c) => { if (c < 10) { actualCategories += "0" } actualCategories += c });
    console.log("dsp: " +actualCategories);
    
    return actualCategories;
  }

  const startGame = () => {
    /*const randomCategoryId = selectedCategories[Math.floor(Math.random() * selectedCategories.length)];
    const pickableCategory = CATEGORIES.findIndex((c) => c.id === randomCategoryId);*/
    const enableCategories: number[] = [];
    selectedCategories.map((c, i) => { if (c === true) { enableCategories.push(i); } });

    // EL ARRAY ES SIMEPRE DE 11 PROBABLEMENTE SEAN NUMEROS Y VOIDS, MAP devuelve VOID cuando no hay return

    console.log(enableCategories.length);

    if (enableCategories.length === 0) {
      Alert.alert('Ninguna categoria seleccionada', 'Selecciona al menos una categoria para jugar');
      return;
    }

    const randomCategory = enableCategories[Math.floor(Math.random() * enableCategories.length)];
    const randomWord = Math.floor(Math.random() * CATEGORIES[randomCategory].size);
    const wordId = CATEGORIES[randomCategory].pool[randomWord].id;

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

    router.push({
      pathname: '/curtain_page',
      params: {
        code: randomCode, wordId: wordId, category: randomCategory,
        prevCategories: (enableCategories.length === selectedCategories.length) ? "" : enableToString(enableCategories)
      }
    })
  }

  const options: PopupMenuOption[] = CATEGORIES.map((c, i) => {
    const btn: PopupMenuOption = {
      label: c.id,
      color: selectedCategories[i] ? '#333' : '#a1a1a1',
      onPress: () => changeCategories(i),
    }
    return btn;
  });

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <View>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setMenuVisible(true)}
        >
          <Text style={styles.buttonText}>Open Menu</Text>
        </TouchableOpacity>

        <PopupMenu
          visible={menuVisible}
          onClose={() => setMenuVisible(false)}
          options={options}
        />
      </View>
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
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  menuButton: {
    backgroundColor: '#2563eb',
    padding: 15,
    borderRadius: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
})