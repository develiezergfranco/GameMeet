import { Text, View, StyleSheet, TouchableOpacity } from "react-native"
import { useNavigation } from "@react-navigation/native";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';

export function ButtonDiscordLogin ({style}:any) {
    const navigation = useNavigation();
    return (
        <View style={styles.matchDetailsButtonContainerAlign}>
            <TouchableOpacity style={styles.matchDetailsButton}
                onPress={() => navigation.navigate('Home')} >
                <View style={styles.matchDetailsButtonContainer}>
                    <View style={styles.matchDetailsButtonContainerDiscordIcone}>
                        <FontAwesome6 name="discord" size={24} color="#FFFFFF" />
                    </View>
                    <Text style={styles.matchDetailsButtonContainerDiscordText}>Entrar no servidor do Discord</Text>
                </View>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
matchDetailsButtonContainerAlign: {
        display: 'flex',
        alignItems: 'center',
    },
    matchDetailsButton: {
        borderRadius: 8,
        backgroundColor: '#E51C44',
        height: 56,
        width: 327,
    },
    matchDetailsButtonContainerDiscordIcone: {
        borderTopLeftRadius: 8,
        borderBottomLeftRadius: 8,
        height: 57,
        width: 56,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#991F36',
    },
    matchDetailsButtonContainerDiscordText: {
        paddingLeft: 30,
        fontSize: 15,
        fontWeight: 'medium',
        color: '#DDE3F0'
    },
    matchDetailsButtonContainer: {
        display: 'flex',
        flexDirection: 'row',
        height: 56,
        alignItems: 'center',
    },
})