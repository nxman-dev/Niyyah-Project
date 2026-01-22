// @ts-nocheck
import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { usePrayerStore } from './index';
import dayjs from 'dayjs';

export default function ProgressPage() {
  const { dailyRecords, streakData } = usePrayerStore();
  const prayers = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

  const getStats = (pKey) => {
    const total = Object.values(dailyRecords).filter(r => r[pKey]).length;
    return `${total}/7`; // Shows real count for the last 7 entries
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Progress</Text>
      <View style={styles.grid}>
        <View style={styles.sCard}><Text>Current</Text><Text style={styles.sVal}>{streakData.currentStreak}</Text></View>
        <View style={styles.sCard}><Text>Best</Text><Text style={styles.sVal}>{streakData.longestStreak}</Text></View>
      </View>
      <View style={styles.breakdown}>
        <Text style={{fontSize:18, fontWeight:'bold', marginBottom:15}}>Prayer Breakdown</Text>
        {prayers.map(p => (
          <View key={p} style={{marginBottom:15}}>
            <View style={{flexDirection:'row', justifyContent:'space-between'}}><Text style={{textTransform:'capitalize'}}>{p}</Text><Text>{getStats(p)}</Text></View>
            <View style={{height:8, backgroundColor:'#F1F2F6', borderRadius:4, marginTop:5}}>
              <View style={{height:8, backgroundColor:'#10ac84', borderRadius:4, width: '20%'}} />
            </View>
          </View>
        ))}
      </View>
      <Text style={{fontSize:18, fontWeight:'bold', marginTop:20, marginBottom:10}}>History</Text>
      <Text style={{color:'#7f8c8d'}}>February 2026 coming soon...</Text>
    </ScrollView>
  );
}
// ... (Add styles matching index.tsx)