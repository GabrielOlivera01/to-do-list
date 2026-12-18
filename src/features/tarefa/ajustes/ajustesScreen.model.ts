import { Alert } from 'react-native';
import { useTarefaStore } from '@/store/useTarefaStore';


export default function useAjustesScreenModel() {
    const limparTudo = useTarefaStore((state) => state.limparTudo);

    function confirmarExclusao() {
        Alert.alert(
            'Zerar aplicativo',
            'Tem certeza que deseja apagar todas as tarefas salvas?',
            [
                { text: 'Cancelar', style: 'cancel' },
                { text: 'Apagar tudo', style: 'destructive', onPress: limparTudo },
            ]
        );
    }


    return {
        confirmarExclusao
    }
}


export type AjustesScreenModel = ReturnType<typeof useAjustesScreenModel>;