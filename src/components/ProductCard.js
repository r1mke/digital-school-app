import React from "react";
import { View, Text, StyleSheet } from "react-native";


export const ProductCard = (props) => {
    return(
        <View style={styles.card}>
            <View style={styles.header}>
                <Text style={styles.title}>{props.title}</Text>
                <Text style={styles.description}>{props.description}</Text>
            </View>
            <Text style={styles.price}>{props.price}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#384053',
        borderRadius: 10,
        padding: 20,
        width: '100%',
        marginBottom: 20,
    },
    header: {
       flexDirection: 'column', 
       justifyContent: 'space-between',
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: 'white'
    },
    description: {
        fontSize: 14,
        color: 'white'
    },
    price: {
        fontSize: 16,
        fontWeight: 'bold',
        color: 'white',
    }
})  