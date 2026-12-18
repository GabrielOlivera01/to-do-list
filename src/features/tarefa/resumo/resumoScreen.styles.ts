import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1E1E1E' },
    conteudo: { flex: 1, padding: 20 },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#F8F9FA', marginBottom: 20 },
    grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
    card: {
        width: '48%',
        backgroundColor: '#2C2C2C',
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
    },
    numero: { fontSize: 32, fontWeight: 'bold', color: '#F8F9FA', marginBottom: 4 },
    label: { color: '#888', fontSize: 14 },
});