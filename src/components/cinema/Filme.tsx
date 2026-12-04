import { Image, ImageSourcePropType, StyleSheet, Text, View } from 'react-native';

type FilmeProps = {
    imagem: ImageSourcePropType;
    titulo: string;
    genero: string;
    duracao: string;
    horario: string;
    disponibilidade: boolean;
};


export default function Filme({ imagem, titulo, genero, duracao, horario, disponibilidade }: FilmeProps) {

    return (

        <View style={styles.card}>

            <Image
                style={styles.logo}
                source={imagem}
            />
            <Text style={styles.titulo}>
                {titulo}
            </Text>
            <Text style={styles.genero}>
                {genero}
            </Text>
            <Text style={styles.duracao}>
                {duracao}
            </Text>
            <Text style={styles.horario}>
                {horario}
            </Text>
            <Text>
                {disponibilidade ? (
                    <Text style={styles.disponibilidade}>Filme disponível para assistir!</Text>
                ) : (
                    <Text style={styles.indisponibilidade}>Filme indisponível.</Text>
                )}
            </Text>
        </View>
    );
}
const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        padding:10,
        borderRadius:25,
        marginTop:15,
        borderWidth: 10,
        borderColor: '#201532',


    },
    titulo: {
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000000',
        marginBottom:5,
    },
    genero: {
        fontSize: 20,
        color: '#000000',
        lineHeight: 20,
    },
    duracao: {
        fontSize: 20,
        color: '#000000',
        fontWeight: 'bold',
    },
    horario: {
        fontSize: 20,
        color: '#000000',
        fontWeight: 'bold',
    },
    disponibilidade: {
        fontSize: 20,
        color: '#2f9310',
        fontWeight: 'bold',
    },
    logo: {
        width:200,
        height:200,
        alignSelf: 'center',
    },
    indisponibilidade: {
        fontSize: 20,
        color: '#dc1c1c',
        fontWeight: 'bold',
    },
});