import { StyleSheet } from "react-native";


export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1E1E1E' },
    conteudo: { flex: 1, padding: 20 },
    botaoVoltar: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 24 },
    textoVoltar: { color: '#F8F9FA', fontSize: 16 },
    titulo: { fontSize: 24, fontWeight: 'bold', color: '#F8F9FA', marginBottom: 20 },
    card: { backgroundColor: '#2C2C2C', padding: 20, borderRadius: 8, gap: 12 },
    label: { color: '#888', fontSize: 12, textTransform: 'uppercase' },
    valor: { color: '#F8F9FA', fontSize: 16, marginBottom: 8 },
    statusConcluido: { color: '#4ADE80' }, statusPendente: { color: '#B68328' }
});