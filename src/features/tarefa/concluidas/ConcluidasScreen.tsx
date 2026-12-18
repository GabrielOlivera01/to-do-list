import useConcluidasScreenModel from "./concluidasScreen.model";
import { ConcluidasScreenView } from "./concluidasScreen.view";


export function ConcluidasScreen() {
    const model = useConcluidasScreenModel();

    return (
        <ConcluidasScreenView {...model} />
    );
}