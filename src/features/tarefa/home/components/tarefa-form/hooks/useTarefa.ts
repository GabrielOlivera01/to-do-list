import { useForm } from "react-hook-form";
import { TarefaSchema, tarefaSchema } from '@/types/tarefa/tarefa.schema'
import { zodResolver } from "@hookform/resolvers/zod";


interface UseTarefaProps {
    onAdicionar: (texto: string) => void;
}


//Hook Form configurado com zodResolver
export default function useTarefa({ onAdicionar }: UseTarefaProps) {
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<TarefaSchema>({
        resolver: zodResolver(tarefaSchema),
        defaultValues: { texto: '' }
    });

    function handleFormSubmit(data: TarefaSchema) {
        onAdicionar(data.texto.trim());
        reset();
    }


    return {
        control,
        errors,
        submitForm: () => handleSubmit(handleFormSubmit)() //Já entrega a função pronta para o onPress
    };
}