import { Tarefa } from "@/types/tarefa/tarefa";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface TarefaStore {
    tarefas: Tarefa[];
    adicionarTarefa: (texto: string) => void;
    alternarTarefa: (id: string) => void;
    removerTarefa: (id: string) => void;
    limparConcluidas: () => void;
    limparTudo: () => void;
}


export const useTarefaStore = create<TarefaStore>()(
    persist(
        (set) => ({
            tarefas: [],


            adicionarTarefa: (texto) =>
                set((state) => ({
                    tarefas: [
                        { id: String(Date.now()), texto, concluida: false },
                        ...state.tarefas
                    ]
                })),

            alternarTarefa: (id) =>
                set((state) => ({
                    tarefas: state.tarefas.map((item) =>
                        item.id === id ? { ...item, concluida: !item.concluida } : item
                    )
                })),

            removerTarefa: (id) =>
                set((state) => ({
                    tarefas: state.tarefas.filter((item) => item.id !== id)
                })),

            limparConcluidas: () =>
                set((state) => ({
                    tarefas: state.tarefas.filter((item) => !item.concluida)
                })),

            limparTudo: () => set({ tarefas: [] })
        }),
        {
            name: '@meu-app:tarefas',
            storage: createJSONStorage(() => AsyncStorage)
        }
    )
);