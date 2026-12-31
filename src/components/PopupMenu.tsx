import { useEffect, useRef } from 'react';
import {
    Animated,
    Modal,
    Text, TouchableOpacity, TouchableWithoutFeedback,
    View,
} from 'react-native';
import { styles } from '../constants/theme';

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
                                            { color: option.color ?? "#631eb2"},//'#333' },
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