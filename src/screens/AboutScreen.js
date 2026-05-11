import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import Swiper from 'react-native-swiper'
import { Icon } from "../components/Icon";

export  const AboutScreen = () => {
  return(
    <View style={styles.container}>
        <View style={styles.sliderContainer}>
            <Swiper
            showsButtons={true}
            showsPagination={true}
            loop={true}
            autoplay={true}
            autoplayTimeout={3}
            dotColor="red"
            activeDotColor="green"
            >
                <View style={styles.item}>
                    <Image
                    source={require('../../assets/images/slika-1.jpg')}
                    style={styles.image}   
                    />
                </View>
                <View style={styles.item}>
                    <Image
                    source={require('../../assets/images/slika-2.jpg')}
                    style={styles.image}   
                    />
                </View>
                <View style={styles.item}>
                    <Image
                    source={require('../../assets/images/slika-3.jpg')}
                    style={styles.image}   
                    />
                </View>
            </Swiper>
        </View>
        <View style={styles.iconContainer}>
            <Icon name="camera" size={30} color="white" iconText="Camera" />
            <Icon name="car" size={30} color="white" iconText="Car"/>
            <Icon name="home" size={30} color="white" iconText="Home"/>
            <Icon name="laptop" size={30} color="white" iconText="Laptop"/>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },
    sliderContainer: {
        width: '90%',
        height: 300,
        justifyContent: 'center',
        alignSelf: 'center',
        merginTop: 50,
        borderRadius: 10
    },
    image: {
        width: '100%',
        height: '100%',
        borderRadius: 10
    },
    item: {
        flex: 1,
        justifyContent: 'center',
    },
    iconContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
        width: '90%',
        alignSelf: 'center',
    }


})