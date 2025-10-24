# 📱 Auth App (Client)

## 📚 Description

In this project, I implemented user authentication using React Native and Node.js.
The entire UI of the application was built with React Native, utilizing various libraries such as Formik and Yup for form handling and validation.

Data from the React Native app is sent to the server using Axios with the POST method. I also made use of several React hooks, including useState and useEffect, to manage component state and lifecycle behavior.

For design and responsiveness, I used the Dimensions API from React Native, which allows retrieving the device’s screen size. This ensured a consistent and adaptive UI across different devices.

Additionally, I implemented AsyncStorage, which securely stores the user’s token locally after a successful login, allowing the app to remember the user between sessions.

---

## 🛠️ Key Technologies

* **React Native** - React Native is a JavaScript framework that enables building mobile applications for both iOS and Android using the same core principles as React.Unlike web-based solutions, React Native uses real native UI components (not a WebView), meaning apps built with it are true native applications. It also supports cross-platform development, allowing most of the codebase to be shared between platforms.
* **Axios** - Axios is a JavaScript library used to send HTTP requests (GET, POST, PUT, DELETE) primarily for communication with a backend or an API. It works both in the browser and in Node.js, and returns data through Promises, making asynchronous operations simple and efficient.
* **Async Storage** - AsyncStorage is a key-value storage system designed for React Native, allowing data to be stored locally on the device — even after the application is closed.
It is commonly used to store items such as tokens, user preferences, or login state. AsyncStorage operates asynchronously (using async/await) and functions similarly to the browser’s localStorage, but is more powerful and optimized for mobile environments.
* **Formik** - Formik is a React library that simplifies the creation of forms, handling validation and submission. It allows developers to write cleaner and more concise code while managing form state efficiently.
* **Yup** - Yup is a JavaScript library used for form validation. It is commonly used alongside Formik to easily define validation schemas and perform automatic input validations.
* **Expo CLI** - Expo CLI is a command-line tool designed for React Native that simplifies and accelerates the process of creating, developing, and testing applications.
It allows you to` Quickly start a new React Native project, Manage and update all dependencies, Work seamlessly with emulators and real devices, Run build/export processes without directly interacting with native code, With Expo CLI, developers can focus on frontend logic and UI, receive instant feedback on changes, and easily manage the entire application lifecycle.

---

## 🏗️ Modular Architecture

* **`app`** - This is where the entire application code resides and is managed.
* **`app/AuthPage`** - This folder contains files responsible for rendering the authentication pages, such as Register, Login, and related screens.
* **`app/AuthPage/Login.jsx`** - This file manages the Login Page, where the user provides their login credentials, which are then sent to the server via Axios. The Formik and Yup libraries are used to handle form inputs and validation efficiently. Additionally, AsyncStorage is implemented to store the token received from the server after a successful login, allowing the user to remain authenticated on their device. 
* **`app/AuthPage/MainPage.jsx`** - This file manages the Main Page, which is displayed after a successful user login. It currently contains minimal functionality, serving primarily to indicate that the user has successfully logged in. You can further customize and enhance this page according to your project requirements.
* **`app/AuthPage/Register.jsx`** - This file contains the code for the Register Page, which is displayed when a user is not yet registered. Axios is used to send the user’s input data to the server and insert it into the database. Formik and Yup are utilized for handling form inputs and validation efficiently.
* **`app/images`** - This folder contains images that are used throughout the application.
* **`app/images/backgroundBlack2.png`** - This image is used as the app’s background to enhance the visual appeal of the application.
* **`app/_layout.tsx`** - Expo Router is used in projects to create a navigation layout. It provides a shared UI structure (such as header, footer, and tab bar) and uses the `<Slot />` component to render all child screens within that folder.  
* **`app/index.jsx`** - This file manages all the application pages. The code checks which page should be displayed at any given time and renders it accordingly. It also verifies whether the user has a token and if the token has expired. If everything is valid, the user is considered already registered and logged in, and they are automatically redirected to the Main Page. 

## 🚀 Getting Started

### Prerequisites 👾

* [React Native](https://reactnative.dev/) (v0.82 or higher recommended)
* [Formik](https://formik.org) (v2.2.9 or higher recommended)
* [Yup](https://yup.io/) (1.3.2 or higher recommended)
* [Axios](https://axios-http.com/) (v1.12.2 or higher recommended)
* [Async Storage](https://github.com/react-native-async-storage/async-storage) (v2.2.0 or higher recommended)

### Running The Setup ⚙️

#### 🚀 Setup & Run Guide

1. Download and install the latest LTS version of Node.js from the official website: https://nodejs.org
2. For bare React Native projects, ensure that you can run CLI commands using npx react-native
3. Alternatively, you can use Expo CLI for easier project setup and development.After installation, verify that Node.js and npm are properly installed by running:
   ```bash
   node -v
   npm -v
   ```
#### 🚀 Updating Dependencies & Running the App Code

1. Open a terminal or CMD.
2. Navigate to the root folder of your React Native project:
   ```bash
   cd path/to/your/project
   ```
   This command moves the terminal to the project’s root directory, where the package.json file is located.

#### 🚀 Running the App on Android

1. Ensure that an Android emulator is running or a real Android device is connected via USB.
2. Start the application by running:
   ```bash
   npm run android
   ```
3. On a successful launch, you should see terminal output similar to:
   ```nginx
   BUILD SUCCESSFUL in XXs
   info Running jetifier...
   info Installing the app on the device...
   info Starting the app...
   ```
   The application will then be loaded onto your Android device or emulator.