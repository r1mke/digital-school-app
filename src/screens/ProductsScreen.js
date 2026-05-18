import React from "react";
import {View, Text, StyleSheet, FlatList} from "react-native";
import phonesData from '../data/phones.json'
import { PhoneCard } from "../components/PhoneCard";


export const ProductsScreen = () => {

    const phones = phonesData.mobilni_telefoni;

    return(
        <View style={styles.container}>
            <Text style={styles.title}>Mobilni telefoni</Text>
            <FlatList
            data={phones}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({item}) => <PhoneCard phone={item}/>}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1a1a1a',
        paddingTop: 20
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: 'white',
    }
})