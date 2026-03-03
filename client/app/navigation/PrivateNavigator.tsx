import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { TypeRootStackParamList } from "./navigation.types";
import { FC } from "react";
import { useAuth } from "@/hooks/useAuth";
import Auth from "@/components/screens/auth/Auth";
import { routes } from "./routes";
import Home from "@/components/screens/home/Home";

const Stack = createNativeStackNavigator<TypeRootStackParamList>()

const PrivateNavigator: FC = () => {
    const { user } = useAuth()

    return (
        <Stack.Navigator screenOptions={{
            headerShown: false,
            contentStyle: {
                backgroundColor: '#fff'
            }
        }}
        >
            {user ? (
                routes.map(route => (
                    <Stack.Screen key={route.name} {...route} />
                ))
            ) : (<Stack.Screen name="Auth" component={Auth} />

            )}
        </Stack.Navigator>
    )
}

export default PrivateNavigator