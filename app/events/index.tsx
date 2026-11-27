import { useState } from "react";
import { FlatList, Text, TextInput, View, StyleSheet, Platform } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"
import { router } from "expo-router";
import { events } from "../../src/data/events";
import EventRow from "../../src/components/EventRow"

export default function EventsScreen() {
    const [savedIds, setSaveIds] = useState<number[]>([]);
    const toggleSaved = (id: number) => {
        if (savedIds.includes(id)) {
            setSaveIds(savedIds.filter((savedIds) => savedIds !== id));
        }
        else {
            setSaveIds([...savedIds, id]);
        }
    };
    const [search, setSearch] = useState("");
    const filteredEvents = events.filter((event) => {
        return (event.title.toLowerCase().includes(search.toLowerCase()))
    });
    return (
        <SafeAreaView style={styles.safeView}>
            <View style={styles.container}>
                <Text style={styles.topText}>Long-press an event to save it. Saved: {savedIds.length}</Text>
                <TextInput
                style={styles.topText}
                value={search}
                onChangeText={text => setSearch(text)}
                placeholder="Search events" />
                <FlatList
                ListEmptyComponent={<Text>No events match</Text>}
                data={filteredEvents}
                renderItem={({item}) => (
                    <EventRow
                        event={item}
                        onPress={() => router.push(`/events/${item.id}`)}
                        onLongPress={() => toggleSaved(item.id)}
                        isSaved={savedIds.includes(item.id)}
                    />
                )}
                keyExtractor={(item) => String(item.id)}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeView: {
        flex: 1,
    },
    container: {
        flex: 1,
        paddingTop: Platform.OS === 'web' ? 16 : 50,
    },
    topText: {
        paddingLeft: 8,
        marginBottom: 8,
    },
});