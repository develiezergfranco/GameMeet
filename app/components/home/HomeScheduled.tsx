import {
  StyleSheet,
  Image,
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from "react-native";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { useNavigation } from "@react-navigation/native";
import Svg, { Line } from "react-native-svg";

export const matchesScheduled = [
  {
    id: "1",
    image: require("@/assets/games/lol.png"),
    banner: require("@/assets/matchdetails/backgroundmatchdetails.png"),
    title: "Lendários",
    mode: "Ranqueada",
    titleGame: "League of Legends",
    description: "É hoje que vamos chegar ao challenger sem perder uma partida da md10",
    date: "Sex 18/06 às 21:00h",
    members: 3,
    matchDetail: [
      {
        id: "1",
        name: "Tiago Luchtenberg",
        status: "Disponível",
        image: require("@/assets/matchdetails/tiagoplayer.png"),
      },
      {
        id: "2",
        name: "Rodrigo Gonçalves",
        status: "Disponível",
        image: require("@/assets/matchdetails/rodrigo.png"),
      },
      {
        id: "3",
        name: "Diego Fernandes",
        status: "Disponível",
        image: require("@/assets/matchdetails/diego.png"),
      },
    ],
  },
  {
    id: "2",
    image: require("@/assets/games/yeah.png"),
    banner: require("@/assets/matchdetails/reddead.jpg"),
    title: "Yeah, boy",
    mode: "Diversão",
    titleGame: "Red Dead Redemption 2",
    description: "É hoje que vamos chegar andar a cavalo",
    date: "Qua 23/06 às 19:00h",
    members: 3,
    matchDetail: [
      {
        id: "1",
        name: "Carlos Henrique",
        status: "Ocupado",
        image: require("@/assets/matchdetails/tiagoplayer.png"),
      },
      {
        id: "2",
        name: "Jorge Aragão",
        status: "Ocupado",
        image: require("@/assets/matchdetails/rodrigo.png"),
      },
      {
        id: "3",
        name: "Babu",
        status: "Indisponível",
        image: require("@/assets/matchdetails/diego.png"),
      },
    ],
  },
  {
    id: "3",
    image: require("@/assets/games/cs.png"),
    banner: require("@/assets/games/csbanner.png"),
    title: "Rumo ao topo",
    mode: "1x1",
    titleGame: "Counter Strike: GO",
    description: "Hoje é dia de lvl 20 GC",
    date: "Dom 20/06 às 09:00h",
    members: 2,
    matchDetail: [
      {
        id: "1",
        name: "Carlos Henrique",
        status: "Ocupado",
        image: require("@/assets/matchdetails/tiagoplayer.png"),
      },
      {
        id: "2",
        name: "Jorge Aragão",
        status: "Ocupado",
        image: require("@/assets/matchdetails/rodrigo.png"),
      },
      {
        id: "3",
        name: "Babu",
        status: "Indisponível",
        image: require("@/assets/matchdetails/diego.png"),
      },
    ],
  },
  {
    id: "4",
    image: require("@/assets/games/apex.png"),
    banner: require("@/assets/games/apexbanner.png"),
    title: "Bora queimar tudo",
    mode: "ranqueada",
    titleGame: "Apex Legends",
    description: "Dia de incendiar alguns inimigos. ",
    date: "Dom 20/06 às 14:20h",
    members: 2,
    matchDetail: [
      {
        id: "1",
        name: "Carlos Henrique",
        status: "Ocupado",
        image: require("@/assets/matchdetails/tiagoplayer.png"),
      },
      {
        id: "2",
        name: "Jorge Aragão",
        status: "Ocupado",
        image: require("@/assets/matchdetails/rodrigo.png"),
      },
      {
        id: "3",
        name: "Babu",
        status: "Indisponível",
        image: require("@/assets/matchdetails/diego.png"),
      },
    ],
  },
  {
    id: "5",
    image: require("@/assets/games/valorant.png"),
    banner: require("@/assets/games/valorantbanner.png"),
    title: "Valorosos",
    mode: "Diversão",
    titleGame: "Valorant",
    description: "Dia de radiante ou nada.",
    date: "Dom 20/06 às 14:20h",
    members: 2,
    matchDetail: [
      {
        id: "1",
        name: "Carlos Henrique",
        status: "Ocupado",
        image: require("@/assets/matchdetails/tiagoplayer.png"),
      },
      {
        id: "2",
        name: "Jorge Aragão",
        status: "Ocupado",
        image: require("@/assets/matchdetails/rodrigo.png"),
      },
      {
        id: "3",
        name: "Babu",
        status: "Indisponível",
        image: require("@/assets/matchdetails/diego.png"),
      },
    ],
  },

];

function flatScheduled(item: any, navigation: any) {
  return (
    <TouchableOpacity onPress={() => navigation.navigate("MatchDetails", { matchInfos: item })}>
      <View style={styles.matchContentContainerLinexInfos}>
        <View style={styles.matchContent}>
          <Image style={styles.matchContentImage} source={item.image} />
          <View style={styles.matchContentInfo}>
            <View style={styles.matchContentInfoHeader}>
              <Text style={styles.matchContentInfoHeaderTitle}>
                {item.title}
              </Text>
              <Text style={styles.matchContentInfoHeaderMode}>{item.mode}</Text>
            </View>
            <Text style={styles.matchContentInfoGame}>{item.titleGame}</Text>
            <View style={styles.matchContentInfoBottom}>
              <View style={styles.matchContentInfoBottomCalendar}>
                <FontAwesome5 name="calendar" size={16} color="#E51C44" />
                <Text style={styles.matchContentInfoBottomCalendarDate}>
                  {item.date}
                </Text>
              </View>
              <View style={styles.matchContentInfoBottomMembers}>
                <FontAwesome5 name="user" size={16} color="#E51C44" />
                <Text style={styles.matchContentInfoBottomMembersCount}>
                  {item.members}
                </Text>
              </View>
            </View>
          </View>
        </View>
        <View>
          <Svg height={1} width={"100%"}>
            <Line
              x1="25%"
              y1="100%"
              x2="200%"
              y2="100%"
              stroke="#1D2766"
              strokeWidth="1"
            />
          </Svg>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export function HomeScheduled() {
  const navigation = useNavigation();
  return (
    <View style={styles.matchContainer}>
      <View style={styles.matchContainerHeader}>
        <Text style={styles.matchContainerHeaderTitle}>Partidas agendadas</Text>
        <Text style={styles.matchContainerHeaderTotal}>Total 6</Text>
      </View>
      <View style={{ flex: 1 }}>
        <FlatList style={{ flex: 1 }}
          contentContainerStyle={{ paddingBottom: 100, flexGrow: 1 }}
          showsVerticalScrollIndicator={false}
          data={matchesScheduled}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => flatScheduled(item, navigation)}
          ItemSeparatorComponent={() => <View style={{ height: 16 }} />}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  matchContainer: {
    flex: 1,
    flexDirection: "column",
    gap: 24,
  },
  matchContainerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  matchContainerHeaderTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#DDE3F0",
  },
  matchContainerHeaderTotal: {
    fontSize: 13,
    color: "#ABB1CC",
    fontWeight: "regular",
  },
  matchContent: {
    display: "flex",
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
    height: 69,
  },
  matchContentContainerLinexInfos: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  matchContentImage: {
    width: 64,
    height: 68,
    borderRadius: 8,
  },
  matchContentInfo: {
    flex: 1,
    flexDirection: "column",
    gap: 4,
  },
  matchContentInfoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  matchContentInfoHeaderTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#DDE3F0",
  },
  matchContentInfoHeaderMode: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#ABB1CC",
  },
  matchContentInfoGame: {
    fontSize: 13,
    color: "#ABB1CC",
  },
  matchContentInfoBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  matchContentInfoBottomCalendar: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
  },
  matchContentInfoBottomCalendarDate: {
    fontSize: 13,
    color: "#DDE3F0",
  },
  matchContentInfoBottomMembers: {
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
  },
  matchContentInfoBottomMembersCount: {
    fontSize: 13,
    fontWeight: "medium",
    color: "#DDE3F0",
  },
});
