import { FC } from 'react';
import { Pressable, Text, View, StyleSheet } from 'react-native';

import { Feather } from '@expo/vector-icons';
import { IMenuItem, TypeNavigate } from './menu.interface';

interface IMenuItemProps {
  item: IMenuItem;
  nav: TypeNavigate;
  currentRoute?: string;
}

const MenuItem: FC<IMenuItemProps> = ({ item, nav, currentRoute }) => {
  const isActive = currentRoute === item.path;

  return (
    <Pressable onPress={() => nav(item.path)} style={styles.container}>
      <Feather
        name={item.icon}
        size={26}
        color={isActive ? '#47aa52' : '#374151'}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: '20%',
  },
});

export default MenuItem;
