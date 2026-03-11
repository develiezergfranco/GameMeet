import { Text, View, StyleSheet, Image, TouchableOpacity, FlatList } from "react-native"
import { useNavigation } from "@react-navigation/native";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Svg, { Line } from 'react-native-svg'
import { ButtonDiscordLogin } from "../components/schedule/buttonlogin";
import { SafeAreaView } from "react-native-safe-area-context";

function renderPlayer(item: any) {
    return (
        <View style={styles.lineDivisionPlayersStatus}>
            <View style={styles.matchDetailsPlayersStatus}>
                <Image source={item.image} />
                <View style={styles.matchDetailsPlayersStatusIntime}>
                    <Text style={styles.matchDetailsPlayersStatusName}>
                        {item.name}
                    </Text>
                    <View style={styles.matchDetailsPlayersStatusIcon}>
                        <FontAwesome6 style={styles.matchDetailsPlayersStatusIconColor} name="circle" size={8} color="#32BD50" />
                        <Text style={styles.matchDetailsPlayersStatusNow}>
                            {item.status}
                        </Text>
                    </View>
                </View>
            </View>
            <View >
                <Svg height={20} width={'100%'}>
                    <Line
                        x1='23%'
                        y1='50%'
                        x2='100%'
                        y2='50%'
                        stroke="#1D2766"
                        strokeWidth='1' />
                </Svg>
            </View>
        </View>
    );
};

export function MatchDetails({ route }: any) {

    const matchInfos = route?.params?.matchInfos

    const navigation = useNavigation();
    return (<View style={styles.bodyMatchDetails} >
        <View style={styles.boxMatchHeader}>
            <View style={styles.contentMatchHeader}>
                <TouchableOpacity
                    onPress={() => navigation.navigate('Home')} >
                    <FontAwesome6 name="arrow-left" size={24} color="#ABB1CC" />
                </TouchableOpacity>
                <Text style={styles.textMatchHeader}>{matchInfos.title || 'Lendários'}</Text>
                <FontAwesome6 style={styles.iconHeadShare} name="share-nodes" size={24} color="black" />
            </View>
        </View>
        <View style={styles.backgroundMatchDetails}>
            <Image
                style={styles.imageMatchHeader}
                source={matchInfos.banner}
            />
            <View style={styles.backgroundMatchDetailsgradient}></View>
            <View style={styles.backgroundMatchDetailsTxt}>
                <Text style={styles.backgroundMatchDetailsTxtTitle}>{matchInfos.titleGame || 'League of Legends'}</Text>
                <Text style={styles.backgroundMatchDetailsTxtDescription}>{matchInfos.description || 'É hoje que vamos chegar ao challenger sem perder uma partida da md10'}</Text>
            </View>
        </View>
        <View style={styles.matchDetailsPlayersStatusContainer}>
            <View style={styles.matchDetailsAccountConteiner}>
                <Text style={styles.matchDetailsPlayers}>Jogadores</Text>
                <Text style={styles.matchDetailsNumberPlayers}>Total {matchInfos.members || '3'}</Text>
            </View>

            <View style={{ flex: 1 }}>
                <FlatList
                    style={{ flex: 1 }}
                    contentContainerStyle={{ paddingBottom: 120, flexGrow: 1 }}
                    showsVerticalScrollIndicator={false}
                    data={matchInfos.matchDetail}
                    keyExtractor={(item) => String(item.id)}
                    renderItem={({ item }) => renderPlayer(item)}
                    ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
                />
            </View>
            <SafeAreaView edges={["bottom"]} style={styles.buttonDiscordLogin}>
                <ButtonDiscordLogin />
            </SafeAreaView>
        </View>
    </View>
    )
}

const styles = StyleSheet.create({
    bodyMatchDetails: {
        flex: 1,
        backgroundColor: '#0E1647',
    },
    boxMatchHeader: {
        width: '100%',
        height: 104,
        padding: 20,
    },
    buttonDiscordLogin: {
        paddingVertical: 40,
    },
    contentMatchHeader: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        height: 58,
        alignItems: 'flex-end',
    },
    textMatchHeader: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ABB1CC',
    },
    iconHeadShare: {
        color: '#E51C44',
    },
    backgroundMatchDetails: {
        position: 'relative',
        height: 234,
        maxHeight: '100%',
    },
    imageMatchHeader: {
        width: '100%',
        zIndex: 0,
        position: 'absolute',
        height: 234,
    },
    backgroundMatchDetailsTxt: {
        position: 'absolute',
        zIndex: 2,
        bottom: 24,
        left: 24,
        paddingRight: 40,
    },
    backgroundMatchDetailsgradient: {
        zIndex: 1,
        backgroundColor: 'black',
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: '100%',
        height: '100%',
        opacity: 0.5,
    },
    backgroundMatchDetailsTxtTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#DDE3F0',
    },
    backgroundMatchDetailsTxtDescription: {
        fontSize: 13,
        fontWeight: 'regular',
        color: '#ABB1CC',
    },
    matchDetailsAccountConteiner: {
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 24,
        paddingHorizontal: 24,
        paddingBottom: 24,
    },
    matchDetailsPlayers: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ABB1CC',
    },
    matchDetailsNumberPlayers: {
        fontSize: 13,
        fontWeight: 'regular',
        color: '#ABB1CC',
    },
    matchDetailsPlayersStatus: {
        height: 48,
        display: 'flex',
        flexDirection: 'row',
        paddingLeft: 24,
    },
    matchDetailsPlayersStatusIntime: {
        paddingLeft: 16,
        gap: 4,
        alignSelf: 'center',
    },
    matchDetailsPlayersStatusIcon: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    matchDetailsPlayersStatusIconColor: {
        backgroundColor: 'green',
        borderRadius: 8,
    },
    matchDetailsPlayersStatusName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#ABB1CC'
    },
    matchDetailsPlayersStatusNow: {
        fontSize: 13,
        fontWeight: 'regular',
        color: '#ABB1CC'
    },

    matchDetailsPlayersStatusContainer: {
        flex: 1,

    },
    lineDivisionPlayersStatus: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
    }
})