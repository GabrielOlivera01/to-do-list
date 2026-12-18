import { StyleSheet } from 'react-native';


export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#1E1E1E' },
    conteudo: { flex: 1, padding: 20 },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
    titulo: { fontSize: 28, fontWeight: 'bold', color: '#F8F9FA' },
    botaoLimpar: { color: '#FF6B6B', fontSize: 14, fontWeight: 'bold' },
    listaVazia: { color: '#888', textAlign: 'center', marginTop: 40, fontSize: 16 },
});