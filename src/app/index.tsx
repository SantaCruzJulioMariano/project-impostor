import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TouchableOpacity, View } from "react-native";
import PopupMenu, { PopupMenuOption } from "../components/PopupMenu";
import { CATEGORIES } from "../constants/characters_categories";
import { styles } from "../constants/theme";

export default function Home() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");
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
      setErrorMessage("");
    }
  }

  const changeImpostors = (value: number) => {
    if (impostors + value >= 0) {
      setImpostors(impostors + value);
      setErrorMessage("");
    }
  }

  const changeCategories = (index: number) => {
    setSelectedCategories(selectedCategories.map((c, i) => i === index ? !c : c));
    setErrorMessage("");
  }

  const enableToString = (enableCategories: number[]) => {
    let actualCategories = "";
    console.log("ants: " + actualCategories);

    enableCategories.map((c) => { if (c < 10) { actualCategories += "0" } actualCategories += c });
    console.log("dsp: " + actualCategories);

    return actualCategories;
  }

  const startGame = () => {
    if (innocents+impostors <= 2){
      Alert.alert('Cantidad de jugadores insuficiente', 'Asegurate de seleccionar al menos 3 jugadores');
      setErrorMessage("Cantidad de jugadores insuficiente");
      return;
    }

    const enableCategories: number[] = [];
    selectedCategories.map((c, i) => { if (c === true) { enableCategories.push(i); } });

    console.log(enableCategories.length);

    if (enableCategories.length === 0) {
      setErrorMessage('Ninguna categoria seleccionada');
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
      color: selectedCategories[i] ? "#631eb2" : "#a1a1a1",
      onPress: () => changeCategories(i),
    }
    return btn;
  });

  return (
    <View style={styles.main}>
      <View>
        <TouchableOpacity
          style={styles.menuButton}
          onPress={() => setMenuVisible(true)}
        >
          <Text style={styles.buttonText}>Choose Categories</Text>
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
        style={{padding: 20 , margin: 5, borderWidth: 2, borderRadius: 10,
          borderStyle: 'dotted', borderColor: errorMessage!="" ? '#7F006E' : "rgba(0,0,0,0)"}}
        onPress={startGame}
      >
        <Text style={styles.title}>Iniciar</Text>
      </Pressable>
      <Text style={styles.error}>{errorMessage}</Text>
    </View>
  );
}