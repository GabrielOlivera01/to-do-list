import useAjustesScreenModel from "./ajustesScreen.model";
import { AjustesScreenView } from "./ajustesScreen.view";


export function AjustesScreen() {
    const model = useAjustesScreenModel();

    return (
        <AjustesScreenView {...model} />
    );
}