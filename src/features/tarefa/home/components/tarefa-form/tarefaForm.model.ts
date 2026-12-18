import useTarefa from './hooks/useTarefa';


export interface TarefaFormProps {
    onAdicionar: (texto: string) => void;
}


export function useTarefaForm({ onAdicionar }: TarefaFormProps) {
    const { control, errors, submitForm } = useTarefa({ onAdicionar });


    return {
        control,
        submitForm,
        errorsTexto: errors.texto,
        errorsTextoMsg: errors.texto?.message,
    };
}


export type TarefaFormModel = ReturnType<typeof useTarefaForm>;