import { StyleSheet, Text, TextInput, View } from 'react-native';
import { IField } from './field.interface';
import { Controller } from "react-hook-form";

const Field = <T extends Record<string, any>>({ control, rules, name, className, ...rest }: 
    IField<T>): JSX.Element => {
    return (
        <Controller 
            control={control}
            name={name}
            rules={rules}
            render={({
                field: { value, onChange, onBlur },
                fieldState: { error }
            }) => ( 
            
            <>
                <View style={[
                    styles.container,
                    error ? styles.errorBorder : styles.defaultBorder
                ]}>
                    <TextInput 
                    autoCapitalize='none' 
                    onChangeText={ onChange } 
                    onBlur={ onBlur } 
                    value={ (value || '').toString()} 
                    style={styles.input}
                    placeholderTextColor="#6A6A6A"
                    {...rest}
                    />
                    
                </View>
                {error && (
                    <Text style={styles.errorText}>{error.message}</Text>
                )}
            </>
            )}
        />
    );
};

const styles = StyleSheet.create({
    container: {
      backgroundColor: 'white',
      width: '100%',
      borderRadius: 8,
      paddingBottom: 6,
      paddingTop: 10,
      paddingHorizontal: 16,
      marginVertical: 8,
    },
    defaultBorder: {
      borderColor: '#BEBEBE', // gray border for default state
      borderWidth: 1,
    },
    errorBorder: {
      borderColor: '#F44336', // red border for error state
      borderWidth: 1,
    },
    input: {
      color: 'black',
      fontSize: 16,
    },
    errorText: {
      color: '#F44336',
      marginTop: 8,
    },
});

export default Field;