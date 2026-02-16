import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from "@react-navigation/native";
import { Home } from './app/screens/Home';
import { Schedule } from './app/screens/Schedule';
import { RootStackParamList } from './app/routes/RouteServer';
import { MatchDetails } from './app/screens/MatchDetails';
import { LoginPage } from './app/screens/Login';
import { StatusBar } from 'react-native';

const Stack = createNativeStackNavigator <RootStackParamList>();

export default function App() {  
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Login" component={LoginPage} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="Schedule" component={Schedule} />
        <Stack.Screen name="MatchDetails" component={MatchDetails} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
