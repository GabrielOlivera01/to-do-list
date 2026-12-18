import useDetalhesTarefaScreenModel, { DetalhesTarefaScreenProps } from "./detalhesTarefaScreen.model";
import DetalhesTarefaScreenView from "./detalhesTarefaScreen.view";


export function DetalhesTarefaScreen(props: DetalhesTarefaScreenProps) {
    const model = useDetalhesTarefaScreenModel(props);

    return (
        <DetalhesTarefaScreenView {...model} />
    );
}