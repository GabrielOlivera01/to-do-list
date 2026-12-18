import { useTarefaStore } from '@/store/useTarefaStore';


export default function useConcluidasScreenModel() {
    const { tarefas, alternarTarefa, removerTarefa, limparConcluidas } = useTarefaStore();
    const concluidas = tarefas.filter((item) => item.concluida);


    return {
        concluidas,
        alternarTarefa,
        removerTarefa,
        limparConcluidas
    };
}


export type ConcluidasScreenModel = ReturnType<typeof useConcluidasScreenModel>;