import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from '@/navigation/navigation';
import { NavigationContainer } from '@react-navigation/native';
import { HomeScreen } from '@/features/tarefa/home/HomeScreen';
import { DetalhesTarefaScreen } from '@/features/tarefa/detalhes/DetalhesTarefaScreen';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { ConcluidasScreen } from '@/features/tarefa/concluidas/ConcluidasScreen';
import { ResumoScreen } from '@/features/tarefa/resumo/ResumoScreen';
import { AjustesScreen } from '@/features/tarefa/ajustes/AjustesScreen';


const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function MainTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#161616',
          borderTopColor: '#2C2C2C',
          height: 60 + insets.bottom, // Soma a altura da barra nativa do aparelho
          paddingBottom: insets.bottom > 0 ? insets.bottom : 8, // Empurra os ícones para cima
          paddingTop: 6,
        },
        tabBarActiveTintColor: '#B68328',
        tabBarInactiveTintColor: '#888',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = 'list';

          if (route.name === 'Tarefas') {
            iconName = focused ? 'checkbox' : 'checkbox-outline';
          } else if (route.name === 'Concluidas') {
            iconName = focused ? 'checkmark-done-circle' : 'checkmark-done-circle-outline';
          } else if (route.name === 'Resumo') {
            iconName = focused ? 'stats-chart' : 'stats-chart-outline';
          } else if (route.name === 'Ajustes') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Tarefas" component={HomeScreen} />
      <Tab.Screen name="Concluidas" component={ConcluidasScreen} options={{ title: 'Concluídas' }} />
      <Tab.Screen name="Resumo" component={ResumoScreen} />
      <Tab.Screen name="Ajustes" component={AjustesScreen} />
    </Tab.Navigator>
  );
}


export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style='light' />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false, //Oculta o cabeçalho padrão para usarmos o nosso layout
            animation: 'slide_from_right' //Transição nativa fluida
          }}>

          <Stack.Screen name='MainTabs' component={MainTabs} />
          <Stack.Screen name='DetalhesTarefa' component={DetalhesTarefaScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
};