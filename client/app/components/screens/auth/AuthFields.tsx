import Field from "@/components/ui/field/Field";
import { IAuthFormData } from "@/types/auth.interface";
import { FC } from "react";
import { Control } from "react-hook-form";
import { validEmail } from "./email.regex";

interface IAuthFields {
    control: Control<IAuthFormData>
}

const AuthFields: FC<IAuthFields> = ({ control }) => {
    return (
        <>
            <Field<IAuthFormData> 
                placeholder="Введите почту"
                control={control}
                name="email"
                rules={{
                    required: 'Почта обязателен для заполнения',
                    pattern: {
                        value: validEmail,
                        message: 'Пожалуйста, введите правильный почту'
                    }
                }}
                keyboardType="email-address"
            />
            <Field<IAuthFormData> 
                placeholder="Введите пароль"
                control={control}
                name="password"
                secureTextEntry
                rules={{
                    required: 'Пароль обязателен для заполнения',
                    minLength: {
                        value: 6,
                        message: 'Пароль должен быть не менее 6 символов'
                    }
                }}
                />
        </>
    )
}

export default AuthFields