import { TarefaFormProps, useTarefaForm } from "./tarefaForm.model";
import { TarefaFormView } from "./tarefaForm.view";


export function TarefaForm(props: TarefaFormProps) {
    const model = useTarefaForm(props);

    return (
        <TarefaFormView {...model} />
    );
}