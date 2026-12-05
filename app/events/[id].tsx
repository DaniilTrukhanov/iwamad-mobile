import { Text, View, StyleSheet, Platform, ActivityIndicator, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"
import { useLocalSearchParams, Stack } from "expo-router";
import { useEvents } from "../../src/hooks/useEvents";

export default function EventDetailsScreen() {
    const { data: events = [], isPending, isError, error, refetch } = useEvents();
    const { id } = useLocalSearchParams<{ id: string }>();
    const eventid = Number(id);

    if (isPending) {
        return (
            <SafeAreaView style={styles.safeView}>
                <View style={styles.loadingContainer}><ActivityIndicator size="large" />
                    <Text style={styles.statusText}>Is loading...</Text>
                </View>
            </SafeAreaView>
        );
    };

    if (isError) {
        return (
            <SafeAreaView style={styles.safeView}>
                <View style={styles.loadingContainer}>
                    <Text style={styles.statusText}>Could not load events</Text>
                    <Text style={styles.errorText}>{error?.message}</Text>
                    <Pressable style={styles.button} onPress={() => refetch()}>
                        <Text style={styles.buttonText}>Try again</Text>
                    </Pressable>
                </View>
            </SafeAreaView>
        );
    };

    const event = events.find((item) => item.id === eventid);
    
    if (!event) {
        return (
            <SafeAreaView>
                <View style={styles.detailsTextContainer}>
                    <Text style={styles.text}>Event not found</Text>
                    <Text style={styles.text}>No event with id {id}.</Text>
                </View>
            </SafeAreaView>
        )
    };
    
    return (
        <SafeAreaView>
            <Stack.Screen options={{ title: event.title}} />
            <View style={styles.detailsTextContainer}>
                <Text style={styles.text}>Event title: "{event.title}"</Text>
                <Text style={styles.text}>Date: {event.date}; Place: "{event.place}"; Seats: {event.seats}</Text>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    detailsTextContainer: {
        paddingLeft: 16,
        paddingTop: Platform.OS === 'web' ? 8 : 50,
    },
    text: {
        margin: 8,
    },
    safeView: {
        flex: 1,
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'center',
    },
    statusText: {
        fontSize: 32,
        fontWeight: "bold",
        margin: 8,
    },
    errorText: {
        fontSize: 24,
        color: 'gray',
        margin: 8,
    },
    button: {
        minHeight: 44,
        backgroundColor: '#3677e0',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        margin: 8,
    },
    buttonText: {
        fontSize: 28,
    },
});