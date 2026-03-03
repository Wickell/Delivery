import { FC } from 'react';
import { View, StyleSheet } from 'react-native';

import Heading from '@/components/ui/Heading';
import Loader from '@/components/ui/Loader';
import Catalog from '@/components/ui/catalog/Catalog';
import Field from '@/components/ui/field/Field';

import { ISearchFormData } from './search.interface';
import { useSearch } from './useSearch';
import Layout from '@/components/ui/layout/Layout';

const Search: FC = () => {
  const { searchTerm, isLoading, control, products } = useSearch();

  return (
    <Layout>
      <Heading>Ищите любимые блюда? Мы доставим!</Heading>

      <View style={styles.fieldContainer}>
        <Field<ISearchFormData>
          placeholder="Поиск..."
          control={control}
          name="searchTerm"
          keyboardType="default"
          autoCorrect={false}
          autoCapitalize="none"
        />
      </View>

      {!!searchTerm ? (
        <View style={styles.resultsContainer}>
          {isLoading ? (
            <Loader />
          ) : (
            <Catalog products={products || []} />
          )}
        </View>
      ) : null}
    </Layout>
  );
};

const styles = StyleSheet.create({
  fieldContainer: {
    marginTop: 12, // mt-3 from tailwind
  },
  resultsContainer: {
    marginTop: 8, // mt-2 from tailwind
  },
});

export default Search;
