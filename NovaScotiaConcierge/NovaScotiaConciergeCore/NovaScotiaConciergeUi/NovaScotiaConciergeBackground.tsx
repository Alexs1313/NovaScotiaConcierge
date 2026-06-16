import React from 'react';
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

type Props = {
  source: ImageSourcePropType;
  children: React.ReactNode;
  scrollable?: boolean;
};

export function Background({children, scrollable = true}: Props) {
  const content = scrollable ? (
    <ScrollView
      contentContainerStyle={{flexGrow: 1}}
      showsVerticalScrollIndicator={false}>
      {children}
    </ScrollView>
  ) : (
    children
  );

  return (
    <LinearGradient
      colors={['rgba(4, 8, 18, 1)', 'rgba(4, 8, 18, 1)']}
      style={styles.novaScotiaConciergeRoot}>
      {content}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  novaScotiaConciergeRoot: {
    flex: 1,
  },
  novaScotiaConciergeImage: {
    flex: 1,
  },
  novaScotiaConciergeGradient: {
    ...StyleSheet.absoluteFillObject,
  },
});
