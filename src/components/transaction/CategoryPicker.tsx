import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  FlatList,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { useCategories } from '../../store/contexts/CategoryContext';
import { Category } from '../../types/category';

interface CategoryPickerProps {
  selectedCategoryId?: number;
  onSelectCategory: (category: Category) => void;
  transactionType: 'INCOME' | 'EXPENSE';
  label?: string;
  error?: string;
}

const CategoryPicker: React.FC<CategoryPickerProps> = ({
  selectedCategoryId,
  onSelectCategory,
  transactionType,
  label = 'Kategori',
  error,
}) => {
  const { incomeCategories, expenseCategories, loading } = useCategories();
  const [showModal, setShowModal] = useState(false);

  const categories = transactionType === 'INCOME' ? incomeCategories : expenseCategories;
  const selectedCategory = categories.find(cat => cat.id === selectedCategoryId);

  const handleSelect = (category: Category) => {
    onSelectCategory(category);
    setShowModal(false);
  };

  const renderCategoryItem = ({ item }: { item: Category }) => (
    <TouchableOpacity
      style={[
        styles.categoryItem,
        selectedCategoryId === item.id && styles.categoryItemSelected,
      ]}
      onPress={() => handleSelect(item)}
    >
      <View style={[styles.categoryIcon, { backgroundColor: item.color }]}>
        <Ionicons name={item.icon as any} size={20} color="#fff" />
      </View>
      <Text
        style={[
          styles.categoryName,
          selectedCategoryId === item.id && styles.categoryNameSelected,
        ]}
      >
        {item.name}
      </Text>
      {selectedCategoryId === item.id && (
        <Ionicons name="checkmark" size={20} color="#007bff" />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      
      <TouchableOpacity
        style={[styles.pickerButton, error && styles.pickerButtonError]}
        onPress={() => setShowModal(true)}
        disabled={loading}
      >
        {selectedCategory ? (
          <View style={styles.selectedCategory}>
            <View style={[styles.categoryIcon, { backgroundColor: selectedCategory.color }]}>
              <Ionicons name={selectedCategory.icon as any} size={16} color="#fff" />
            </View>
            <Text style={styles.selectedCategoryText}>{selectedCategory.name}</Text>
          </View>
        ) : (
          <Text style={styles.placeholderText}>
            Pilih Kategori {transactionType === 'INCOME' ? 'Pemasukan' : 'Pengeluaran'}
          </Text>
        )}
        <Ionicons name="pricetags-outline" size={24} color="#666" />
      </TouchableOpacity>
      
      {error && <Text style={styles.errorText}>{error}</Text>}

      <Modal
        visible={showModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Pilih Kategori {transactionType === 'INCOME' ? 'Pemasukan' : 'Pengeluaran'}
              </Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>
            
            {loading ? (
              <View style={styles.loadingContainer}>
                <Text>Memuat kategori...</Text>
              </View>
            ) : (
              <FlatList
                data={categories}
                renderItem={renderCategoryItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.categoryList}
              />
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  pickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    minHeight: 50,
  },
  pickerButtonError: {
    borderColor: '#dc3545',
  },
  selectedCategory: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  selectedCategoryText: {
    fontSize: 16,
    color: '#1a1a1a',
    flex: 1,
  },
  placeholderText: {
    fontSize: 16,
    color: '#999',
    flex: 1,
  },
  errorText: {
    fontSize: 12,
    color: '#dc3545',
    marginTop: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eaeaea',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1a1a1a',
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  categoryList: {
    padding: 16,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#f8f9fa',
  },
  categoryItemSelected: {
    backgroundColor: '#e7f3ff',
    borderWidth: 1,
    borderColor: '#007bff',
  },
  categoryName: {
    fontSize: 16,
    color: '#1a1a1a',
    flex: 1,
    marginLeft: 12,
  },
  categoryNameSelected: {
    color: '#007bff',
    fontWeight: '600',
  },
});

export default CategoryPicker;