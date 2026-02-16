import { StyleSheet, View, Image } from 'react-native';
import { HomeHeader } from '../components/home/HomeHeader';
import { HomeModes } from '../components/home/HomeModes';
import { HomeScheduled } from '../components/home/HomeScheduled';
import { MatchDetails } from './MatchDetails';

export function Home() {
    return (
        <View style={styles.containerHome}>
            <HomeHeader />
            <HomeModes />
            <HomeScheduled />
        </View>
    )
}

const styles = StyleSheet.create({
    containerHome: {
        paddingHorizontal: 24,
        gap: 40,
        flex: 1,
        backgroundColor: '#0E1647',
        paddingTop: 56,
    },
})