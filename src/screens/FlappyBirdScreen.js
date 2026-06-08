import React from 'react';
import { View, Text, StyleSheet, Image, Button } from 'react-native';
import { useState, useEffect } from 'react';
import { Bird } from '../components/Bird';
import { Dimensions } from 'react-native';
import Obstacle from '../components/Obstacle';

export const FlappyBirdScreen = () => {

    const screenWidth = Dimensions.get('window').width;
    const screenHeight =  Dimensions.get('window').height;

    const birdLeft = screenWidth / 2 - 50;
    const [birdBottom, setBirdBottom] = useState(screenHeight / 2);


    const [obstacleLeft, setObstacleLeft] = useState(screenWidth);
    
    const [obstacleLeftTwo, setObstacleLeftTwo] = useState(screenWidth + screenWidth / 2 + 30);

    const [obstacleNegHeight, setObstacleNegHeight] = useState(0);
    const [obstacleNegHeightTwo, setObstacleNegHeightTwo] = useState(0);


    const gravity = 3;
    let obascleWidth = 60;
    let obstacleHeight = 300;
    let gap = 200;

    let obstacleLeftTimerId;
    let obstacleLeftTimerIdTwo;

    useEffect( ()=> {
        const interval = setInterval(() => {
            setBirdBottom((birdBottom) => birdBottom - gravity);
        }, 30)

        return () => clearInterval(interval);
    }, [])

    useEffect(() => {
        if(obstacleLeft > -60) {
            obstacleLeftTimerId = setInterval(()=> {
                setObstacleLeft((obstacleLeft) => obstacleLeft - 5);
            }, 30)

            return() => {
                clearInterval(obstacleLeftTimerId);
            }
        } else {
            setObstacleLeft(screenWidth);
            setObstacleNegHeight( - Math.random() * 100)
        }
    }, [obstacleLeft])

        useEffect(() => {
        if(obstacleLeftTwo > -60) {
            obstacleLeftTimerIdTwo = setInterval(()=> {
                setObstacleLeftTwo((obstacleLeftTwo) => obstacleLeftTwo - 5);
            }, 30)

            return() => {
                clearInterval(obstacleLeftTimerIdTwo);
            }
        } else {
            setObstacleLeftTwo(screenWidth);
            setObstacleNegHeightTwo( - Math.random() * 100)
        }
    }, [obstacleLeftTwo])


    return (
      <View style={styles.container}>
        <Bird birdBottom={birdBottom} birdLeft={birdLeft} />
        <Button title="Jump" onPress={() => setBirdBottom(birdBottom + 150)} />
        <Obstacle
          obstacleWidth={obascleWidth}
          obstacleHeight={obstacleHeight}
          gap={gap}
          obstacleLeft={obstacleLeft}
          obstacleNegHeight={obstacleNegHeight}
        />
        <Obstacle
          obstacleWidth={obascleWidth}
          obstacleHeight={obstacleHeight}
          gap={gap}
          obstacleLeft={obstacleLeftTwo}
          obstacleNegHeight={obstacleNegHeightTwo}
        />
      </View>
    );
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