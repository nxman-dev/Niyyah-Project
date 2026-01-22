// @ts-nocheck
import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';
import * as Notifications from 'expo-notifications';
import { Bell, Clock, Moon, Lightbulb } from 'lucide-react-native';

export default function SettingPage() {
  const [reminders, setReminders] = useState(false);

  const toggleReminders = async () => {
    if (!reminders) {
      const { status } = await Notifications.requestPermissionsAsync();
      if (status === 'granted') {
        alert("Reminders Activated!");
        setReminders(true);
      }
    } else {
      setReminders(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      <View style={styles.row}>
        <View style={styles.iconBg}><Bell color="#10ac84" /></View>
        <View style={{flex: 1}}><Text style={styles.rTitle}>Prayer Reminders</Text><Text style={styles.rSub}>Get notified when prayer starts</Text></View>
        <Switch value={reminders} onValueChange={toggleReminders} trackColor={{ true: '#10ac84' }} />
      </View>
      <View style={styles.tipCard}>
        <View style={{flexDirection: 'row', alignItems: 'center', marginBottom: 10}}>
          <Lightbulb size={18} color="#FFCD3C" fill="#FFCD3C" />
          <Text style={{fontWeight: '700', marginLeft: 8}}>Tip</Text>
        </View>
        <Text style={{color: '#006064', fontSize: 14}}>Consistency is key! Pray on time every day to build your streak.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FCFF', padding: 20 },
  title: { fontSize: 32, fontWeight: '800', color: '#002B49', marginTop: 40, marginBottom: 30 },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'white', padding: 16, borderRadius: 20, borderWidth: 1, borderColor: '#F0F3F7' },
  iconBg: { backgroundColor: '#F0FFF4', padding: 10, borderRadius: 12, marginRight: 15 },
  rTitle: { fontSize: 16, fontWeight: '600' },
  rSub: { fontSize: 12, color: '#7f8c8d' },
  tipCard: { backgroundColor: '#F0FFF4', padding: 20, borderRadius: 20, marginTop: 20, borderWidth: 1, borderColor: '#10ac84' }
});