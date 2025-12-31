import AsyncStorage from '@react-native-async-storage/async-storage';
import { PastRecord } from '../camponent/RecordItem';

const RECORDS_KEY = 'PAST_RECORDS';

export const saveRecord = async (record: PastRecord) => {
    try {
        const records = await getRecords();
        records.unshift(record);
        records.sort((a, b) => b.timestamp - a.timestamp);
        await AsyncStorage.setItem(RECORDS_KEY, JSON.stringify(records));
    } catch (e) {

    }
};

export const getRecords = async (): Promise<PastRecord[]> => {
    try {
        const json = await AsyncStorage.getItem(RECORDS_KEY);
        let records: PastRecord[] = json ? JSON.parse(json) : [];
        records = records.map(r => ({ ...r, timestamp: Number(r.timestamp) || 0 }))
            .sort((a, b) => b.timestamp - a.timestamp);
        return records;
    } catch (e) {
        return [];
    }
};
