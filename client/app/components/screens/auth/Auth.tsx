import { FC, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SubmitHandler, useForm } from "react-hook-form";
import { IAuthFormData } from "@/types/auth.interface";
import Loader from "@/components/ui/Loader";
import Button from "@/components/ui/button/Button";
import AuthFields from "./AuthFields";
import { useAuthMutations } from "./useAuthMutations";

const Auth: FC = () => {
    const [isReg, setIsReg] = useState(false)

    const {handleSubmit, reset, control} = useForm<IAuthFormData>({
        mode: 'onChange'
    })

    const { isLoading, registerSync, loginSync } = useAuthMutations(reset)

    const onSubmit:SubmitHandler<IAuthFormData> = data => {
        if(isReg) registerSync(data)
          else loginSync(data)
    }

    return(
        <View style={styles.container}>
        <View style={styles.innerContainer}>
          <Text style={styles.title}>
            {isReg ? 'Регистрация' : 'Вход'}
          </Text>
          {isLoading ? <Loader /> : <>
            <AuthFields control={control}/>
            
            <Button onPress={handleSubmit(onSubmit)}>
                {isReg ? 'Регистрация' : 'Вход'}
            </Button>

            <Pressable onPress={() => setIsReg(!isReg)}>
            <View style={styles.row}>
                <Text style={styles.text}>
                    {isReg ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}
                </Text>
                <Text style={[styles.text, styles.link]}>
                    {isReg ? 'Войти' : 'Зарегистрироваться'}
                </Text>
            </View>
            </Pressable>
            
          </>}
        </View>
      </View>
    )
}

const styles = StyleSheet.create({
    row: {
        flexDirection: 'row', // Элементы будут выстроены в ряд
        justifyContent: 'center', // Выравнивание по центру
        alignItems: 'center', // Выравнивание по вертикали
        marginTop: 20,
        gap: 8,
    },
    container: {
      marginHorizontal: 8, // Эквивалент mx-2
      alignItems: 'center', // Эквивалент items-center
      justifyContent: 'center', // Эквивалент justify-center
      height: '100%', // Эквивалент h-full
    },
    innerContainer: {
      width: '75%', // Эквивалент w-9/12
    },
    title: {
      textAlign: 'center', // Эквивалент text-center
      color: 'black', // Эквивалент text-black
      fontSize: 32, // Эквивалент text-3xl
      fontWeight: '500', // Эквивалент font-medium
      marginBottom: 32, // Эквивалент mb-8
    },
    text: {
        color: 'black',
        textAlign: 'center',
        fontSize: 16,
        marginTop: 20,
    },
    link: {
        color: '#47AA52',
        fontSize: 16,
        textDecorationLine: 'none',
      },
  });

export default Auth