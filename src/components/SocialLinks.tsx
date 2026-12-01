import {
    Linking,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

import FontAwesome from '@expo/vector-icons/FontAwesome';
import { LinearGradient } from 'expo-linear-gradient';

export default function SocialLinks() {
  return (
    <View style={styles.container}>

      <TouchableOpacity
        style={styles.twitter}
        onPress={() => Linking.openURL('https://twitter.com')}
      >
        <FontAwesome
          name="twitter"
          size={20}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.facebook}
        onPress={() => Linking.openURL('https://facebook.com')}
      >
        <FontAwesome
          name="facebook"
          size={20}
          color="#FFFFFF"
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => Linking.openURL('https://instagram.com')}
      >
        <LinearGradient
          colors={['#FFCC55', '#FF4545', '#C32AA3']}
          style={styles.instagram}
        >
          <FontAwesome
            name="instagram"
            size={25}
            color="#FFFFFF"
          />
        </LinearGradient>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 38,
    marginTop: 38,
  },

  twitter: {
    backgroundColor: '#00ACD6',
    width: 35,
    height: 35,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  facebook: {
    backgroundColor: '#2D4887',
    width: 35,
    height: 35,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },

  instagram: {
    width: 35,
    height: 35,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
});