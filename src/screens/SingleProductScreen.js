import React from "react";
import {View, Text, StyleSheet, Image, TouchableOpacity, Button} from "react-native";
import { useNavigation } from "@react-navigation/native";


export const SingleProductScreen = ( {route} ) => {
    const phone = route.params.phone
    const navigation = useNavigation();
    return (
         <View style={styles.container}>
               <Image
               source={{uri: phone.slika}}
               style={styles.image}
               />
               <Text style={styles.naziv}>{phone.naziv}</Text>
               <Text style={styles.cijena}>{phone.cijena_eur} EUR</Text>
               <Button title="Go Back" onPress={()=> navigation.goBack()}></Button>
         </View>
    )
}


const styles = StyleSheet.create({

    container: {
        backgroundColor: 'black',
        flex: 1
    },
    image: {
        width: '100%',
        height: 400,
        resizeMode: 'contain',
    },
    naziv: {
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 20,
        textAlign: 'center',  
    },
    cijena: {
        fontSize: 20,
        color: 'white',
        marginTop: 10,
        marginBottom: 20,
        textAlign: 'center',
    }


})