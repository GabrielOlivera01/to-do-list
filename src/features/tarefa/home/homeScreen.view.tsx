import { Text, View, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TarefaForm } from '@/features/tarefa/home/components/tarefa-form/TarefaForm';
import { TarefaItem } from '@/features/tarefa/home/components/tarefa-item/TarefaItem';
import { styles } from './homeScreen.styles';
import { HomeScreenModel } from './homeScreen.model';


export default function HomeScreenView({
    adicionarTarefa,
    alternarTarefa,
    pendentes,
    removerTarefa,
    handleAbrirDetalhes
}: HomeScreenModel) {

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.conteudo}>
                <Text style={styles.titulo}>Minhas Tarefas</Text>

                <TarefaForm onAdicionar={adicionarTarefa} />

                <FlatList
                    data={pendentes}
                    keyExtractor={(item) => item.id}
                    ListEmptyComponent={
                        <Text style={styles.listaVazia}>Nenhuma tarefa pendente!</Text>
                    }
                    renderItem={({ item }) => (
                        <TarefaItem
                            tarefa={item}
                            onAlternar={alternarTarefa}
                            onRemover={removerTarefa}
                            onPressDetalhes={() => handleAbrirDetalhes(item)}
                        />
                    )}
                />

            </View>
        </SafeAreaView>
    );
}