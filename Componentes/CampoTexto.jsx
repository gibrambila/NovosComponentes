import { useState } from "react";
import { View, TextInput, Button, Alert, StyleSheet } from "react-native";

export default function CampoTexto() {
    const [texto, setTexto] = useState("");

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Digite algo..."
                style={styles.input}
                value={texto}
                onChangeText={setTexto}
            />
            <Button
                title="Mostrar Texto"
                onPress={() => Alert.alert("Você digitou:", texto)}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginVertical: 10,
        width: "100%",
        alignItems: "center",
    },
    input: {
        borderWidth: 1,
        borderColor: "#aaa",
        borderRadius: 8,
        padding: 8,
        width: "80%",
        marginBottom: 10,
        backgroundColor: "#fff",
    },
});
