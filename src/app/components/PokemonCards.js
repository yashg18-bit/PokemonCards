import { View, Text, Image, StyleSheet, Platform, ScrollView } from 'react-native';

export default function PokemonCards({
    name,
    image,
    type,
    hp,
    weaknesses,
}) {
  return (
  
    <View style={styles.card}>
                <Image source={image} style={styles.image} accessibilityLabel={`${name} pokemon`} />

        <View>
            <Text style={styles.title}>{name}</Text>
            <Text>HP: {hp}</Text>
        </View>

        <View>
            <Text>{type}</Text>
        </View>
            <View> 
                <Text>Weaknesses: {(weaknesses || []).join(', ')}</Text>
            </View>
            
           </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderColor: '#222',
    borderRadius: 16,
    borderWidth: 2,
    margin: 16,
    padding: 16,
    ...Platform.select({
      ios: {
        shadowOffset: { width: 2, height: 2 },
        shadowColor: '#333',
        shadowOpacity: 0.3,
        shadowRadius: 4,
      },
      android: {
        elevation: 5,
      },
      web: {
        boxShadow: '2px 2px 8px rgba(0, 0, 0, 0.2)',
      },
    }),
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  image: {
    width: 120,
    height: 120,
  },
});
