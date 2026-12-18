import { StyleSheet } from 'react-native'


export const styles = StyleSheet.create({
    cardTarefa: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#2C2C2C',
        padding: 16,
        borderRadius: 8,
        marginBottom: 12,
    },
    areaTextoTarefa: {
        flex: 1,
    },
    textoTarefa: {
        color: '#F8F9FA',
        fontSize: 16,
    },
    textoConcluido: {
        textDecorationLine: 'line-through',
        color: '#888',
    },
    botaoRemover: {
        marginLeft: 12,
        paddingVertical: 6,
        paddingHorizontal: 10,
        backgroundColor: '#3D2222',
        borderRadius: 6,
    },
    textoRemover: {
        color: '#FF6B6B',
        fontSize: 12,
        fontWeight: 'bold',
    },
    marcadoVisualTrue: { color: '#4ADE80' },
    marcadoVisualFalse: { color: '#B68328' }
});