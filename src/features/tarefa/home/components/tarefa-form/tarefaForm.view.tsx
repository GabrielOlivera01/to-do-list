import { Text, View, TextInput, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '@/features/tarefa/home/components/tarefa-form/tarefaForm.styles';
import { Controller } from 'react-hook-form';
import { TarefaFormModel } from './tarefaForm.model';


export function TarefaFormView({
    control,
    errorsTexto,
    errorsTextoMsg,
    submitForm
}: TarefaFormModel) {

    return (
        <View style={{ marginBottom: 24 }}>
            <View style={styles.formContainer}>
                <Controller
                    control={control}
                    name="texto"
                    render={({ field: { onChange, onBlur, value } }) => (
                        <TextInput
                            style={[
                                styles.input,
                                errorsTexto && { borderWidth: 1, borderColor: '#FF6B6B' },
                            ]}
                            placeholder="Digite uma nova tarefa..."
                            placeholderTextColor="#888"
                            value={value}
                            onBlur={onBlur}
                            onChangeText={onChange}
                            onSubmitEditing={submitForm}
                            returnKeyType="done"
                        />
                    )}
                />

                <Pressable style={styles.botaoAdicionar} onPress={submitForm}>
                    <Ionicons name="add" size={26} color="#FFF" />
                </Pressable>
            </View>

            {errorsTexto && (
                <Text style={{ color: '#FF6B6B', fontSize: 12, marginTop: -16 }}>
                    {errorsTextoMsg}
                </Text>
            )}
        </View>
    );
}