import { View } from 'react-native';
import ContactInfo from '../components/ContactInfo';
import SocialLinks from '../components/SocialLinks';
export default function Index() {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      backgroundColor: 'white',
    }}>

      <ContactInfo />
      <SocialLinks />

    </View>
  );
}