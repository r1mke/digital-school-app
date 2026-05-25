import React from "react";
import {View, Text, StyleSheet, Image, TouchableOpacity} from "react-native";
import { useNavigation } from "@react-navigation/native";

export const PhoneCard = ({phone}) => {
    const navigation = useNavigation();
    return (
        <TouchableOpacity onPress={ ()=> navigation.navigate('SingleProductScreen', {phone} ) }>
            <View style={styles.card}>
                <Image
                source={{uri: phone?.slika}}
                style={styles.image}
                />
                <View style={styles.content}>
                    <Text style={styles.title}>{phone?.naziv}</Text>
                    <Text style={styles.brand}>{phone?.brend}</Text>

                    <View style={styles.specificationRow}>
                        <Text style={styles.specLabel}>Ekan:</Text>
                        <Text style={styles.specValue}>{phone?.specifikacije?.ekran?.velicina}</Text>
                    </View>

                    <View style={styles.specificationRow}>
                        <Text style={styles.specLabel}>Procesor</Text>
                        <Text style={styles.specValue}>{phone?.specifikacije?.procesor?.chipset}</Text>
                    </View>

                    <View style={styles.specificationRow}>
                        <Text style={styles.specLabel}>Ram</Text>
                        <Text style={styles.specValue}>{phone?.specifikacije?.memorija?.ram}</Text>
                    </View>

                </View>
            </View>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#384053',
        borderRadius: 10,
        marginBottom: 15,
        padding: 20,
        flexDirection: 'row',
    },
    image: {
        width: 200,
        height: 400,
        resizeMode: 'contain',
    },
    content: {
        width: '50%',
        marginLeft: 30,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: 'white',
    },
    brand: {
        fontSize: 14,
        color: 'green',
        marginBottom: 10,
    },
    specificationRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 10,
    },
    specLabel: {
        fontSize: 14,
        color: 'white',
        fontWeight: 'bold',
    },
    specValue: {
        fontSize: 14,
        color: 'white',
        fontWeight: 'bold',
    }
})