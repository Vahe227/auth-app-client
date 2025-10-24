import { StyleSheet, Text, Image, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export default function MainPage({

}) {
    return (
        <>
            <Text style={styles.textStyle}>Welcome Main Page</Text>
            <Image 
                source={require('../images/backgroundBlack2.png')}
                style={styles.imageStyle}
            />
        </>
    )
}

const styles = StyleSheet.create({
    imageStyle: {
        width: 400,
        height: 790,
        position: 'absolute',
        zIndex: 1
    },
    textStyle: {
        fontSize: 30,
        zIndex: 2,
        left: width / 8,
        top: height / 2.5,
        color: 'white'
    }
});