import { Text, View, StyleSheet, Pressable, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { StatusBar } from "expo-status-bar";

export function HomeHeader() {
  const navigation = useNavigation();
  return (
    <View style={styles.HomeHeader}>
         <StatusBar style="light" backgroundColor="#0E1647" />
      <View style={styles.containerHome}>
        <Image
          style={styles.headerHomeLeftImage}
          source={require("@/assets/avatar.png")}
        />
      </View>
      <View style={styles.headerHomeLeft}>
        <View style={styles.headerHomeLeftTexts}>
          <Text style={styles.headerHomeLeftTextOne}>Olá, Tiago</Text>
          <Text style={styles.headerHomeLeftTextTwo}>Hoje é dia de vitória
          </Text>
        </View>
      </View>
      <Pressable onPress={() => navigation.navigate("Schedule")}>
        <View style={styles.homeHeaderButton}>

          <View style={styles.headerHomeRigth}>
            <FontAwesome6 name="plus" size={24} color="#DDE3F0" />
          </View>
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  HomeHeader: {
    flexDirection: "row",
    alignItems: "center",
  },
  headerHomeLeft: {
    flex: 1,
    height: '100%',
    width: 124,
  },
  headerHomeLeftTexts: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 2,
  },
  headerHomeLeftTextOne: {
    fontSize: 24,
    color: "#DDE3F0",
  },
  headerHomeLeftTextTwo: {
    fontSize: 13,
    color: "#ABB1CC",
  },
  headerHomeRigth: {
    backgroundColor: "#E51C44",
    borderRadius: 8,
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  headerHomeLeftImage: {
    width: 48,
    height: 48,
    borderRadius: 8,
  },
  containerHome: {
    paddingRight: 20,
  },
  homeHeaderButton: {
    display: 'flex',
    justifyContent: "flex-end"
  }
});
