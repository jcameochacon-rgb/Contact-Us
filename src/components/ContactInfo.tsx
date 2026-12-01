import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

export default function ContactInfo() {
  return (
    <View style={styles.container}>

      <View style={styles.row}>
        <Ionicons name="location" size={24} color="#FF691D" />
        <Text style={styles.text}>
          Connaught Place, Delhi, 110001
        </Text>
      </View>

      <View style={styles.row}>
        <Ionicons name="time" size={24} color="#FF691D" />
        <Text style={styles.text}>
          08-00 to 22-00 , All days of week
        </Text>
      </View>

      <View style={styles.row}>
        <Ionicons name="call" size={24} color="#FF691D" />
        <Text style={styles.text}>
          1800-420-8400
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    paddingHorizontal: 15,
    gap: 30,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
  },

  text: {
    fontSize: 20,
    fontWeight: '500',
    color: '#000000',
    flex: 1,
  },
});