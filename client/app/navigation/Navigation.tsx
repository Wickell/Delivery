import { NavigationContainer, useNavigationContainerRef } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { FC, useEffect, useState } from "react";
import { TypeRootStackParamList } from "./navigation.types";
import PrivateNavigator from "./PrivateNavigator";
import BottomMenu from "@/components/ui/layout/bottom-menu/BottomMenu";
import { useAuth } from "@/hooks/useAuth";
import { useCheckAuth } from "@/providers/useCheckAuth";

const Stack = createNativeStackNavigator<TypeRootStackParamList>()

const Navigation: FC = () => {
    const {user} = useAuth()

    const [currentRoute, setCurrentRoute] = useState<string | undefined>(undefined)

    const navRef = useNavigationContainerRef()

    useEffect(() => {
        setCurrentRoute(navRef.getCurrentRoute()?.name)

        const listener = navRef.addListener('state', 
            () => setCurrentRoute(navRef.getCurrentRoute()?.name)
        )

        return () => {
            navRef.removeListener('state', listener)
        }
    }, [])

    useCheckAuth(currentRoute)

    return (
        <>        
        <NavigationContainer ref={navRef}>
            <PrivateNavigator />
        </NavigationContainer>
        {user && currentRoute && (
            <BottomMenu nav={navRef.navigate} currentRoute={currentRoute} />
        )}
        </>
    )
}

export default Navigation