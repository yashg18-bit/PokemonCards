import { StyleSheet, Platform, ScrollView } from 'react-native';
import PokemonCards from './components/PokemonCards';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const charmanderData = {
    name: 'Charmander',
    hp: 39,
    type: 'Fire',
    image: require('../../assets/images/pokemon images/Charmander.png'),
    weaknesses: ['water', 'ground', 'rock'],
  };
  const pikachuData = {
    name: 'Pikachu',
    hp: 35,
    type: 'Electric',
    // fallback to an existing placeholder image
        image: require('../../assets/images/pokemon images/il_fullxfull.3887674979_ouxm.webp'),

    weaknesses: ['ground','                   '           ],
  };

  const balbasaurData = {
    name: 'Balbasaur',
    hp: 45,
    type: 'Grass',
    // fallback to an existing placeholder image
        image: require('../../assets/images/pokemon images/images.webp'),

    weaknesses: ['fire', 'ice', 'flying', 'bug'],
  };

  const squitleData = {
    name: 'Squirtle',
    hp: 44,
    type: 'Water',
    // use the available Squirtle image
    image: require('../../assets/images/pokemon images/Ash_Squirtle.webp'),
    weaknesses: ['electric', 'grass','    '],
  };

  return (
    <ScrollView>
        <SafeAreaView style={styles.container}>
      <PokemonCards {...charmanderData}/>
      <PokemonCards {...pikachuData}/>
      <PokemonCards {...balbasaurData}/>
      <PokemonCards {...squitleData}/>  
    </SafeAreaView>
    </ScrollView>
  
  );

}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    paddingTop: Platform.OS === 'android' ? 25 : 0,
    display: 'flex',
    // justifyContent: 'center',
    alignItems: 'center',
  },
});
