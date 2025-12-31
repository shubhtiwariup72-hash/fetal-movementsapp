import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import ScreenView from '../utils/ScreenView';
import { Fonts } from '../utils/styles';
import { saveRecord } from '../utils/storage';
import { PastRecord } from '../camponent/RecordItem';
import SessionModal from '../camponent/SessionModal';
import Toast from 'react-native-toast-message';
import { BackHandler } from 'react-native';

const DMFScreen = () => {
  const navigation = useNavigation();

  // Handle hardware back press
  useEffect(() => {
    const onBackPress = () => {
      navigation.goBack();
      return true;
    };
    const backHandler = BackHandler.addEventListener('hardwareBackPress', onBackPress);
    return () => backHandler.remove();
  }, [navigation]);

  const [timerStarted, setTimerStarted] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [showSaveError, setShowSaveError] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  /* ===== Cleanup ===== */
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  /* ===== Start Timer ===== */
  const handleStartTimer = () => {
    if (!timerStarted || isPaused) {
      setTimerStarted(true);
      setIsPaused(false);
      if (!intervalRef.current) {
        intervalRef.current = setInterval(() => {
          setSeconds(prev => prev + 1);
        }, 1000);
      }
    }
  };

  /* ===== Pause Timer ===== */
  const handlePauseTimer = () => {
    setIsPaused(true);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  /* ===== Format Time ===== */
  const formatTime = (secs: number) => {
    const min = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const sec = (secs % 60)
      .toString()
      .padStart(2, '0');
    return `${min}:${sec}`;
  };

  /* ===== Save Record ===== */
  const handleSave = async () => {
    if (!timerStarted && !isPaused) {
      Toast.show({
        type: 'error',
        text1: 'Please start and pause the timer before saving.',
        position: 'top',
        text1Style: { color: 'red', fontSize: 14, fontFamily: Fonts.medium },
        visibilityTime: 2000,
      });
      return;
    }
    setTimerStarted(false);
    setIsPaused(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    // Prepare record data
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const min = Math.floor(seconds / 60).toString().padStart(2, '0');
    const sec = (seconds % 60).toString().padStart(2, '0');
    const record: PastRecord = {
      id: now.getTime().toString(),
      day: days[now.getDay()],
      date: now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      time: `${min}:${sec} min`,
      timestamp: now.getTime(),
    };
    await saveRecord(record);
    setSeconds(0);
    navigation.navigate('Home' as never);
  };

  /* ===== UI ===== */
  return (
    <ScreenView>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image source={require('../assests/image/Backicon.png')} />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Record DFM</Text>

        <TouchableOpacity onPress={() => setShowInfo(true)}>
          <Image
            source={require('../assests/image/Infoicon.png')}
            style={styles.infoIcon}
          />
        </TouchableOpacity>

      </View>

      {/* Body */}
      <LinearGradient
        colors={['#F7F5FD', '#FDEDFB']}
        locations={[0.35, 1]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.body}
      >
        {/* Bubble */}
        <View style={styles.bubble}>
          <Text style={styles.bubbleText}>
            Stop recording after{'\n'}10 kicks
          </Text>
          <View style={styles.bubbleArrow} />
        </View>

        {/* Timer */}
        <View style={styles.timerContainer}>
          <Image
            source={require('../assests/image/TimmerBackImage.png')}
            style={styles.timerBg}
            resizeMode="contain"
          />
          <View style={styles.timerTextWrapper}>
            <Text style={styles.timerText}>
              {formatTime(seconds)}
            </Text>
          </View>
        </View>

        {/* Play / Pause */}
        {(!timerStarted || isPaused) ? (
          <TouchableOpacity
            style={styles.stopWrapper}
            onPress={handleStartTimer}
          >
            <Image
              source={require('../assests/image/Play.png')}
              style={{ width: 28, height: 28 }}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.stopWrapper}
            onPress={handlePauseTimer}
          >
            <View style={styles.stopBtn} />
          </TouchableOpacity>
        )}

        {/* Save */}
        <View style={{ position: 'absolute', bottom: 40 }}>
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.footerText}>
              What if I am not getting{'\n'}enough kicks?
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
      <SessionModal
        visible={showInfo}
        onClose={() => setShowInfo(false)}
      />
    </ScreenView>
  );
};

export default DMFScreen;

const styles = StyleSheet.create({
  /* ===== Header ===== */
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
  },

  headerTitle: {
    fontFamily: Fonts.bold,
    fontSize: 18,
    color: '#121212',
  },

  infoIcon: {
    width: 20,
    height: 20,
  },

  /* ===== Body ===== */
  body: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 40,
  },

  /* ===== Bubble ===== */
  bubble: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 36,
    padding: 16,
    marginTop: '15%'
  },

  bubbleText: {
    fontFamily: Fonts.semiBold,
    fontSize: 24,
    textAlign: 'center',
    color: '#121212',
  },

  bubbleArrow: {
    position: 'absolute',
    bottom: -8,
    width: 20,
    height: 17,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '45deg' }],
  },

  /* ===== Timer ===== */
  timerContainer: {
    width: 260,
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },

  timerBg: {
    width: '100%',
    height: '100%',
  },

  timerTextWrapper: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
  },

  timerText: {
    fontFamily: Fonts.bold,
    fontSize: 40,
    color: '#EC523D',
    letterSpacing: 0.5,
  },

  /* ===== Stop Button ===== */
  stopWrapper: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
    // marginBottom: 32,
  },

  stopBtn: {
    width: 28,
    height: 28,
    backgroundColor: '#2E2E2E',
    borderRadius: 6,
  },

  /* ===== Save Button ===== */
  saveBtn: {
    width: 350,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#121212',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },

  saveText: {
    fontFamily: Fonts.semiBold,
    fontSize: 16,
    color: '#121212',
    letterSpacing: 0.2,
  },

  /* ===== Footer ===== */
  footerText: {
    fontFamily: Fonts.medium,
    fontSize: 14,
    color: '#121212',
    textAlign: 'center',
    textDecorationLine: 'underline',
    lineHeight: 20,
    letterSpacing: 0.2,
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(150,150,150,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },

  closeCircle: {
    position: 'absolute',
    top: 40,
    right: 24,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#D9D9D9',
    justifyContent: 'center',
    alignItems: 'center',
  },

  closeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },

  card: {
    width: '100%',
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    paddingBottom: 8,
    overflow: 'hidden',
  },

  titlePill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 16,
    margin: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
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

  pointLight: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#FFFFFF',
  },

  pointGrey: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: '#F3F3F3',
  },

  pointText: {
    fontFamily: Fonts.medium,
    fontSize: 14,
    color: '#121212',
    lineHeight: 20,
  },

  bold: {
    fontFamily: Fonts.bold,
  },


});
