import { useState } from "react";
import { FlatList, Text, TextInput, View, StyleSheet, Platform, ActivityIndicator, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { useEvents } from "../../src/hooks/useEvents";
import EventRow from "../../src/components/EventRow";

export default function EventsScreen() {
    const { data: events = [], isPending, isError, error, refetch, isFetching } = useEvents(); 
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
                refreshing={isFetching}
                onRefresh={ () => refetch() }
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
    errorText: {
        fontSize: 24,
        color: 'gray',
        margin: 8,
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
    button: {
        margin: 8,
        minHeight: 44,
        backgroundColor: '#3677e0',
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonText: {
        fontSize: 28,
    },
});