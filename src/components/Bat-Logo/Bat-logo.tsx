import React from 'react';
import { View, Text, Image } from 'react-native';
import { styles } from './BatStyles';

import batLogo from '../../../assets/bat-logo.png';

export function BatLogo() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>KeyPass Generator</Text>
      <Image source={batLogo}
      style={{
        resizeMode:'contain',
        height:180
      }}
      />
     
    </View>
  );
}