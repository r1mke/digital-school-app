import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';


export const Bird = ({birdBottom, birdLeft}) => {
    return(
        <View style={{
            position: 'absolute',
            bottom: birdBottom,
            left: birdLeft
        }
        }>
            <Image
            source={require('../../assets/images/bird.png')}
            style={{width: 50, height: 50}}
            />
        </View>
    )
}