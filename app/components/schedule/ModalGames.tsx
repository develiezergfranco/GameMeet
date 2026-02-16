import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import { TouchableOpacity } from "react-native";
import {
  Modal,
  View,
  Pressable,
  Image,
  FlatList,
  StyleSheet,
  Text
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { matchesScheduled } from "../home/HomeScheduled";
import Svg, { Line } from 'react-native-svg'

type ModalGamesProps = {
  ModalVisible: boolean,
  setModalVisible: (arg0: any) => void,
  handleSelect: (arg0: any) => void
}

export function ModalGames(Props: ModalGamesProps) {
  const { ModalVisible, setModalVisible, handleSelect } = Props;

  return (
    <Modal 
      animationType="slide"
      transparent={true}
      visible={ModalVisible}
      onDismiss={() => setModalVisible(false)}
      onRequestClose={() => {
        setModalVisible(false);
      }}
    >
      <LinearGradient
        colors={["#0A1033", "#1D2766"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.modalContainer}
      >
        <FlatList
          data={matchesScheduled}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scheduleContentContainerControlStyle}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.scheduleContainerContentScroll}
              onPress={() => handleSelect(item)}
            >
              <View style={styles.scheduleMatchContentId}>
                <Image
                  style={styles.scheduleContentImage}
                  source={item.image}
                />
                <View style={styles.containterContainerIconTxt}>
                  <View style={styles.scheduleGameIdContainer}>
                    <Text style={styles.scheduleMatchContentInfoHeaderTitle}>
                      {item.title}
                    </Text>
                    <Text style={styles.scheduleMatchContentInfoTextGame}>
                      {item.titleGame}
                    </Text>
                  </View>
                  <FontAwesome5
                    name="chevron-right"
                    size={12}
                    color="white"
                  />
                </View>
              </View>
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => (
          
              <Svg height={24} width={'100%'} >
                <Line
                  x1='23%'
                  y1='50%'
                  x2='100%'
                  y2='50%'
                  stroke="#2E3A80"
                  strokeWidth="1"
                />
              </Svg>

          )}
        />
      </LinearGradient>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    width: "100%",
    padding: 24,
    paddingTop: 39,
    paddingBottom: 200,
    flexGrow: 1,
  },
  scheduleContentContainerControlStyle: {
    paddingBottom: 50,
  },
  scheduleContainerContentScroll: {
    maxWidth: "100%",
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
    fontWeight: "400",
    color: "#ABB1CC",
  },
  containterContainerIconTxt: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  scheduleContentImage: {
    width: 64,
    height: 68,
    borderRadius: 8,
  },
});
