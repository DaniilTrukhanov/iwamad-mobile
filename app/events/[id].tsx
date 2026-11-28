import { Text, View, StyleSheet, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"
import { useLocalSearchParams, Stack } from "expo-router";
import { events } from "../../src/data/events"

export default function EventDetailsScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const eventid = Number(id);
    const event = events.find((item) => item.id === eventid);
    if (!event) {
        return (
            <SafeAreaView>
                <View style={styles.detailsTextContainer}>
                    <Text style={styles.text}>Event not found</Text>
                    <Text style={styles.text}>No event with ID: {id}.</Text>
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
});