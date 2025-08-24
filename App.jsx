import './global.css';
import LoginScreen from 'screens/LoginScreen';
import HomeScreen from 'screens/HomeScreen';
import AbsenSuccess from 'screens/AbsenSuccess';
import AbsenLocation from 'screens/AbsenLocation';
import { SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createStaticNavigation } from '@react-navigation/native';

const RootStack = createNativeStackNavigator({
  initialRouteName: 'Login',
  screens: {
    Home: {
      screen: HomeScreen,
      options: {
        headerShown: false
      }
    },
    Login: {
      screen: LoginScreen,
      options: {
        headerShown: false
      }
    },
    AbsenSuccess: {
      screen: AbsenSuccess,
      options: {
        headerShown: false
      }
    },
    AbsenLocation: {
      screen: AbsenLocation,
      options: {
        headerShown: false
      }
    },
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {

  return (
    <>
      <SafeAreaView className={'flex flex-1'}>
        <Navigation />
        <StatusBar style="light" />
      </SafeAreaView>
    </>
  );
}
