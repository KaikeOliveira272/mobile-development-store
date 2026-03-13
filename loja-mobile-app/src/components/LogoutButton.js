import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { logout } from '../store/authSlice';

const LogoutButton = () => {
  const dispatch = useDispatch();

  return (
    <TouchableOpacity 
      style={styles.button} 
      onPress={() => dispatch(logout())}
    >
      <Text style={styles.text}>Sair</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    marginRight: 15,
    padding: 8,
    backgroundColor: '#ff4757',
    borderRadius: 6,
  },
  text: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
});

export default LogoutButton;