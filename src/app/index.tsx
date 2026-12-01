import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import ContactInfo from '../components/ContactInfo';
import SocialLinks from '../components/SocialLinks';

export default function Index() {

  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>

      {/* ENCABEZADO */}

      <View style={styles.header}>

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if (router.canGoBack()) {
              router.back();
            }
          }}
        >
          <Ionicons
            name="chevron-back"
            size={20}
            color="white"
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          Contact Us
        </Text>

        <View style={{ width: 22 }} />

      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* IMAGEN PRINCIPAL */}

        <View style={styles.imageContainer}>

          <Image
            source={require('../../assets/images/contact.png')}
            style={styles.image}
            resizeMode="contain"
          />

        </View>

        {/* PRIMER COMPONENTE */}

        <ContactInfo />

        {/* SEGUNDO COMPONENTE */}

        <SocialLinks />

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },

  header: {
    height: 65,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },

  backButton: {
    width: 22,
    height: 22,
    backgroundColor: '#AC6AF0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000000',
  },

  content: {
    paddingBottom: 40,
  },

  imageContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: 25,
    marginBottom: 55,
  },

  image: {
    width: '94%',
    aspectRatio: 375 / 347,
  },

});