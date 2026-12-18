import useTarefaItemModel, { TarefaItemProps } from "./tarefaItem.model";
import { TarefaItemView } from "./tarefaItem.view";

export function TarefaItem(props: TarefaItemProps) {
    const model = useTarefaItemModel(props);

    return (
        <TarefaItemView {...model} />
    );
}