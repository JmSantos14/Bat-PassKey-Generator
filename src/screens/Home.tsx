import React from "react";
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { styles } from "./Style";
import { BatLogo } from "../components/Bat-Logo/Bat-logo";
import { BatButtons } from "../components/Bat-buttons/Buttons";

export default function Home() {
    return(
        <View style={styles.container}>
            <BatLogo/>

            <BatButtons/>
            <StatusBar style="light" />
        </View>
    )
}

