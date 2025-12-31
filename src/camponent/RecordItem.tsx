import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Fonts } from '../utils/styles';

export interface PastRecord {
  id: string;
  day: string;
  date: string;
  time: string;
  timestamp: number;
}

interface RecordItemProps {
  item: PastRecord;
}

const RecordItem = ({ item }: RecordItemProps) => {
  return (
    <View style={styles.recordRow}>
      <Text style={styles.recordDay}>
        {item.day} · {item.date}
      </Text>
      <Text style={styles.recordTime}>{item.time}</Text>
    </View>
  );
};

export default RecordItem;

const styles = StyleSheet.create({
  recordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: '#fff',
    marginVertical: 6,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },

  recordDay: {
    fontFamily: Fonts.medium,
    fontSize: 14,
    color: '#121212',
    letterSpacing: 0.2,
  },
  recordTime: {
    fontFamily: Fonts.medium,
    fontSize: 14,
    color: '#121212',
    letterSpacing: 0.2,
  },
});
