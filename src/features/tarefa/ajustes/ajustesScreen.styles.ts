import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1E1E1E' },
    conteudo: { flex: 1, padding: 20 },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#F8F9FA', marginBottom: 20 },
    opcaoDanger: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        backgroundColor: '#2C2C2C',
        padding: 16,
        borderRadius: 8,
    },
    textoDanger: { color: '#FF6B6B', fontSize: 16, fontWeight: 'bold' },
});