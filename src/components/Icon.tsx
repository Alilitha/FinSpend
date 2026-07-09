import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors } from '../constants';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
  style?: any;
}

export const Icon: React.FC<IconProps> = ({ name, size = 24, color = Colors.text, style }) => {
  // Map icon names to professional symbols
  const iconMap: { [key: string]: string } = {
    'bank': '🏦',
    'wallet': '💳',
    'send': '📤',
    'receive': '📥',
    'qr': '📱',
    'scan': '📷',
    'shop': '🛍️',
    'user': '👤',
    'lock': '🔒',
    'check': '✅',
    'close': '✕',
    'arrow-right': '→',
    'arrow-left': '←',
    'search': '🔍',
    'more': '⋮',
    'phone': '📞',
    'video': '📹',
    'camera': '📷',
    'share': '📤',
    'copy': '📋',
  };

  return (
    <View style={[styles.container, style]}>
      <Text style={[styles.icon, { fontSize: size, color }]}>{iconMap[name] || name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontFamily: 'system',
    fontWeight: '300',
  },
});
