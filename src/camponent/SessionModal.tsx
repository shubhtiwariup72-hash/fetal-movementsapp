import React from 'react';
import {
    Modal,
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Image,
} from 'react-native';
import { Fonts } from '../utils/styles';

interface SessionModalProps {
    visible: boolean;
    onClose: () => void;
}

const SessionModal: React.FC<SessionModalProps> = ({
    visible,
    onClose,
}) => {
    return (
        <Modal
            visible={visible}
            transparent
            animationType="fade"
            onRequestClose={onClose}
        >
            <View style={styles.overlay}>


                <TouchableOpacity style={styles.closeCircle} onPress={onClose}>
                    <Image source={require('../assests/image/closeIcon.png')} style={{ height: '100%', width: '100%' }} />
                </TouchableOpacity>


                <View
                    style={{
                        borderWidth: 1,
                        borderColor: '#fff',
                        padding: 6,
                        borderRadius: 16,
                        backgroundColor: 'rgba(255, 255, 255, 0.11)',
                        width: '100%',
                    }}
                >

                    <View style={styles.titlePill}>
                        <Text style={styles.titleIcon}>👣</Text>
                        <Text style={styles.titleText}>
                            Steps to count fetal kicks
                        </Text>
                    </View>




                    <View style={styles.card}>
                        <ScrollView showsVerticalScrollIndicator={false}>
                            <View style={styles.rowWhite}>
                                <Text style={styles.text}>
                                    <Text style={styles.bold}>1. Choose a time</Text> when you are
                                    <Text style={styles.bold}> least distracted</Text> or when you
                                    typically <Text style={styles.bold}>feel the fetus move</Text>.
                                </Text>
                            </View>

                            <View style={styles.rowGrey}>
                                <Text style={styles.text}>
                                    <Text style={styles.bold}>2. Get comfortable.</Text> Lie on your
                                    <Text style={styles.bold}> left side</Text> or sit with your feet
                                    propped up.
                                </Text>
                            </View>

                            <View style={styles.rowWhite}>
                                <Text style={styles.text}>
                                    <Text style={styles.bold}>3. Place your hands</Text> on your belly.
                                </Text>
                            </View>

                            <View style={styles.rowGrey}>
                                <Text style={styles.text}>
                                    <Text style={styles.bold}>4. Start a timer</Text> or watch the clock.
                                </Text>
                            </View>

                            <View style={styles.rowWhite}>
                                <Text style={styles.text}>
                                    <Text style={styles.bold}>5. Count</Text> each kick until you reach
                                    <Text style={styles.bold}> 10 kicks / flutters / swishes / rolls</Text>.
                                </Text>
                            </View>

                            <View style={[styles.rowGrey, { paddingBottom: 10 }]}>
                                <Text style={styles.text}>
                                    <Text style={styles.bold}>6. Once you reach 10 kicks</Text>, note how
                                    many <Text style={styles.bold}>minutes</Text> it took.
                                </Text>
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default SessionModal;
const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(160,160,160,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 16,
    },

    closeCircle: {
        position: 'absolute',
        top: '14%',
        right: 24,
        width: 44,
        height: 44,
        borderRadius: 22,
    },

    closeText: {
        fontSize: 18,
        fontWeight: '600',
    },

    card: {
        width: '100%',
        maxHeight: '100%',
        backgroundColor: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
    },

    titlePill: {
        flexDirection: 'row',
        alignItems: 'center',
        // margin: 8,
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        backgroundColor: '#FFFFFF',
        width: '100%',
        alignSelf: 'center',
        marginBottom: 8
    },

    titleIcon: {
        fontSize: 18,
        marginRight: 8,
    },

    titleText: {
        fontFamily: Fonts.bold,
        fontSize: 16,
        color: '#121212',
    },

    rowWhite: {
        padding: 16,
        backgroundColor: '#FFFFFF',
    },

    rowGrey: {
        padding: 16,
        backgroundColor: '#F3F3F3',
    },

    text: {
        fontFamily: Fonts.medium,
        fontSize: 14,
        lineHeight: 20,
        color: '#121212',
    },

    bold: {
        fontFamily: Fonts.bold,
    },
});
