import { useTarefaStore } from '@/store/useTarefaStore';


export default function useResumoScreenModel() {
    const tarefas = useTarefaStore((state) => state.tarefas);

    const total = tarefas.length;
    const concluidas = tarefas.filter((t) => t.concluida).length;
    const pendentes = total - concluidas;
    const percentual = total > 0 ? Math.round((concluidas / total) * 100) : 0;


    return {
        total,
        pendentes,
        concluidas,
        percentual
    };
}


export type ResumoScreenModel = ReturnType<typeof useResumoScreenModel>;