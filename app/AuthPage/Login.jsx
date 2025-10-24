import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Dimensions } from 'react-native';
import { useState, useEffect } from 'react';
import axios from 'axios';
import { Formik } from 'formik';
import * as Yup from 'yup';
import AsyncStorage from '@react-native-async-storage/async-storage';

const schema = Yup.object({
    loginUsername: Yup.string()
        .min(4, 'Username must be least 4 chars!')
        .required('Username is Required!'),
    loginPassword: Yup.string()
        .min(6, 'Password must be least 6 chars!')
        .required('Password is Required')
});
const { width, height } = Dimensions.get('window');

export default function Login({
    setPageName,
}) {
    const [validLogin, setValidLogin] = useState(false);
    const [serverData, setServerData] = useState(null);

    useEffect(() => {
        if(serverData !== null) {
            (async () => {
                if(serverData.token !== 'wrongLoginForToken') {
                    await AsyncStorage.setItem('token', serverData.token);
                    console.info('Token added in Async Storage');
                } else {
                    setValidLogin(true);
                };
            })();
            setPageName(serverData.pageName);
        };
    }, [serverData]);

    const sendLoginDataToServer = (loginUsernameArg, loginPasswordArg) => {
        axios.post('http://192.168.10.101:4512/loginData', { loginUsernameArg, loginPasswordArg})
            .then((res) => {
                console.info('New Data From Server: ', res.data);
                setServerData(res.data);
            })
            .catch((error) => console.error('Axios Request have an error: ', error));
    };

    const goToRegisterPage = () => {
        setPageName('Register');
    }

    return (
        <>
            {validLogin === true ? (
                <Text style={styles.validationStyle}>Wrong Username or Password!</Text>
            ) : null}
            <Text style={styles.loginText}>Login Page</Text>
            <Text onPress={goToRegisterPage} style={styles.goRegisterPage}>Go To Register Page</Text>
            <Image 
                source={require('../images/backgroundBlack2.png')}
                style={styles.imageStyle}
            ></Image>
            <Formik
                initialValues={{loginUsername: '', loginPassword: ''}}
                validationSchema={schema}
                onSubmit={(values) => {
                    sendLoginDataToServer(values.loginUsername, values.loginPassword);
                }}
            >{({handleChange, handleBlur, handleSubmit, values, errors, touched}) => (
                <View>
                    <TextInput 
                        onChangeText={handleChange("loginUsername")}
                        onBlur={handleBlur("loginUsername")}
                        placeholder='Enter Your Username'
                        value={values.loginUsername}
                        style={styles.loginTextInputUsername}
                        placeholderTextColor={'#fff'}
                    />
                    {touched.loginUsername && errors.loginUsername && (
                        <Text style={styles.loginErrorTextUsername}>{errors.loginUsername}</Text>
                    )}
                    <TextInput 
                        onChangeText={handleChange("loginPassword")}
                        onBlur={handleBlur("loginPassword")}
                        placeholder='Enter Your Password'
                        value={values.loginPassword}
                        secureTextEntry={true}
                        style={styles.loginTextInputPassword}
                        placeholderTextColor={'#fff'}
                    />
                    {touched.loginPassword && errors.loginPassword && (
                        <Text style={styles.loginErrorTextPassword}>{errors.loginPassword}</Text>
                    )}
                    <TouchableOpacity style={styles.ableStyle} onPress={handleSubmit}><Text style={styles.buttonStyle}>Enter</Text></TouchableOpacity>
                </View>
            )}</Formik>
        </>
    )
}

const styles = StyleSheet.create({
    loginText: {
        fontSize: 30,
        left: width / 3.3,
        top: height / 4.3,
        zIndex: 2,
        color: 'white'
    },
    imageStyle: {
        width: width,
        height: height,
        position: 'absolute',
        zIndex: 1,
    },
    loginTextInputUsername: {
        borderWidth: 1,
        width: width / 1.3,
        textAlign: 'center',
        borderRadius: 15,
        zIndex: 2,
        fontSize: 22,
        left: width / 8.5,
        top: height / 3.5,
        backgroundColor: 'rgb(20,120,220,0.3)',
        color: 'white'
    },
    loginTextInputPassword: {
        zIndex: 2,
        borderWidth: 1,
        borderRadius: 15,
        fontSize: 22,
        textAlign: 'center',
        left: width / 8.5,
        top: height / 3.3,
        width: width / 1.3,
        backgroundColor: 'rgb(20,120,220,0.3)',
        color: 'white'
    },
    loginErrorTextUsername: {
        zIndex: 2,
        color: 'red',
        left: width / 3,
        top: height / 3.4
    },
    loginErrorTextPassword: {
        zIndex: 2,
        color: 'red',
        left: width / 3,
        top: height / 3.2
    },
    buttonStyle: {
        zIndex: 2,
        borderRadius: 15,
        borderWidth: 1,
        width: width / 2.5,
        height: height / 15,
        fontSize: 22,
        textAlign: 'center',
        textAlignVertical: 'center',
        left: width / 3.2,
        top: height / 3,
        backgroundColor: 'rgb(120,120,120,0.3)',
        color: 'white'
    },
    ableStyle: {
        zIndex: 2
    },
    validationStyle: {
        color: 'red',
        zIndex: 2,
        left: width / 4,
        top: height / 3.2
    },
    goRegisterPage: {
        zIndex: 2,
        fontSize: 17,
        left: width / 3.2,
        top: height / 1.55,
        color: 'white'
    }
});