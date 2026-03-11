import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TextInput,
  Modal,
} from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { HomeModes } from "../components/home/HomeModes";
import { Input } from "../components/home/input";
import { Button } from "../components/home/button";
import { useState, useEffect } from "react";
import { RouteProp, useRoute } from "@react-navigation/native";
import { RootStackParamList } from "@/app/routes/RouteServer";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ModalGames } from "../components/schedule/ModalGames";
import { StatusBar } from "expo-status-bar";
import { LinearGradient } from "expo-linear-gradient";


type NavigationProps = NativeStackNavigationProp<
  RootStackParamList,
  "Schedule"
>;

type ScheduleRouteProp = RouteProp<RootStackParamList, "Schedule">;

export function Schedule() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  const formatTime = (value: string) => {
    let cleaned = value.replace(/\D/g, "").slice(0, 4);
    let hours = cleaned.slice(0, 2);
    let minutes = cleaned.slice(2, 4);
    if (Number(hours) > 23) hours = "23";
    if (Number(minutes) > 59) minutes = "59";
    if (cleaned.length <= 2) return hours;
    return `${hours}:${minutes}`;
  };
  const formatDate = (value: string) => {
    let cleaned = value.replace(/\D/g, "").slice(0, 4);
    let day = cleaned.slice(0, 2);
    let month = cleaned.slice(2, 4);
    if (Number(day) > 31) day = "31";
    if (Number(month) > 12) month = "12";
    if (cleaned.length <= 2) return day;
    return `${day}/${month}`;
  };
  const route = useRoute<ScheduleRouteProp>();
  const navigation = useNavigation<NavigationProps>();
  const [modoEscolhido, setModoEscolhido] = useState<string | null>('ranked');
  const [servidorSelecionado, setServidorSelecionado] = useState<any>(null);

  const [ModalVisible, setModalVisible] = useState(false);

  function handleSelect(match: any) {
    setServidorSelecionado(match)
    setModalVisible(false)
  }

  return (
    <SafeAreaView edges={["top"]} style={styles.containerHomeScrollView}>
      <StatusBar style="light" backgroundColor="#171F52" />
      <View style={styles.containerHome}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.select({ ios: "padding", android: "height" })}
          keyboardVerticalOffset={75}
        >
          <ScrollView
            style={styles.containerHomeScrollView}
            keyboardShouldPersistTaps="handled"
            showsHorizontalScrollIndicator={false}
          >
            <View style={styles.scheduleHeader}>
              <Pressable
                style={styles.backButton}
                onPress={() => navigation.navigate("Home")}
              >
                <AntDesign name="arrow-left" size={24} color="#ABB1CC" />
              </Pressable>
              <Text style={styles.scheduleTitle}>Agendar Partida</Text>
            </View>
            <View style={styles.viewGap32Content}>
              <View style={styles.headerModesContainer}>
                <Text style={styles.headerModesTitle}> Categoria</Text>
                <HomeModes
                  style={styles.headerModesEdit}
                  selectable
                  selectedMode={modoEscolhido}
                  onSelectMode={setModoEscolhido}
                />
              </View>
              <Pressable
                style={styles.serverMatchContainer2}
                onPress={() => setModalVisible(true)}
              >
                <Image
                  source={
                    servidorSelecionado
                      ? servidorSelecionado.image
                      : require("@/assets/schedule/rectangle.png")
                  }
                  style={styles.serverImage}
                  resizeMode="cover"
                />
                <View style={styles.serverMatchContainerTxt}>
                  <View style={styles.serverTextContainer}>
                    <Text style={styles.serverTitle}>
                      {servidorSelecionado
                        ? servidorSelecionado.title
                        : "Selecione um servidor"}
                    </Text>
                    {servidorSelecionado && (
                      <Text style={styles.serverSubtitle}>
                        {servidorSelecionado.titleGame}
                      </Text>
                    )}
                  </View>
                  <AntDesign name="right" size={10} color="#ABB1CC" />
                </View>
              </Pressable>
            </View>
            <View style={styles.viewGap28Content}>
              <View style={styles.inputsContainer}>
                <View style={styles.inputsContainerColumn}>
                  <Text style={styles.inputsContainerColumnTxt}>
                    {" "}
                    Dia e mês
                  </Text>
                  <TextInput
                    value={date}
                    onChangeText={(text) => setDate(formatDate(text))}
                    keyboardType="number-pad"
                    maxLength={5}
                    placeholder="dd/mm"
                    placeholderTextColor="#ABB1CC"
                    style={styles.placeholderInput}
                  />
                </View>
                <View style={styles.inputsContainerColumn}>
                  <Text style={styles.inputsContainerColumnTxt}> Horário </Text>
                  <TextInput
                    value={time}
                    onChangeText={(text) => setTime(formatTime(text))}
                    keyboardType="number-pad"
                    maxLength={5}
                    placeholder="dd/mm"
                    placeholderTextColor="#ABB1CC"
                    style={styles.placeholderInput}
                  />
                </View>
              </View>
              <View style={styles.footBoxConteiner}>
                <View style={styles.footBoxConteinerTxt}>
                  <Text style={styles.footBoxTxt1}>Descrição</Text>
                  <Text style={styles.footBoxTxt2}>Max 100 caracteres</Text>
                </View>
                <Input keyboardType="default" style={styles.footBoxInput} />
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
        <SafeAreaView edges={["bottom"]} style={styles.footerAreaView}>
          <Button style={styles.buttonSchedule} label="Agendar" />
        </SafeAreaView>
        <ModalGames
          ModalVisible={ModalVisible}
          setModalVisible={setModalVisible}
          handleSelect={handleSelect}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  containerHome: {
    flex: 1,
    backgroundColor: "#0E1647",
  },
  footerAreaView: {
    paddingHorizontal: 24,
  },
  containerHomeScrollView: {
    flexGrow: 1,
    paddingBottom: 50,
    backgroundColor: "#0E1647",
  },
  viewGap32Content: {
    marginTop: 32,
    paddingHorizontal: 24,
    gap: 32,
  },
  scheduleHeader: {
    flexDirection: "row",
    alignItems: "center",
    height: 58,
    paddingHorizontal: 24,
    backgroundColor: "#171F52",
  },
  titleContainer: {
    flex: 1,
    alignItems: "center",
  },
  scheduleTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ABB1CC",
  },
  backButton: {
    width: 101,
    alignItems: "flex-start",
  },
  headerModesEdit: {
    paddingTop: 12,
  },
  headerModesContainer: {
    display: "flex",
    justifyContent: "space-between",
  },
  headerModesTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#DDE3F0",
  },
  serverMatchContainer2: {
    flexDirection: "row",
    alignItems: "center",
    height: 68,
    width: "100%",
    borderRadius: 8,
    borderColor: "#1D2766",
    borderWidth: 1,
  },
  serverMatchContainerTxt: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 35,
  },
  inputsContainer: {
    width: "100%",
    height: 83,
    flexDirection: "row",
    gap: 15,
  },
  inputsContainerColumn: {
    flex: 1,
    gap: 12,
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  inputsContainerColumnTxt: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#DDE3F0",
  },
  placeholderInput: {
    fontSize: 13,
    fontWeight: "regular",
    color: "#ABB1CC",
    backgroundColor: "#171F52",
    height: 48,
    borderWidth: 1,
    maxWidth: "100%",
    borderRadius: 8,
    paddingLeft: 16,
    borderColor: "#243189",
  },
  footBoxConteiner: {
    height: 130,
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  footBoxConteinerTxt: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  footBoxTxt1: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#DDE3F0",
  },
  footBoxTxt2: {
    fontSize: 13,
    fontWeight: "regular",
    color: "#ABB1CC",
  },
  footBoxInput: {
    height: 95,
    width: "100%",
    backgroundColor: "#171F52",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#243189",
    fontSize: 13,
    fontWeight: "regular",
    color: "#DDE3F0",
    textAlignVertical: "top",
    padding: 12,
  },
  viewGap28Content: {
    display: "flex",
    flexDirection: "column",
    gap: 28,
    padding: 24,
  },
  buttonSchedule: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#E51C44",
    height: 56,
    maxWidth: "100%",
    borderRadius: 8,
  },
  serverImage: {
    width: 64,
    height: 68,
  },
  serverTextContainer: {
    flex: 1,
    justifyContent: "center",
  },
  serverTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#DDE3F0",
  },
  serverSubtitle: {
    fontSize: 13,
    fontWeight: "regular",
    color: "#ABB1CC",
  },
});
