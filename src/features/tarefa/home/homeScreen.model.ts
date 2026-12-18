import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from '@/navigation/navigation';
import { useTarefaStore } from '@/store/useTarefaStore';
import { Tarefa } from '@/types/tarefa/tarefa';


export type HomeScreenModelProps = CompositeScreenProps<
    BottomTabScreenProps<TabParamList, 'Tarefas'>,
    NativeStackScreenProps<RootStackParamList>
>;


export default function useHomeScreenModel({ navigation }: HomeScreenModelProps) {
    const { tarefas, adicionarTarefa, alternarTarefa, removerTarefa } = useTarefaStore();
    const pendentes = tarefas.filter((item) => !item.concluida);

    function handleAbrirDetalhes(tarefa: Tarefa) {
        navigation.navigate('DetalhesTarefa', { tarefa });
    }


    return {
        adicionarTarefa,
        pendentes,
        alternarTarefa,
        removerTarefa,
        handleAbrirDetalhes
    };
}


export type HomeScreenModel = ReturnType<typeof useHomeScreenModel>;