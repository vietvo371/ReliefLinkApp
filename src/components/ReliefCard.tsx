import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { ReliefRequest } from '../store/useReliefStore';

interface ReliefCardProps {
  request: ReliefRequest;
}

const statusColors = {
  pending: ['#FF9966', '#FF5E62'],
  in_progress: ['#4ECDC4', '#556270'],
  completed: ['#56ab2f', '#a8e063'],
};

export const ReliefCard: React.FC<ReliefCardProps> = ({ request }) => {
  return (
    <LinearGradient
      colors={statusColors[request.status]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.location}>{request.location}</Text>
        <Text style={styles.type}>{request.type}</Text>
        <View style={styles.statusContainer}>
          <Text style={styles.status}>
            Status: {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
          </Text>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp('90%'),
    height: hp('15%'),
    borderRadius: 15,
    marginVertical: hp('1%'),
    alignSelf: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  content: {
    padding: wp('4%'),
  },
  location: {
    fontSize: wp('5%'),
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: hp('1%'),
  },
  type: {
    fontSize: wp('4%'),
    color: '#fff',
    marginBottom: hp('1%'),
  },
  statusContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: wp('2%'),
    paddingVertical: hp('0.5%'),
    borderRadius: 10,
    alignSelf: 'flex-start',
  },
  status: {
    fontSize: wp('3.5%'),
    color: '#fff',
  },
});
