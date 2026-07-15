import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

export const api = axios.create({
  baseURL: Constants.expoConfig?.extra?.apiUrl,
});

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('ews_access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
