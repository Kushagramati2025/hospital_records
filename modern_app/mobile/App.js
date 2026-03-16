import React, { useState, createContext, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

// --- Screens ---
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';

// Patients Stack
import PatientsScreen from './screens/PatientsScreen';
import AddPatientScreen from './screens/AddPatientScreen';

// Admitting Stack
import AdmitScreen from './screens/AdmitScreen';
import AddAdmitScreen from './screens/AddAdmitScreen';

// Discharge Stack
import DischargeScreen from './screens/DischargeScreen';
import AddDischargeScreen from './screens/AddDischargeScreen';

// More Stack
import MoreScreen from './screens/MoreScreen';
import RoomsScreen from './screens/RoomsScreen';
import PhysiciansScreen from './screens/PhysiciansScreen';
import ReportsScreen from './screens/ReportsScreen';
import NewbornScreen from './screens/NewbornScreen';
import AddNewbornScreen from './screens/AddNewbornScreen';
import DiagnosisScreen from './screens/DiagnosisScreen';
import BillingScreen from './screens/BillingScreen';
import AuditLogsScreen from './screens/AuditLogsScreen';
import ManageUsersScreen from './screens/ManageUsersScreen';

export const UserContext = createContext(null);

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const NAV_OPTS = {
  headerStyle: { backgroundColor: '#0f172a' },
  headerTintColor: '#fff',
  headerTitleStyle: { fontWeight: 'bold' },
};

function PatientsStack() {
  const Stack2 = createNativeStackNavigator();
  return (
    <Stack2.Navigator screenOptions={NAV_OPTS}>
      <Stack2.Screen name="PatientsList" component={PatientsScreen} options={{ title: 'Patients' }} />
      <Stack2.Screen name="AddPatient" component={AddPatientScreen} options={{ title: 'Register Patient' }} />
    </Stack2.Navigator>
  );
}

function AdmitStack() {
  const Stack2 = createNativeStackNavigator();
  return (
    <Stack2.Navigator screenOptions={NAV_OPTS}>
      <Stack2.Screen name="AdmitList" component={AdmitScreen} options={{ title: 'Admitting / ER' }} />
      <Stack2.Screen name="AddAdmit" component={AddAdmitScreen} options={{ title: 'Admit Patient' }} />
    </Stack2.Navigator>
  );
}

function DischargeStack() {
  const Stack2 = createNativeStackNavigator();
  return (
    <Stack2.Navigator screenOptions={NAV_OPTS}>
      <Stack2.Screen name="DischargeList" component={DischargeScreen} options={{ title: 'Discharge' }} />
      <Stack2.Screen name="AddDischarge" component={AddDischargeScreen} options={{ title: 'Discharge Patient' }} />
    </Stack2.Navigator>
  );
}

function MoreStack() {
  const Stack2 = createNativeStackNavigator();
  return (
    <Stack2.Navigator screenOptions={NAV_OPTS}>
      <Stack2.Screen name="MoreMenu" component={MoreScreen} options={{ title: 'More' }} />
      <Stack2.Screen name="Rooms" component={RoomsScreen} options={{ title: 'Rooms & Beds' }} />
      <Stack2.Screen name="Physicians" component={PhysiciansScreen} options={{ title: 'Physicians' }} />
      <Stack2.Screen name="Reports" component={ReportsScreen} options={{ title: 'Reports' }} />
      <Stack2.Screen name="Newborn" component={NewbornScreen} options={{ title: 'Newborn' }} />
      <Stack2.Screen name="AddNewborn" component={AddNewbornScreen} options={{ title: 'Register Newborn' }} />
      <Stack2.Screen name="Diagnosis" component={DiagnosisScreen} options={{ title: 'Diagnosis' }} />
      <Stack2.Screen name="Billing" component={BillingScreen} options={{ title: 'Billing' }} />
      <Stack2.Screen name="AuditLogs" component={AuditLogsScreen} options={{ title: 'Audit Logs' }} />
      <Stack2.Screen name="ManageUsers" component={ManageUsersScreen} options={{ title: 'Manage Users' }} />
    </Stack2.Navigator>
  );
}

function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            Dashboard: focused ? 'home' : 'home-outline',
            Patients: focused ? 'people' : 'people-outline',
            Admitting: focused ? 'log-in' : 'log-in-outline',
            Discharge: focused ? 'log-out' : 'log-out-outline',
            More: focused ? 'grid' : 'grid-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#0ea5e9',
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: { backgroundColor: '#0f172a', borderTopColor: '#1e293b' },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} options={{
        headerShown: true, ...NAV_OPTS, title: 'Hospital Records'
      }} />
      <Tab.Screen name="Patients" component={PatientsStack} />
      <Tab.Screen name="Admitting" component={AdmitStack} />
      <Tab.Screen name="Discharge" component={DischargeStack} />
      <Tab.Screen name="More" component={MoreStack} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!user ? (
            <Stack.Screen name="Login">
              {(props) => <LoginScreen {...props} setUser={setUser} />}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="Main" component={MainTabNavigator} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </UserContext.Provider>
  );
}
