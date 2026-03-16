import axios from 'axios';
import { Platform } from 'react-native';

// When running on Android emulator, localhost is the emulator itself,
// For physical devices on the same Wi-Fi, you MUST use your computer's local Wi-Fi IP address.
const baseURL = 'http://192.168.1.16:5000/api';

const api = axios.create({
  baseURL,
  timeout: 10000,
});

export default api;
