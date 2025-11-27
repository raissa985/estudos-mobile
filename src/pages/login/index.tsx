import React, { useState } from "react";

import { Text, View, Image, TextInput, TouchableOpacity, Alert } from 'react-native';
import { style } from "./styles";
import { MaterialIcons, AntDesign } from '@expo/vector-icons';
import { themes } from "../../global/themes"
 
// 

export default function Login (){
    const [email,setEmail] = useState('');
    const [password, setPassword] = useState('');

     function getLogin(){
        try {
            
            if (!email || !password){
                return Alert.alert('Atenção!', 'Informe os campos obrigaórios')
            }
            console.log('Logado com sucesso!')

        } catch (error) {
            console.log(error)
            
        }
    }



    return(
        <View style={style.container}>

            <View style={style.boxTop}>

                <Image source={require("../../assets/done.png")}
                style={style.logo}
                />

                <Text style={style.welcome} >Bem-vindo de volta!</Text>
                

            </View>

            <View style={style.boxMid}>

                <Text style={style.titleInput}>ENDEREÇO DE E-MAIL</Text>
                <View style={style.boxInput}>
                    <TextInput 
                    style={style.input}
                    value={email}
                    onChangeText={setEmail}
                    
                    />

                    <MaterialIcons
                        name='email'
                        size={20}
                        color={themes.colors.gray}
                    />
                    
                </View>

                <Text style={style.titleInput}>SENHA</Text>
                <View style={style.boxInput}>
                <TextInput
                style={style.input}
                value={password}
                onChangeText={setPassword}
                
                />

                <MaterialIcons
                    name='remove-red-eye'
                    size={20}
                    color={themes.colors.gray}


                />

                </View>
               

            </View>

            <View style={style.boxBottom}>

            <TouchableOpacity style={style.button} onPress={()=>getLogin()}>

                <Text style={style.textButton} > Entrar </Text>

            </TouchableOpacity>

            </View>

        <Text>Não tem conta? Crie agora</Text>

        </View>

        
    )
        
}

// Paramos na minutagem 43:00 do video tutorial do youtube 