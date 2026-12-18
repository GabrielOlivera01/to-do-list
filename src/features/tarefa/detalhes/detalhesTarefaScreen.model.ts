import { RootStackParamList } from "@/navigation/navigation";
import { NativeStackScreenProps } from "@react-navigation/native-stack";


export type DetalhesTarefaScreenProps = NativeStackScreenProps<RootStackParamList, 'DetalhesTarefa'>;


export default function useDetalhesTarefaScreenModel({ route, navigation }: DetalhesTarefaScreenProps) {

    // Recupera o parâmetro enviado na navegação com tipagem automática
    const { tarefa } = route.params;


    return {
        handleVoltar: () => navigation.goBack(),
        tarefa,
        statusTexto: tarefa.concluida ? 'Concluída' : 'Pendente'
    };
}


export type DetalhesTarefaScreenModel = ReturnType<typeof useDetalhesTarefaScreenModel>;