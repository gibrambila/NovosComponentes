import { StatusBar } from "expo-status-bar";
import { StyleSheet, View, Image, Text } from "react-native";
import Titulo from "./assets/Componentes/TituloApp";
import CardPerfil from "./assets/Componentes/CardPerfil";
import BotaoCustomizado from "./assets/Componentes/BotaoCustomizado";
import ListaItens from "./assets/Componentes/ListaItens";
import CampoTexto from "./assets/Componentes/CampoTexto";

export default function App() {
    const tarefas = ["Estudar React Native", "Fazer atividade de escola", "Passear com o cachorro"];

    return (
        <View style={styles.container}>
            <Titulo texto="Bem-vinda, Giovana!" />

            <StatusBar style="auto" />

            <Image
                source={require("./assets/Captura_de_tela_2025-08-18_090032-removebg-preview.png")}
                style={{ width: 100, height: 100 }}
            />
            <Text>Meu nome é Giovana, estudo no Sesi de Birigui-SP</Text>

            <CardPerfil
                nome="Giovana Brambila"
                descricao="Futura médica veterinária e estudante do Sesi Birigui."
                imagem={require("./assets/Captura_de_tela_2025-08-18_090032-removebg-preview.png")}
            />

            <BotaoCustomizado texto="Clique aqui" cor="red" />

            <ListaItens itens={tarefas} />

            <CampoTexto />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "rgba(191,123,154,0.84)",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
    },
});
