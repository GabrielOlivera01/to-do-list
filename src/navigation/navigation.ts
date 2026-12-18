import { Tarefa } from "@/types/tarefa/tarefa";
import { NavigatorScreenParams } from '@react-navigation/native';


export type TabParamList = {
    Tarefas: undefined;
    Concluidas: undefined;
    Resumo: undefined;
    Ajustes: undefined;
}

export type RootStackParamList = {
    MainTabs: NavigatorScreenParams<TabParamList>;
    DetalhesTarefa: { tarefa: Tarefa }; //Exige o objeto tarefa ao navegar
}