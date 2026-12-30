import { useEffect, useRef } from 'react';
import {
    Animated,
    Modal,
    StyleSheet,
    Text, TouchableOpacity, TouchableWithoutFeedback,
    View,
} from 'react-native';

export interface PopupMenuOption {
    label: string;
    color?: string;
    onPress?: () => void;
}

interface PopupMenuProps {
    visible: boolean;
    onClose: () => void;
    options?: PopupMenuOption[];
}

export default function PopupMenu({
    visible,
    onClose,
    options = [],
}: PopupMenuProps) {
    const opacity = useRef(new Animated.Value(0)).current;
    const translateY = useRef(new Animated.Value(15)).current;

    useEffect(() => {
        if (visible) {
            Animated.parallel([
                Animated.timing(opacity, {
                    toValue: 1,
                    duration: 180,
                    useNativeDriver: true,
                }),
                Animated.spring(translateY, {
                    toValue: 0,
                    useNativeDriver: true,
                    friction: 8,
                }),
            ]).start();
        } else {
            opacity.setValue(0);
            translateY.setValue(15);
        }
    }, [visible, opacity, translateY]);

    const handlePress = (action?: () => void) => {
        onClose();
        action?.();
    };

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            onRequestClose={onClose}
            statusBarTranslucent
        >
            <TouchableWithoutFeedback onPress={onClose}>
                <View style={styles.overlay}>
                    <TouchableWithoutFeedback>
                        <Animated.View
                            style={[
                                styles.menu,
                                {
                                    opacity,
                                    transform: [{ translateY }],
                                },
                            ]}
                        >
                            {options.map((option, index) => (
                                <TouchableOpacity
                                    key={`${option.label}-${index}`}
                                    style={styles.option}
                                    activeOpacity={0.6}
                                    onPress={() => handlePress(option.onPress)}
                                >

                                    <Text
                                        style={[
                                            styles.optionText,
                                            { color: option.color ?? '#333' },
                                        ]}
                                    >
                                        {option.label}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </Animated.View>
                    </TouchableWithoutFeedback>
                </View>
            </TouchableWithoutFeedback>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.35)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    menu: {
        width: '85%',
        maxWidth: 320,
        backgroundColor: '#fff',
        borderRadius: 16,
        paddingVertical: 8,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.2,
        shadowRadius: 10,
    },
    option: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        paddingHorizontal: 20,
        gap: 14,
    },
    optionText: {
        fontSize: 16,
        fontWeight: '500',
    },
});
