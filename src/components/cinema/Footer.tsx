import { StyleSheet, Text } from 'react-native';

export default function Service() {

    return (
        <Text style = {styles.texto}>
         CinePlay- Sua diversão está aqui!


        </Text>


    );
}
const styles = StyleSheet.create({
  texto: {
    fontSize: 12,
    color: '#983333',
    textAlign: 'center',
    marginTop: 32,
    marginBottom: 16,
  },
});