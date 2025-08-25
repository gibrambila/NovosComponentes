import { Alert, TouchableOpacity, Text, StyleSheet } from "react-native";

export default function BotaoCustomizado({ texto, cor }) {
    return (
        <TouchableOpacity
            style={[styles.botao, { backgroundColor: cor }]}
            onPress={() => Alert.alert("Você clicou no botão!")}
        >
            <Text style={styles.texto}>{texto}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    botao: {
        padding: 12,
        borderRadius: 8,
        marginVertical: 10,
    },
    texto: {
        color: "#fff",
        fontWeight: "bold",
        textAlign: "center",
    },
});
