import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import { AboutStack } from './AppStack';
import CourseListScreen from './screens/CourseListScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" backgroundColor="#0D1326" />
      <Tab.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#17213E' },
          headerTintColor: '#E6ECFF',
          headerTitleStyle: { fontWeight: '700' },
          headerShadowVisible: false,
          sceneStyle: { backgroundColor: '#0D1326' },
          tabBarLabelPosition: 'below-icon',
          tabBarShowLabel: true,
          tabBarActiveTintColor: '#F2C97D',
          tabBarInactiveTintColor: '#A7B5D9',
          tabBarStyle: {
            backgroundColor: '#17213E',
            borderTopColor: 'rgba(242, 201, 125, 0.2)',
          },
        }}
      >
        <Tab.Screen
          name="Course List"
          component={CourseListScreen}
          options={{
            tabBarLabel: 'Sky Atlas',
            tabBarBadge: 4,
            tabBarBadgeStyle: {
              backgroundColor: '#F2C97D',
              color: '#0D1326',
              fontWeight: '800',
            },
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'planet' : 'planet-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tab.Screen
          name="About Stack"
          component={AboutStack}
          options={{
            headerShown: false,
            tabBarLabel: 'Field Guide',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'compass' : 'compass-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarLabel: 'Observer',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'person' : 'person-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            tabBarLabel: 'Optics',
            tabBarIcon: ({ color, size, focused }) => (
              <Ionicons
                name={focused ? 'settings' : 'settings-outline'}
                size={size}
                color={color}
              />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}