import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
    container:{
        width: '60%',
        flexDirection:'column',
        alignItems: 'center'
    },
    inputer:{
       width: '100%',
       backgroundColor: '#e5bf3c',
       color: '#000',
       fontSize: 18,
       fontWeight: 'bold',
       height:40,
       borderWidth:1,
       borderColor: '#000',
       borderRadius:5,
       padding: 10,
       textAlign:'center',
       alignItems: 'center',
       justifyContent: 'center'
    },
    btn:{
        width: '100%',
        alignItems: 'center',
        justifyContent: 'center',
        paddingBlock: 12,
        paddingInline: 32,
        elevation: 3,
        backgroundColor: 'black',
        marginTop: 5
    },
    textBtn:{
        fontSize:16,
        lineHeight:20,
        fontWeight:'bold',
        letterSpacing: .25,
        color: '#e5bf3c'
    }
});