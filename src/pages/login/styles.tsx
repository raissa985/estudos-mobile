import { StyleSheet } from 'react-native';
import {themes} from '../../global/themes'

export const style = StyleSheet.create({
    container:{
        flex:1,
        alignItems:'center',
        justifyContent:'center',
        //backgroundColor: '#19ffff',
        padding: 30,
  
    },
    boxTop:{
        height:200,
        width:'100%',
       // backgroundColor: '#fadcdcff',
        alignItems:'center',
        justifyContent:'center',
        
        
    },

    welcome:{
        fontSize: 20,
        fontWeight: 'bold'
    },


    boxMid:{
        height:150,
        width:'100%',
        //backgroundColor: '#beffe1ff',
        marginTop: 20
        
       
    },

    boxBottom:{
        height:200,
        width:'100%',
       // backgroundColor: '#c9c5ffff',
        alignItems: 'center',
        justifyContent:'center',

    },
    logo:{
        height: 150,
        width: 150,


    },
    titleInput:{
        marginBottom:5
    },

    boxInput:{
        width:"100%",
        height: 40,
        borderWidth: 1,
        borderRadius: 40,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: themes.colors.lightGray,
        marginBottom:20

    },
    input:{
        height: '100%',
        width:'90%',
        borderRadius: 40,

    },
    button:{
        width: 200,
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: themes.colors.primary,
        borderRadius: 40,

    },
    textButton:{
        fontSize: 16,
        color: '#fff',
        fontWeight: 'bold'

    }
    
})
