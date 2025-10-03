import React from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { useReliefStore } from '../store/useReliefStore';
import { ReliefCard } from '../components/ReliefCard';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

const HomeScreen = () => {
  const requests = useReliefStore((state) => state.requests);

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {requests.map((request) => (
          <ReliefCard key={request.id} request={request} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    paddingVertical: hp('2%'),
  },
});

export default HomeScreen;
