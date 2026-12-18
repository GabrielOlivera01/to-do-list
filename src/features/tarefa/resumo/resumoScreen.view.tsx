import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { styles } from './resumoScreen.styles';
import { ResumoScreenModel } from './resumoScreen.model';


export default function ResumoScreenView({
    concluidas,
    pendentes,
    percentual,
    total
}: ResumoScreenModel) {

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.conteudo}>
                <Text style={styles.titulo}>Resumo</Text>

                <View style={styles.grid}>
                    <View style={styles.card}>
                        <Text style={styles.numero}>{total}</Text>
                        <Text style={styles.label}>Total</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={[styles.numero, { color: '#B68328' }]}>{pendentes}</Text>
                        <Text style={styles.label}>Pendentes</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={[styles.numero, { color: '#4ADE80' }]}>{concluidas}</Text>
                        <Text style={styles.label}>Concluídas</Text>
                    </View>

                    <View style={styles.card}>
                        <Text style={styles.numero}>{percentual}%</Text>
                        <Text style={styles.label}>Progresso</Text>
                    </View>
                </View>
            </View>
        </SafeAreaView>
    );
}