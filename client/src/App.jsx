import { useState, useEffect } from 'react';
import { Plus, Layout } from 'lucide-react';
import { fetchEquipment, createEquipment, updateEquipment, deleteEquipment } from './services/api';
import { EquipmentTable } from './components/EquipmentTable';
import { EquipmentForm } from './components/EquipmentForm';

function App() {
  const [equipmentList, setEquipmentList] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadData = async () => {
    try {
      const data = await fetchEquipment();
      setEquipmentList(data);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (formData) => {
    try {
      const newItem = await createEquipment(formData);
      // Optimistic update or refetch
      setEquipmentList([newItem, ...equipmentList]);
      setIsModalOpen(false);
    } catch (err) {
      alert('Failed to create item');
    }
  };

  const handleUpdate = async (formData) => {
    try {
      const updatedItem = await updateEquipment(editingItem.id, formData);
      setEquipmentList(equipmentList.map(item => item.id === editingItem.id ? updatedItem : item));
      setIsModalOpen(false);
      setEditingItem(null);
    } catch (err) {
      alert('Failed to update item');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this equipment?')) return;
    try {
      await deleteEquipment(id);
      setEquipmentList(equipmentList.filter(item => item.id !== id));
    } catch (err) {
      alert('Failed to delete item');
    }
  };

  const openAddModal = () => {
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setIsModalOpen(true);
  };

  return (
    <div className="container">
      <div className="header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ background: 'hsl(var(--primary))', padding: '0.5rem', borderRadius: '0.5rem', color: 'white' }}>
            <Layout size={24} />
          </div>
          <h1>CleanTrack</h1>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={18} />
          Add Equipment
        </button>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>Loading...</div>
      ) : (
        <EquipmentTable
          equipment={equipmentList}
          onEdit={openEditModal}
          onDelete={handleDelete}
        />
      )}

      {isModalOpen && (
        <EquipmentForm
          onClose={() => setIsModalOpen(false)}
          onSubmit={editingItem ? handleUpdate : handleCreate}
          initialData={editingItem}
        />
      )}
    </div>
  );
}

export default App;
