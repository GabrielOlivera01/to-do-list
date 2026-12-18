import { View, Text, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './detalhesTarefaScreen.styles';
import { DetalhesTarefaScreenModel } from './detalhesTarefaScreen.model';


export default function DetalhesTarefaScreenView({ handleVoltar, tarefa, statusTexto }: DetalhesTarefaScreenModel) {

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.conteudo}>
                <Pressable style={styles.botaoVoltar} onPress={handleVoltar}>
                    <Ionicons name="arrow-back" size={24} color="#F8F9FA" />
                    <Text style={styles.textoVoltar}>Voltar</Text>
                </Pressable>

                <Text style={styles.titulo}>Detalhes da Tarefa</Text>

                <View style={styles.card}>
                    <Text style={styles.label}>Descrição:</Text>
                    <Text style={styles.valor}>{tarefa.texto}</Text>

                    <Text style={styles.label}>Status:</Text>
                    <Text style={[
                        styles.valor,
                        tarefa.concluida ? styles.statusConcluido : styles.statusPendente,
                    ]}>
                        {statusTexto}
                    </Text>

                    <Text style={styles.label}>ID de Criação:</Text>
                    <Text style={styles.valor}>{tarefa.id}</Text>
                </View>
            </View>
        </SafeAreaView>
    );
}