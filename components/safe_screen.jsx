import { View } from 'react-native';
import { COLORS } from '../constants/colors.js';

export function SafeScreen({ children }) {
  return (
    <View style={{
        flex: 1,
        backgroundColor: COLORS.background // Make sure COLORS.background is defined
    }}>
      {children}
    </View>
  );
}