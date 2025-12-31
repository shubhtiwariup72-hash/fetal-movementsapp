import React, { useEffect, useState } from 'react';
import { BackHandler, Platform } from 'react-native';
import { StyleSheet, FlatList, Text, View } from 'react-native';
import ScreenView from '../utils/ScreenView';
import HomeListHeader from '../camponent/HomeListHeader';
import RecordItem from '../camponent/RecordItem';
import { getRecords } from '../utils/storage';
import { Fonts } from '../utils/styles';
import { PastRecord } from '../camponent/RecordItem';

const HomeScreen = () => {
  const [records, setRecords] = useState<PastRecord[]>([]);

  useEffect(() => {
    const fetchRecords = async () => {
      const data = await getRecords();
      setRecords(data);
    };
    fetchRecords();
    if (Platform.OS === 'android') {
      const backAction = () => {
        BackHandler.exitApp();
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', backAction);
      return () => {
        BackHandler.removeEventListener('hardwareBackPress', backAction);
      };
    }
  }, []);

  const renderRecordItem = ({ item }: { item: PastRecord }) => (
    <RecordItem item={item} />
  );

  return (
    <ScreenView>
      <HomeListHeader />
      {records.length === 0 ? (
        <View style={styles.emptyTextContainer}>
          <Text style={styles.emptyText}> No past records found.</Text>
        </View>
      ) : (
        <FlatList
          data={records}
          keyExtractor={item => item.id}
          renderItem={renderRecordItem}
          contentContainerStyle={styles.screen}
          showsVerticalScrollIndicator={false}
        />
      )}
    </ScreenView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  screen: {
    padding: 16,
    backgroundColor: '#fff',
  },
  emptyText: {
    color: '#ddd',
    fontSize: 18,
    fontFamily: Fonts.medium
  },
  emptyTextContainer: {
    alignItems: 'center',
    marginTop: '30%'
  }
});

