import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import LoginScreen from "./screens/LoginScreen";
import HomeScreen from "./screens/HomeScreen";
import CartScreen from "./screens/CartScreen";
import JobsScreen from "./screens/JobsScreen";
import AdminScreen from "./screens/AdminScreen";

import { CartProvider } from "./context/CartContext";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs(){
return(
<Tab.Navigator>
<Tab.Screen name="Home" component={HomeScreen} />
<Tab.Screen name="Cart" component={CartScreen} />
<Tab.Screen name="Jobs" component={JobsScreen} />
<Tab.Screen name="Admin" component={AdminScreen} />
</Tab.Navigator>
)
}

export default function App(){
return(
<CartProvider>
<NavigationContainer>
<Stack.Navigator screenOptions={{headerShown:false}}>
<Stack.Screen name="Login" component={LoginScreen}/>
<Stack.Screen name="Main" component={MainTabs}/>
</Stack.Navigator>
</NavigationContainer>
</CartProvider>
)
}