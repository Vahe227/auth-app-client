import { Text, TextInput, TouchableOpacity, View, Image, StyleSheet, Dimensions } from "react-native";
import axios from 'axios';
import { Formik } from 'formik';
import * as Yup from 'yup';

const schema = Yup.object({
  username: Yup.string()
    .min(4, 'Username must be least 4 chars!') 
    .required('Username is Required!'),
  email: Yup.string()
    .min(3, 'Email must be least 3 chars!')
    .required('Emails is Required!'),
  password: Yup.string()
    .min(6, 'Password must be least 6 chars!')
    .required('Password is Required!')
});
const { width, height } = Dimensions.get('window');

export default function Register({
    setPageName,
}) {
    const sendReagisterDataToServer = async (usernameArg, EmailArg, PasswordArg) => {
        axios.post('http://192.168.10.101:4512/registerData', {usernameArg, EmailArg, PasswordArg})
          .then((res) => console.log('Server send a data: ', res.data))
          .catch((error) => console.error('Axios request have an error: ', error));
    };

    const goToLoginPage = () => {
      setPageName('Login');
    };

    return (
        <>
            <Text style={styles.welcomStyle}>Register Page</Text>
            <Text onPress={goToLoginPage} style={styles.goLoginPage}>Go To Login Page</Text>
            <Image
            source={require('../images/backgroundBlack2.png')}
            style={styles.imageStyle}
            ></Image>
            <Formik 
            initialValues={{ username: '', email: '', password: ''}}
            validationSchema={schema}
            onSubmit={(values) => {
                sendReagisterDataToServer(values.username, values.email, values.password);
                setPageName('Login');
            }}
            >{({handleChange, handleBlur, handleSubmit, values, errors, touched}) => (
                <View>
                <TextInput 
                    style={styles.textInputsStyleUsername}
                    onChangeText={handleChange("username")}
                    onBlur={handleBlur("username")}
                    value={values.username}
                    placeholder="Enter Your Username"
                    placeholderTextColor={'#fff'}
                />
                {touched.username && errors.username && (
                    <Text style={styles.textInputsStyleErrorUsername}>{errors.username}</Text>
                )}
                <TextInput 
                    style={styles.textInputsStyleEmail}
                    onChangeText={handleChange("email")}
                    onBlur={handleBlur("email")}
                    placeholder="Enter Your Email"
                    value={values.email}
                    placeholderTextColor={'#fff'}
                />
                {touched.email && errors.email && (
                    <Text style={styles.textInputsStyleErrorEmail}>{errors.email}</Text>
                )}
                <TextInput 
                    style={styles.textInputsStylePassword}
                    onChangeText={handleChange("password")}
                    onBlur={handleBlur("password")}
                    placeholder="Enter Your Password"
                    secureTextEntry={true}
                    value={values.password}
                    placeholderTextColor={'#fff'}
                />
                {touched.password && errors.password && (
                    <Text style={styles.textInputsStyleErrorPassword}>{errors.password}</Text>
                )}
                <TouchableOpacity style={styles.ableStyle} onPress={handleSubmit}><Text style={styles.ButtonStyle}>Enter</Text></TouchableOpacity>
                </View>
            )}
            </Formik>
        </>
    )
}

const styles = StyleSheet.create({
  imageStyle: {
    width: width,
    height: height,
    position: 'absolute',
    zIndex: 1,
  },
  textInputsStyleUsername: {
    borderWidth: 1,
    borderRadius: 15,
    width: width / 1.3,
    textAlign: 'center',
    left: width / 8.5,
    top: height / 4,
    fontSize: 17,
    zIndex: 2,
    backgroundColor: 'rgb(20,120,220,0.3)',
    color: 'white'
  },
  textInputsStyleEmail: {
    borderWidth: 1,
    borderRadius: 15,
    width: width / 1.3,
    textAlign: 'center',   
    left: width / 8.5,
    top: height / 3.7,
    fontSize: 17,
    zIndex: 2,
    backgroundColor: 'rgb(20,120,220,0.3)',
    color: 'white'
  },
  textInputsStylePassword: {
    borderWidth: 1,
    borderRadius: 15,
    width: width / 1.3,
    textAlign: 'center',
    left: width / 8.5,
    top: height / 3.4,
    fontSize: 17,
    zIndex: 2,
    backgroundColor: 'rgb(20,120,220,0.3)',
    color: 'white'
  },
  textInputsStyleErrorUsername: {
    color: 'red',
    left: width / 3.9,
    top: height / 3.8,
    zIndex: 2
  },
  textInputsStyleErrorEmail: {
    color: 'red',
    left: width / 3.3,
    top: height / 3.5,
    zIndex: 2
  },
  textInputsStyleErrorPassword: {
    color: 'red',
    left: width / 3.7,
    top: height / 3.3,
    zIndex: 2
  },
  ButtonStyle: {
    position: 'relative',
    left: width / 3.2,
    fontSize: 22,
    top: height / 3.2,
    borderWidth: 1,
    width: width / 2.7,
    textAlign: 'center',
    height: height / 15,
    textAlignVertical: 'center',
    borderRadius: 15,
    zIndex: 2,
    backgroundColor: 'rgb(120,120,120,0.3)',
    color: 'white'
  },
  welcomStyle: {
    fontSize: 30,
    zIndex: 2,
    left: width / 3.7,
    top: height / 5,
    color: 'white'
  },
  ableStyle: {
    zIndex: 2
  },
  goLoginPage: {
    zIndex: 2,
    fontSize: 17,
    left: width / 3,
    top: height / 1.6,
    color: 'white'
  }
});