import React from 'react';
import { View, Text, StyleSheet, Image, Button } from 'react-native';
import { useState, useEffect } from 'react';
import { Bird } from '../components/Bird';
import { Dimensions } from 'react-native';

export const FlappyBirdScreen = () => {

    const screenWidth = Dimensions.get('window').width;
    const screenHeight =  Dimensions.get('window').height;

    const birdLeft = screenWidth / 2 - 50;
    const [birdBottom, setBirdBottom] = useState(screenHeight / 2);

    const gravity = 3;

    useEffect( ()=> {
        const interval = setInterval(() => {
            setBirdBottom((birdBottom) => birdBottom - gravity);
        }, 30)
    }, [])


    return(
        <View style={styles.container}>
            <Bird  birdBottom={birdBottom} birdLeft={birdLeft}/>
            <Button
            title="Jump"
            onPress={() => setBirdBottom(birdBottom + 120)}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex:1,
        backgroundColor: 'skyblue',
        // horizontalno centriranje
        alignItems: 'center',
        // vertikalno centriranje
        justifyContent: 'center',
    }
})