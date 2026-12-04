import { StyleSheet, Text, View } from 'react-native';

export default function Header() {

  return (
    <View style={styles.container}>

      <image
      source={require('@/assets/image/cinema.png')}
      
      
      
      />
      <Text style={styles.titulo}>
        CinePlay
      </Text>
      <Text style={styles.subtitulo}>
        A sua diversão começa aqui!
        
      </Text>

      <Text style={styles.subtitulo}>
        Seja bem-vindo ao CinePlay
      </Text>

      <Text style={styles.subtitulo}>
        Confira os filmes disponiveis e logo em seguida escolha sua sessão
      </Text>


      <img src="@" alt="A person walking through a park" />


    </View>


  );

}
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#201532',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#facc15',
  },
  subtitulo: {
    fontSize: 14,
    color: '#fff',
    marginTop: 8,
    textAlign: 'center',
  },
});