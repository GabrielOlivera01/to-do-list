import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './ajustesScreen.styles'
import { Text, View, Pressable } from 'react-native';
import { AjustesScreenModel } from './ajustesScreen.model';


export function AjustesScreenView({ confirmarExclusao }: AjustesScreenModel) {
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.conteudo}>
                <Text style={styles.titulo}>Ajustes</Text>

                <Pressable style={styles.opcaoDanger} onPress={confirmarExclusao}>
                    <Ionicons name="trash-outline" size={22} color="#FF6B6B" />
                    <Text style={styles.textoDanger}>Apagar todas as tarefas</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}