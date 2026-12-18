import useResumoScreenModel from "./resumoScreen.model";
import ResumoScreenView from "./resumoScreen.view";


export function ResumoScreen() {
    const model = useResumoScreenModel();

    return (
        <ResumoScreenView {...model} />
    );
}