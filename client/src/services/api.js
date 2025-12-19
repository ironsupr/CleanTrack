export const fetchEquipment = async () => {
    const response = await fetch('/api/equipment');
    if (!response.ok) throw new Error('Failed to fetch equipment');
    return response.json();
};

export const createEquipment = async (data) => {
    const response = await fetch('/api/equipment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create equipment');
    return response.json();
};

export const updateEquipment = async (id, data) => {
    const response = await fetch(`/api/equipment/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update equipment');
    return response.json();
};

export const deleteEquipment = async (id) => {
    const response = await fetch(`/api/equipment/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete equipment');
    return response.json();
};
