import { Text, View, Pressable, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function notFoundPage(){
    return (
        <View style={styles.container}>
            <Text style={styles.text}>Page not found</Text>
            <Link href="/">
                <Pressable style={styles.button}>
                    <Text style={styles.buttonText}>Go home</Text>
                </Pressable>
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    text: {
        fontSize: 32,
        margin: 8,
    },
    button: {
        minHeight: 44,
        backgroundColor: '#3677e0',
        margin: 8,
    },
    buttonText: {
        fontSize: 28,
    },
});