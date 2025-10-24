import { View, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import Register from './AuthPage/Register.jsx';
import Login from './AuthPage/Login.jsx';
import MainPage from './AuthPage/MainPage.jsx';
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";

export default function Index() {
  const [pageName, setPageName] = useState('Register');

  useEffect(() => {
    (async () => {
      const result = await AsyncStorage.getItem('token');
      if(result) {
        axios.post('http://192.168.10.101:4512/isLogined', { result })
          .then(async (res) => {
            if(res.data.state === 'UserDidntExists') {
              setPageName('Register');
            } else if(res.data.state === 'UserAlredyExists') {
              setPageName('mainPage');
            } else if(res.data.state === 'TokenIsInvalid') {
              await AsyncStorage.removeItem('token');
            };
          })
          .catch((error) => {
            console.error('Axios Request Have an Error in index.jsx: ', error);
          });
      };
    })();
  }, []);

  if(pageName === 'Register') {
    return (
      <>
        <View style={styles.parentCompo}>
          <Register 
            setPageName={setPageName}
            pageName={pageName}
          />
        </View>
      </>
    );
  } else if(pageName === 'Login') {
    return (
      <>
        <View style={styles.parentCompo}>
          <Login 
            setPageName={setPageName}
          />
        </View>
      </>
    )
  } else if (pageName === 'mainPage') {
    return (
      <>
        <View style={styles.parentCompo}>
          <MainPage />
        </View>
      </>
    )
  };
}

const styles = StyleSheet.create({
  parentCompo: {
    position: 'absolute'
  },
});