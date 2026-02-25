import { Icon } from "react-native-screens"
import { Tabs } from "expo-router"
import {Ionicons} from "@expo/vector-icons"

export default function RootLayout(){
    return (
	<Tabs
	screenOptions={{
	    headerShown: false,
	    tabBarStyle: {
		backgroundColor: "#16161D",
		borderTopColor: "#2A2A35",
	    },
	    tabBarActiveTintColor: "#14F195",
	    tabBarInactiveTintColor: "#6B7280",
	}}
	>
	<Tabs.Screen 
	    name="index"
	    options={{
		title : "Wallet",
		tabBarIcon: ({color , size}) => (
		    <Ionicons name="wallet" color={color} size={size}/>
		)
	    }}
	/>

	<Tabs.Screen 
	    name="swap"
	    options={{
		title : "swap",
		tabBarIcon : ({color , size}) => (
		    <Ionicons name="swap-horizontal" size={size} color={color} />
		)
	    }}
	/>
	</Tabs>
    )
}
