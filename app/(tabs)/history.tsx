import createHistoryStyles from '@/assets/styles/history.styles';
import { api } from '@/convex/_generated/api';
import { Doc } from '@/convex/_generated/dataModel';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from 'convex/react';
import React, { useState } from 'react';
import { FlatList, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Calculation = Doc<"calculations">;

const HistoryScreen = () => {
  const styles = createHistoryStyles();
  const calculations = useQuery(api.calculations.getCalculations);
  const historyLength = calculations?.length;

  const renderCalculationItem = ({ item } : {item:Calculation}) => {
    return (
      <View style={styles.historyItem}>
        <Text style={styles.expression}>{item.expression}</Text>
        <Text style={styles.result}>= {item.result}</Text>
      </View>
    )
  }

  return (
    <SafeAreaView style={{
      padding: 5
    }}>
      <View style={styles.header}>
        <Ionicons name='time' size={40} color={'#123456'}/>
        <Text style={styles.screenTitle}>Calculation History</Text>
        <Text style={{fontSize: 20, color: '#f4f4f4'}}>12:39</Text>
      </View>

      <ScrollView style={styles.body}>
        <View style={styles.bodyStats}>
          <View style={{
            padding: 20,
            backgroundColor: "#ff9500",
            borderRadius: 10,
          }}>
            <Text style={{fontSize: 25, fontWeight: 'bold', color: '#f4f4f4'}}>{historyLength}</Text>
          </View>

          <View>
            <Text style={{
              fontSize: 25,
              fontWeight: '600',
              color: '#123456',
            }}>Total of Calculations</Text>
          </View>
        </View>

        <View style={styles.historyListContainer}>
          <FlatList
            data={calculations}
            renderItem={(item) => renderCalculationItem(item)}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default HistoryScreen;
