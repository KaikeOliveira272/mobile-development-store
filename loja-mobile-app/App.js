import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider, useSelector } from 'react-redux';
import { store } from './src/store';

// Importação das Telas
import LoginScreen from './src/screens/LoginScreen';
import ProductsScreen from './src/screens/ProductsScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';

// Importação do Componente de Logout
import LogoutButton from './src/components/LogoutButton';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// --- Navegação por Abas (Masculino / Feminino) ---
function TabNavigator() {
  return (
    <Tab.Navigator 
      screenOptions={{ 
        headerShown: true,
        // Inserindo o botão de logout no canto superior direito de todas as abas
        headerRight: () => <LogoutButton />,
        tabBarActiveTintColor: '#2ecc71',
        tabBarInactiveTintColor: 'gray',
      }}
    >
      <Tab.Screen 
        name="Masculino" 
        component={ProductsScreen} 
        initialParams={{ gender: 'mens' }} 
      />
      <Tab.Screen 
        name="Feminino" 
        component={ProductsScreen} 
        initialParams={{ gender: 'womens' }} 
      />
    </Tab.Navigator>
  );
}

// --- Fluxo de Navegação Principal ---
function RootNavigation() {
  // Acessa o estado global do Redux para verificar se o usuário está logado
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Stack.Navigator>
      {!isAuthenticated ? (
        // Se NÃO estiver autenticado, exibe apenas a tela de Login
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }} 
        />
      ) : (
        // Se estiver autenticado, libera o acesso ao App
        <>
          <Stack.Screen 
            name="Home" 
            component={TabNavigator} 
            options={{ headerShown: false }} 
          />
          <Stack.Screen 
            name="Details" 
            component={ProductDetailScreen} 
            options={{ 
              title: 'Detalhes do Produto',
              headerBackTitleVisible: false 
            }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

// --- Componente Raiz ---
export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <RootNavigation />
      </NavigationContainer>
    </Provider>
  );
}
