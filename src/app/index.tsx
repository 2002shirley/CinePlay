import { ScrollView, StyleSheet } from 'react-native';

import Filme from '@/components/cinema/Filme';
import Header from '@/components/cinema/Header';


export default function HomeScreen() {

  return (

    <ScrollView style={styles.container}>
      <Header />

      <Filme
        imagem={require('@/assets/image/farol.png')}
        titulo='Farol da Ilusão'
        genero= 'Terror psicológico'
        duracao="1:37:01"
        horario="21:00"
        disponibilidade = {false}
        
      />
       <Filme
        imagem={require('@/assets/image/case.webp')}
        titulo='Se beber não case!'
        genero= 'Comédia'
        duracao="1:30:00"
        horario="18:00"
        disponibilidade={true}
        

      />

       <Filme
        imagem={require('@/assets/image/norbit.avif')}
        titulo='Norbit'
        genero= 'Comédia'
        duracao="1:42:00"
        horario="15:00"
        disponibilidade={true}
        
      />

       <Filme
        imagem={require('@/assets/image/diabo.jpg')}
        titulo='O homem que desafiou o diabo'
        genero= 'Comédia'
        duracao="1:46:10"
        horario="00:00"
        disponibilidade={false}
        
      />

    </ScrollView>


  );

}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#060606',
    padding: 10,
    alignSelf: 'center',
    textAlign: 'center'
  },
  conteudo: {
    padding: 15,
  },
  secao: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#060606',
    marginTop: 18,
  },
  
});