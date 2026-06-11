import React from 'react';
import { View, Text, StyleSheet, Image, Button, TouchableWithoutFeedback } from 'react-native';
import { useState, useEffect } from 'react';
import { Bird } from '../components/Bird';
import { Dimensions } from 'react-native';
import Obstacle from '../components/Obstacle';

export const FlappyBirdScreen = () => {

    const screenWidth = Dimensions.get("window").width;
    const screenHeight = Dimensions.get("window").height;

    const birdLeft = screenWidth / 2 - 50;
    const [birdBottom, setBirdBottom] = useState(screenHeight / 2);

    const [obstacleLeft, setObstacleLeft] = useState(screenWidth);

    const [obstacleLeftTwo, setObstacleLeftTwo] = useState(
      screenWidth + screenWidth / 2 + 30,
    );

    const [obstacleNegHeight, setObstacleNegHeight] = useState(0);
    const [obstacleNegHeightTwo, setObstacleNegHeightTwo] = useState(0);

    const [score, setScore] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);

    const gravity = 3;
    let obascleWidth = 60;
    let obstacleHeight = 300;
    let gap = 200;

    let obstacleLeftTimerId;
    let obstacleLeftTimerIdTwo;

    useEffect(() => {
      const interval = setInterval(() => {
        setBirdBottom((birdBottom) => birdBottom - gravity);
      }, 30);

      return () => clearInterval(interval);
    }, []);

    useEffect(() => {
      if (obstacleLeft > -60) {
        obstacleLeftTimerId = setInterval(() => {
          setObstacleLeft((obstacleLeft) => obstacleLeft - 5);
        }, 30);

        return () => {
          clearInterval(obstacleLeftTimerId);
        };
      } else {
        setObstacleLeft(screenWidth);
        setObstacleNegHeight(-Math.random() * 100);
        if (isGameOver === false) setScore((score) => score + 1);
      }
    }, [obstacleLeft]);

    useEffect(() => {
      if (obstacleLeftTwo > -60) {
        obstacleLeftTimerIdTwo = setInterval(() => {
          setObstacleLeftTwo((obstacleLeftTwo) => obstacleLeftTwo - 5);
        }, 30);

        return () => {
          clearInterval(obstacleLeftTimerIdTwo);
        };
      } else {
        setObstacleLeftTwo(screenWidth);
        setObstacleNegHeightTwo(-Math.random() * 100);
        setScore((score) => score + 1);
      }
    }, [obstacleLeftTwo]);


    const checkCollision = () => {
        const BIRD_WIDTH = 50;
        const BIRD_HEIGHT = 50;

        const BIRD_TOP = birdBottom + BIRD_HEIGHT;
        const BIRD_CENTER = birdLeft + BIRD_WIDTH / 2;

        const hitPipe = (pipeLeft, pipeOffSet) => {
            const pipeTop = pipeOffSet + obstacleHeight;
            const gapStart =  pipeTop;
            const gapEnd = pipeTop + gap;

            const withInPipe = BIRD_CENTER + BIRD_WIDTH / 2 > pipeLeft && 
                 BIRD_CENTER - BIRD_WIDTH / 2 < pipeLeft + obascleWidth;

            const hitY = BIRD_TOP > gapEnd || birdBottom < gapStart;

            return withInPipe && hitY;
        }

        if(
            hitPipe(obstacleLeft, obstacleNegHeight) ||
            hitPipe(obstacleLeftTwo, obstacleNegHeightTwo) ||
            birdBottom <=0
        ) {
            gameOver();
        }
    }

    const gameOver = () => {
        setIsGameOver(true);
        clearInterval(obstacleLeftTimerId);
        clearInterval(obstacleLeftTimerIdTwo);
    }

    const resetGame = () => {
        setBirdBottom(screenHeight / 2);
        setObstacleLeft(screenWidth);
        setObstacleLeftTwo(screenWidth + screenWidth / 2 + 30);
        setObstacleNegHeight(-30);
        setObstacleNegHeightTwo(-70);
        setScore(0);
        setIsGameOver(false);
    }


    useEffect(()=> {
        checkCollision();
    }, [birdBottom, obstacleLeft, obstacleLeftTwo, obstacleNegHeight, obstacleNegHeightTwo])


    return (
        <TouchableWithoutFeedback onPress={() => setBirdBottom((birdBottom) => birdBottom + 50)}>
        <View style={styles.container}>
            <Bird birdBottom={birdBottom} birdLeft={birdLeft} />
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
            {
                isGameOver && (
                    <View style={styles.gameOverContainer}>
                        <Button title="Game Over! Try Again?" onPress={resetGame} />
                    </View>
                )
            }
        </View>
      </TouchableWithoutFeedback>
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
    },
    score: {
        position: 'abolute',
        top: 50,
        left: 5,
        fontSize: 24,
        fontWeight: 'bold',
        color: 'white'
    },
    gameOverContainer: {
        position: 'absolute',
        top: '50%',
        left: '50%'
    }
})