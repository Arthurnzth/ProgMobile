import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "react-native-paper";

export default function TelaA() {
    const theme = useTheme();

    return(
        <View style ={styles.container}>
            <View style={styles.conteudo}>
                <Text style={styles.texto}>Esta é a Tela A</Text>
            </View>
        </View>    
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    
    conteudo: {
        flex:1,
        justifyContent: "center",
        alignItems: "center",
    },

})