import React from 'react';
import { View, Text, Image} from 'react-native';


export default function Obstacle({ obstacleWidth, obstacleHeight, gap, obstacleLeft, obstacleNegHeight }) {
    return(
        <View>
            <Image style={{
                position: 'absolute',
                zIndex: 0,
                width: obstacleWidth,
                height: 500,
                left: obstacleLeft,
                bottom: obstacleNegHeight + obstacleHeight + gap
            }}
                source={require('../../assets/images/pipe.png')}
                resizeMode="cover"
            />
            <Image style={{
                position: 'absolute',
                zIndex: 0,
                width: obstacleWidth,
                height: obstacleHeight,
                left: obstacleLeft,
                bottom: obstacleNegHeight
            }}
                source={require('../../assets/images/pipe.png')}
                resizeMode="cover"
                
            />
        </View>
    )
}