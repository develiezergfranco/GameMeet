import { View, Text, Pressable, StyleSheet, Image, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../routes/RouteServer";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';


type NavigationProps = NativeStackNavigationProp<
  RootStackParamList,
  "HomeSelectServerModal"
>;

export function HomeSelectServerModal() {
  const navigation = useNavigation<NavigationProps>();

  const matchesScheduled = [
    {
      id: 1,
      image: require("@/assets/games/cs.png"),
      title: "Rumo ao topo",
      titleGame: "Counter Strike: Global Offensive",
    },
    {
      id: 2,
      image: require("@/assets/games/apex.png"),
      title: "Bora queimar tudo",
      titleGame: "Apex Legends",
    },
    {
      id: 3,
      image: require("@/assets/games/yeah.png"),
      title: "Yeah, Boy",
      titleGame: "Red Dead Redemption 2",
    },
    {
      id: 4,
      image: require("@/assets/games/valorant.png"),
      title: "Valorosos",
      titleGame: "Valorant",
    },
    {
      id: 5,
      image: require("@/assets/games/gta.png"),
      title: "Rolezão Monstro",
      titleGame: "Grand Thef Auto V",
    },
    {
      id: 6,
      image: require("@/assets/games/minecraft.png"),
      title: "Construtores",
      titleGame: "Minecraft",
    },
    {
      id: 7,
      image: require("@/assets/games/battlefield.png"),
      title: "Battle Insano",
      titleGame: "Battlefield 1",
    },
    {
      id: 8,
      image: require("@/assets/games/lol.png"),
      title: "Lendários",
      titleGame: "League of Legends",
    },
    {
      id: 9,
      image: require("@/assets/games/lol.png"),
      title: "Lendários",
      titleGame: "League of Legends",
    },
    {
      id: 10,
      image: require("@/assets/games/lol.png"),
      title: "Lendários",
      titleGame: "League of Legends",
    },
    {
      id: 11,
      image: require("@/assets/games/lol.png"),
      title: "Lendários",
      titleGame: "League of Legends",
    },
  ];

  function handleSelect(match: any) {
    navigation.navigate("Schedule", { match });
  }

  return (
    <View style={styles.overlay}>
      <View style={styles.modalContainer}>
        <ScrollView
          contentContainerStyle={styles.scheduleContentContainerControlStyle}
          showsVerticalScrollIndicator={false}
        >
          {matchesScheduled.map((match) => (
            <Pressable
              key={match.id}
              style={styles.scheduleContainerContentScroll}
              onPress={() => handleSelect(match)}
            >
              <View style={styles.scheduleGameContentScroll}>
                <View style={styles.scheduleMatchContentId}>
                  <Image
                    style={styles.scheduleContentImage}
                    source={match.image}
                  />
                  <View style={styles.containterContainerIconTxt}>
                    <View style={styles.scheduleGameIdContainer}>
                      <Text
                        style={styles.scheduleMatchContentInfoHeaderTitle}
                      >
                        {match.title}
                      </Text>
                      <Text
                        style={styles.scheduleMatchContentInfoTextGame}
                      >
                        {match.titleGame}
                      </Text>
                    </View>
                    <View>
                      <FontAwesome5 name="chevron-right" size={10} color="ABB1CC" />
                    </View>
                  </View>

                </View>
              </View>
            </Pressable>
            ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    width: '100%',
  },  
  modalContainer: {
    flex: 1,
    width: "100%",
    padding: 24,
    marginTop: 75,
    backgroundColor: '#1D2766',
  },  
  scheduleContainerControlStyle: {
    flex: 1,  
  }, 
  scheduleContentContainerControlStyle: {
    gap: 24,
    paddingBottom: 50,
  },
  scheduleContainerContentScroll: {
    maxWidth: '100%',
    backgroundColor: 'red',
  }, 
  scheduleGameContentScroll: {
  },
  scheduleMatchContentId: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,   
  },
  scheduleGameIdContainer: {
    height: 44,
  },
  scheduleMatchContentInfoHeaderTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ABB1CC",
  },
  scheduleMatchContentInfoTextGame: {
    fontSize: 13,
    fontWeight: 'regular',
    color: "#ABB1CC",
  },
  containterContainerIconTxt: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scheduleContentImage: {
    width: 64,
    height: 68,
    borderRadius: 8,
  },
});

