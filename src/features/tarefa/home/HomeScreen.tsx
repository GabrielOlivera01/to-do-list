import useHomeScreenModel, { HomeScreenModelProps } from "./homeScreen.model";
import HomeScreenView from "./homeScreen.view";


export function HomeScreen(props: HomeScreenModelProps) {
    const model = useHomeScreenModel(props);

    return (
        <HomeScreenView {...model} />
    );
}