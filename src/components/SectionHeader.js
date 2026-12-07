import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import colors from '../theme/colors';

export default function SectionHeader({ title, 
  //action = 'See all' 
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
      {/*{!!action && <Text style={styles.action}>{action}</Text>}*/}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  title: { color: colors.text, fontSize: 18, fontWeight: '800' },
  action: { color: colors.coral, fontSize: 12, fontWeight: '800' },
});
