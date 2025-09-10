import React, { useState } from 'react';
import { View, TextInput, Text, TouchableOpacity } from 'react-native';
import * as Clipboard from 'expo-clipboard'
import generatePassWord from '../../services/passwordGenerator';
import { styles } from './BtnStyles';


export function BatButtons() {
  const [pass, setPass] = useState('')

  function handleGenerateButton() {
    let generateToken = generatePassWord()
    setPass(generateToken)
  }

  function handleCopyButton() {
    Clipboard.setStringAsync(pass)
  }

  return (
    <View style={styles.container}>
        <TextInput
        placeholder='Clique no botao abaixo'
        placeholderTextColor='black'
        style={styles.inputer}
        value={pass}
        />

        <TouchableOpacity 
        onPress={handleGenerateButton}
        style={styles.btn}>
            <Text style={styles.textBtn}>Generate</Text>
        </TouchableOpacity>

        <TouchableOpacity
        onPress={handleCopyButton}
        style={styles.btn}>
            <Text style={styles.textBtn}>Copiar</Text>
        </TouchableOpacity>

    </View>
  );
}

function generatePass() {
    throw new Error('Function not implemented.');
}
