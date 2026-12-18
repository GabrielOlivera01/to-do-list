import { Text, View, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TarefaItem } from '@/features/tarefa/home/components/tarefa-item/TarefaItem';
import { styles } from './concluidasScreen.styles'
import { ConcluidasScreenModel } from './concluidasScreen.model';


export function ConcluidasScreenView({
    concluidas,
    alternarTarefa,
    limparConcluidas,
    removerTarefa
}: ConcluidasScreenModel) {

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.conteudo}>
                <View style={styles.header}>
                    <Text style={styles.titulo}>Concluídas</Text>
                    {concluidas.length > 0 && (
                        <Pressable onPress={limparConcluidas}>
                            <Text style={styles.botaoLimpar}>Limpar</Text>
                        </Pressable>
                    )}
                </View>

                <FlatList
                    data={concluidas}
                    keyExtractor={(item) => item.id}
                    ListEmptyComponent={
                        <Text style={styles.listaVazia}>Nenhuma tarefa concluída ainda.</Text>
                    }
                    renderItem={({ item }) => (
                        <TarefaItem
                            tarefa={item}
                            onAlternar={alternarTarefa}
                            onRemover={removerTarefa}
                        />
                    )}
                />
            </View>
        </SafeAreaView>
    );
}