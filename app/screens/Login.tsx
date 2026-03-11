import { View, StyleSheet, Text, Image, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";

export function LoginPage() {
  const navigation = useNavigation();
  return (
    <LinearGradient
      colors={['#0A1033', '#0E1647']}
      start={{ x: 1.0, y: 0.5 }}
      end={{ x: 0.0, y: 0.5 }}
      style={styles.gradient}
    >
      <StatusBar style="light" backgroundColor="#0E1647" />
      <SafeAreaView style={styles.loginContainerBackground}>
        <View style={styles.loginImagesContainer}>
          <View style={styles.imageFrontLoginPage}>
            <Image style={styles.imageFrontLoginPageImage} source={require("@/assets/loginpage/lee.png")} />
          </View>
          <View style={styles.imageBackLoginPage}>
            <Image style={styles.imageBackLoginPageImage} source={require("@/assets/loginpage/leeback.png")} />
          </View>
        </View>
        <View style={styles.loginContainerInfo}>
          <View style={styles.logintxtContainerView}>
            <View style={styles.loginTxtContainerAll}>
              <Text style={styles.loginTxtContainer}>Conecte-se</Text>
              <Text style={styles.loginTxtContainer}>e organize suas</Text>
              <Text style={styles.loginTxtContainer}>jogatinas</Text>
            </View>
            <Text style={styles.loginGroupTxtContainer}>
              Crie grupos para jogar seus games favoritos com seus amigos
            </Text>
          </View>
          <TouchableOpacity
            style={styles.matchDetailsButton}
            onPress={() => navigation.navigate("Home")}
          >
            <View style={styles.matchDetailsButtonContainer}>
              <View style={styles.matchDetailsButtonContainerDiscordIcone}>
                <FontAwesome6 name="discord" size={18} color="#FFFFFF" />
              </View>
              <View style={styles.matchDetailsButtonContainerDiscordItens}>
                <Text style={styles.matchDetailsButtonContainerDiscordText}>
                  Entrar com Discord
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  loginContainerBackground: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  loginImagesContainer: {
    paddingTop: 26,
  },
  imageFrontLoginPage: {
    paddingTop: 25,
    height: 500,
    width: "100%",
    position: "absolute",
    zIndex: 1,
  },
  imageFrontLoginPageImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover'
  },
  imageBackLoginPage: {
    position: "relative",
    height: 359,
    width: '100%',
  },
  imageBackLoginPageImage: {
    width: '100%'
  },
  loginContainerInfo: {
    position: "absolute",
    width: '100%',
    flexDirection: "column",
    gap: 48,
    alignItems: "center",
    justifyContent: "center",
    bottom: 64,
    left: 0,
    zIndex: 2,
  },
  logintxtContainerView: {
    flexDirection: "column",
    gap: 16,
    width: "100%",
    justifyContent: "center",
    alignItems: "center",

  },
  loginTxtContainerAll: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  loginTxtContainer: {
    fontSize: 40,
    height: "auto",
    fontWeight: "bold",
    color: "#DDE3F0",
    zIndex: 2,
  },
  loginGroupTxtContainer: {
    fontSize: 15,
    fontWeight: "regular",
    color: "#DDE3F0",
    height: "auto",
    width: 247,
    zIndex: 1,
    textAlign: "center",
  },
  matchDetailsButton: {
    borderRadius: 8,
    height: 56,
    width: 274,
    backgroundColor: "#E51C44",
  },
  matchDetailsButtonContainerAlign: {
    display: "flex",
    alignItems: "center",
  },
  matchDetailsButtonContainerDiscordIcone: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    height: "100%",
    width: 56,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#991F36",
  },
  matchDetailsButtonContainerDiscordText: {
    display: "flex",
    fontSize: 15,
    fontWeight: "medium",
    color: "#DDE3F0",
  },
  matchDetailsButtonContainer: {
    display: "flex",
    flexDirection: "row",
    height: 56,
    alignItems: "center",
  },
  matchDetailsButtonContainerDiscordItens: {
    width: 218,
    paddingHorizontal: 40,
  },
});
