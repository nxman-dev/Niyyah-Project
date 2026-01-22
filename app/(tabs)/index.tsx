// @ts-nocheck
import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import dayjs from 'dayjs';
import { Flame, CheckCircle2, Circle, Sun, Sunrise, Sunset, CloudSun, Moon } from 'lucide-react-native';

export const usePrayerStore = create(
  persist(
    (set, get) => ({
      dailyRecords: {}, 
      streakData: { currentStreak: 0, longestStreak: 0, lastCompletedDate: null },
      settings: { remindersEnabled: false, darkMode: false },

      togglePrayer: (prayerKey) => {
        const today = dayjs().format('YYYY-MM-DD');
        const records = { ...get().dailyRecords };
        if (!records[today]) records[today] = { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };
        records[today][prayerKey] = !records[today][prayerKey];
        set({ dailyRecords: records });
        get().calculateStreak(today);
      },

      calculateStreak: (today) => {
        const record = get().dailyRecords[today];
        const allDone = Object.values(record).every(v => v === true);
        const { currentStreak, longestStreak, lastCompletedDate } = get().streakData;
        if (allDone && lastCompletedDate !== today) {
          const newStreak = currentStreak + 1;
          set({ streakData: { currentStreak: newStreak, longestStreak: Math.max(newStreak, longestStreak), lastCompletedDate: today } });
        }
      },

      setSettings: (newSettings) => set((s) => ({ settings: { ...s.settings, ...newSettings } })),
    }),
    { name: 'prayer-streak-final-v3', storage: createJSONStorage(() => AsyncStorage) }
  )
);

export default function HomePage() {
  const { dailyRecords, streakData, togglePrayer } = usePrayerStore();
  const today = dayjs().format('YYYY-MM-DD');
  const todayData = dailyRecords[today] || { fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false };
  const completed = Object.values(todayData).filter(Boolean).length;

  const prayers = [
    { id: 'fajr', name: 'Fajr', icon: <Sunrise size={24} color="#FF9F43" /> },
    { id: 'dhuhr', name: 'Dhuhr', icon: <Sun size={24} color="#FFCD3C" /> },
    { id: 'asr', name: 'Asr', icon: <CloudSun size={24} color="#4BCFFA" /> },
    { id: 'maghrib', name: 'Maghrib', icon: <Sunset size={24} color="#FF5E57" /> },
    { id: 'isha', name: 'Isha', icon: <Moon size={24} color="#5758BB" /> },
  ];

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Prayer Streak</Text>
        <Text style={styles.date}>{dayjs().format('dddd, MMMM D')}</Text>
      </View>
      <View style={styles.streakCard}>
        <View>
          <Text style={{color:'white', opacity:0.8}}>Current Streak</Text>
          <Text style={{fontSize:40, fontWeight:'bold', color:'white'}}>{streakData.currentStreak} days</Text>
        </View>
        <Flame size={40} color="#FFCD3C" fill="#FFCD3C" />
      </View>
      <View style={styles.pCard}>
        <View><Text style={{fontSize:18, fontWeight:'700'}}>Today's Progress</Text><Text style={{color:'#b2bec3'}}>{completed}/5 Prayers</Text></View>
        <View style={styles.pCircle}><Text style={{fontWeight:'bold'}}>{completed}</Text></View>
      </View>
      {prayers.map(p => (
        <TouchableOpacity key={p.id} style={[styles.card, todayData[p.id] && styles.cardDone]} onPress={() => togglePrayer(p.id)}>
          <View style={{flexDirection:'row', alignItems:'center'}}>{p.icon}<Text style={{marginLeft:15, fontSize:17, fontWeight:'600'}}>{p.name}</Text></View>
          {todayData[p.id] ? <CheckCircle2 size={26} color="#10ac84" fill="#10ac84" /> : <Circle size={26} color="#dfe6e9" />}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FCFF', padding: 20 },
  header: { marginTop: 40, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: '800', color: '#002B49' },
  date: { color: '#7f8c8d' },
  streakCard: { backgroundColor: '#10ac84', borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  pCard: { backgroundColor: 'white', borderRadius: 20, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#F0F3F7', marginBottom: 20 },
  pCircle: { width: 50, height: 50, borderRadius: 25, borderWidth: 4, borderColor: '#10ac84', alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: 'white', padding: 18, borderRadius: 15, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#F0F3F7' },
  cardDone: { backgroundColor: '#F0FFF4', borderColor: '#10ac84' }
});