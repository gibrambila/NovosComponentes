import { Text, StyleSheet } from "react-native";

export default function Titulo({ texto }) {
    return <Text style={styles.titulo}>{texto}</Text>;
}

const styles = StyleSheet.create({
    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        marginBottom: 20,
    },
});
