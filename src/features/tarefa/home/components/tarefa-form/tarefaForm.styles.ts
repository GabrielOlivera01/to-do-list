import { StyleSheet } from 'react-native'

export const styles = StyleSheet.create({
    formContainer: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 24,
    },
    input: {
        flex: 1,
        backgroundColor: '#2C2C2C',
        color: '#FFF',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 8,
        fontSize: 16,
    },
    botaoAdicionar: {
        backgroundColor: '#B68328',
        justifyContent: 'center',
        alignItems: 'center',
        width: 50,
        borderRadius: 8,
    },
    textoBotaoAdicionar: {
        color: '#FFF',
        fontSize: 24,
        fontWeight: 'bold',
    },
});