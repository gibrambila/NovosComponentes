import { View, Text, StyleSheet } from "react-native";

export default function ListaItens({ itens }) {
    return (
        <View style={styles.lista}>
            {itens.map((item, index) => (
                <Text key={index} style={styles.item}>
                    • {item}
                </Text>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    lista: {
        marginVertical: 10,
    },
    item: {
        fontSize: 16,
        marginVertical: 3,
    },
});
