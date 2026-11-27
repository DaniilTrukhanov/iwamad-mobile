import { Text, Pressable, StyleSheet } from 'react-native';
import type { CampusEvent } from '../../src/data/events';

type EventRowProps = {
    event: CampusEvent;
    onPress: () => void;
    onLongPress: () => void;
    isSaved: boolean;
};

export default function EventRow({ event, onPress, onLongPress, isSaved }: EventRowProps) {
    return (
        <Pressable style={({ pressed }) => [styles.card, pressed && styles.cardPressed]} onPress={onPress} onLongPress={onLongPress}>
            <Text style={styles.title}>{event.title}</Text>
            <Text style={styles.details}>{event.date}, {event.place}</Text>
            {isSaved && <Text>★ Saved</Text>}
        </Pressable>
    );
}

const styles = StyleSheet.create({
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#222'
    },
    details: {
        fontSize: 14,
        color: 'gray'
    },
    card: {
        padding: 16,
        marginBottom: 8,
        borderRadius: 10,
        backgroundColor: '#f2f2f2',
        minHeight: 44
    },
    cardPressed: {
        backgroundColor: '#e0e0e0',
        borderWidth: 1,
        borderColor: '#999'
    }
})