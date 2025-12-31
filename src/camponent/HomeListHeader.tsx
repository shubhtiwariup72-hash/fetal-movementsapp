import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ImageBackground,
  TouchableOpacity,
} from 'react-native';
import { Fonts } from '../utils/styles';
import { useNavigation } from '@react-navigation/native';
import App from '../../App';

const HomeListHeader = () => {
  const navigation = useNavigation();

  return (
    <View>


      <View style={styles.container}>
        <View style={styles.header}>
          <View><Text style={{ width: 62 }}>{""}</Text></View>
          <View>
            <Text style={styles.headerTitle}>DFM (Kick counter)</Text>
          </View>
          <View style={styles.headerRight}>
            <Image
              source={require('../assests/image/Image1.png')}
              style={styles.headerIcon}
            />
            <Text style={styles.headerCount}>0</Text>
          </View>
        </View>
      </View>
      <View style={styles.emptyTextContainer}></View>


      <View style={styles.Homecontainer}>

        <View style={styles.cardContainer}>
          <ImageBackground
            source={require('../assests/image/HomeSwiperImage.jpg')}
            style={styles.cardImage}
            imageStyle={styles.cardImageStyle}
          >
            <View style={styles.overlayImage}>
              <Image
                source={require('../assests/image/imgeoverlay.png')}
                style={{ height: '100%', width: '100%' }}
              />

            </View>

            <View style={styles.cardTopRow}>
              <View style={styles.leapRow}>
                <Image
                  source={require('../assests/image/Leaparticle.png')}
                  style={styles.leapLogo}
                />
              </View>

              <TouchableOpacity style={styles.saveBtn}>
                <Image
                  source={require('../assests/image/BookmarkIcon.png')}
                  resizeMode='contain'
                  style={styles.saveIcon}
                />
                <Text style={styles.saveText}>Save</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cardBottomRow}>
              <Text style={styles.cardTitle}>DFM (fetal movement)</Text>
            </View>
          </ImageBackground>
        </View>

        <TouchableOpacity
          style={styles.recordBtn}
          onPress={() => navigation.navigate('DMF' as never)}
        >
          <Text style={styles.recordText}>Record fetal movement</Text>
        </TouchableOpacity>


        <View style={styles.sectionTitleContainer}>
          <Text style={styles.sectionTitle}>Past records</Text>
        </View>
      </View>

    </View>
  );
};

export default HomeListHeader;
const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
    marginTop: 12,
    paddingHorizontal: 16,
  },
  Homecontainer: {
    paddingHorizontal: 16
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 18,
    fontFamily: Fonts.bold,
    color: '#121212',
    alignSelf: 'center',
    letterSpacing: 0.2,
  },
  emptyTextContainer: {
    borderBottomWidth: 1,
    borderStyle: 'dashed',
    borderBottomColor: '#E5E5E5',

  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EFEFEF',
    borderRadius: 48,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },

  headerIcon: {
    width: 24,
    height: 24,
    marginRight: 4,
  },

  headerCount: {
    fontSize: 14,
    fontFamily: Fonts.medium,
    color: '#121212',
  },

  cardContainer: {
    marginTop: 14,
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 6,
  },

  cardImage: {
    height: 160,
    justifyContent: 'space-between',
  },

  cardImageStyle: {
    borderRadius: 16,
  },

  overlayImage: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
  },

  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
  },

  leapRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  leapLogo: {
    width: 102,
    height: 24,
    marginRight: 6,
  },

  articlesLabel: {
    color: '#fff',
    fontSize: 12,
    fontFamily: Fonts.medium,
  },

  saveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  saveIcon: {
    width: 16,
    height: 16,
    marginRight: 4,
  },

  saveText: {
    fontSize: 12,
    fontFamily: Fonts.medium,
    color: '#121212',
    letterSpacing: 0.2,
  },

  cardBottomRow: {
    padding: 16,
  },

  cardTitle: {
    color: '#fff',
    fontSize: 16,
    fontFamily: Fonts.bold,
    letterSpacing: 0.2,
  },

  recordBtn: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#121212',
    borderRadius: 24,
    paddingVertical: 14,
    alignItems: 'center',
  },

  recordText: {
    fontSize: 16,
    fontFamily: Fonts.semiBold,
    color: '#121212',
    letterSpacing: 0.2,
  },

  sectionTitleContainer: {
    marginTop: 20,
    marginBottom: 10
  },

  sectionTitle: {
    fontSize: 16,
    fontFamily: Fonts.semiBold,
    color: '#121212',
    letterSpacing: 0.2,
  },
});
