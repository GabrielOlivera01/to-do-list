import { Tarefa } from '@/types/tarefa/tarefa';
import { useState, useEffect } from 'react';
import { Alert } from 'react-native';


export interface TarefaItemProps {
    tarefa: Tarefa;
    onAlternar: (id: string) => void;
    onRemover: (id: string) => void;
    onPressDetalhes?: () => void;
}


export default function useTarefaItemModel({
    tarefa,
    onAlternar,
    onRemover,
    onPressDetalhes
}: TarefaItemProps) {

    // Estado visual local para mostrar o riscado antes de mover de aba
    const [marcadoVisual, setMarcadoVisual] = useState(tarefa.concluida);

    useEffect(() => {
        setMarcadoVisual(tarefa.concluida);
    }, [tarefa.concluida]);

    function handleToggleCheckbox() {
        const novoStatus = !marcadoVisual;
        setMarcadoVisual(novoStatus);

        // Aguarda 600ms para o usuário ver o check verde e o risco antes de mover
        setTimeout(() => {
            onAlternar(tarefa.id);
        }, 600);
    }

    // Diálogo nativo de confirmação antes de excluir
    function handleConfirmarExclusao() {
        Alert.alert(
            'Excluir tarefa',
            `Deseja realmente excluir "${tarefa.texto}"?`,
            [
                {
                    text: 'Cancelar',
                    style: 'cancel',
                },
                {
                    text: 'Excluir',
                    style: 'destructive', // Deixa o botão vermelho no iOS
                    onPress: () => onRemover(tarefa.id),
                },
            ],
            { cancelable: true } // Permite fechar tocando fora do alerta no Android
        );
    }


    return {
        tarefa,
        marcadoVisual,
        handleToggleCheckbox,
        handleConfirmarExclusao,
        onPressDetalhes
    };
}


export type TarefaItemModel = ReturnType<typeof useTarefaItemModel>;