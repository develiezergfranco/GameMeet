import { TouchableOpacity, TouchableOpacityProps, Text, StyleSheet } from "react-native";
type ButtonProps = TouchableOpacityProps & { label: string }

export function Button({ label, ...rest }: ButtonProps) {
    return (
        <TouchableOpacity {...rest}>
            <Text style={styles.buttonScheduleTXT}>{label}</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create ({
    buttonScheduleTXT: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#DDE3F0',
    }
})