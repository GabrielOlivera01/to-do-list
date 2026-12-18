import { Text, View, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from './tarefaItem.styles';
import { TarefaItemModel } from './tarefaItem.model';


export function TarefaItemView({
    handleConfirmarExclusao,
    handleToggleCheckbox,
    marcadoVisual,
    onPressDetalhes,
    tarefa
}: TarefaItemModel) {

    return (
        <View style={styles.cardTarefa}>
            {/* 1. Botão dedicado exclusivamente ao Checkbox */}
            <Pressable
                onPress={handleToggleCheckbox}
                hitSlop={10}
                style={({ pressed }) => [
                    { padding: 4, marginRight: 8 },
                    pressed && { opacity: 0.6 },
                ]}
            >
                <Ionicons
                    name={marcadoVisual ? 'checkbox' : 'square-outline'}
                    size={26}
                    color={marcadoVisual ? styles.marcadoVisualTrue.color : styles.marcadoVisualFalse.color}
                />
            </Pressable>

            {/* 2. Tocar no texto agora abre os Detalhes (não conclui por acidente) */}
            <Pressable
                style={styles.areaTextoTarefa}
                onPress={onPressDetalhes}
                disabled={!onPressDetalhes}
            >
                <Text
                    style={[
                        styles.textoTarefa,
                        marcadoVisual && styles.textoConcluido,
                    ]}
                >
                    {tarefa.texto}
                </Text>
            </Pressable>

            {/* 3. Botão de Excluir */}
            <Pressable
                style={styles.botaoRemover}
                onPress={handleConfirmarExclusao}
                hitSlop={8}
            >
                <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
            </Pressable>
        </View>
    );
}