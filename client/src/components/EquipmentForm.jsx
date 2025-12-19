import { X } from 'lucide-react';
import { useState, useEffect } from 'react';

const INITIAL_DATA = {
    name: '',
    type: 'Machine',
    status: 'Active',
    last_cleaned_date: new Date().toISOString().split('T')[0]
};

export function EquipmentForm({ onClose, onSubmit, initialData }) {
    const [formData, setFormData] = useState(INITIAL_DATA);
    const [error, setError] = useState('');

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name.trim()) {
            setError('Equipment name is required');
            return;
        }
        onSubmit(formData);
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <div className="header" style={{ marginBottom: '1.5rem' }}>
                    <h2>{initialData ? 'Edit Equipment' : 'Add New Equipment'}</h2>
                    <button className="btn btn-ghost" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                {error && (
                    <div style={{ color: 'var(--danger)', marginBottom: '1rem', fontSize: '0.9rem' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Name</label>
                        <input
                            className="input-control"
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="e.g. Centrifuge A"
                            autoFocus
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Type</label>
                        <select
                            className="input-control"
                            value={formData.type}
                            onChange={e => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option value="Machine">Machine</option>
                            <option value="Vessel">Vessel</option>
                            <option value="Tank">Tank</option>
                            <option value="Mixer">Mixer</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Status</label>
                        <select
                            className="input-control"
                            value={formData.status}
                            onChange={e => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="Active">Active</option>
                            <option value="Inactive">Inactive</option>
                            <option value="Under Maintenance">Under Maintenance</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Last Cleaned Date</label>
                        <input
                            className="input-control"
                            type="date"
                            value={formData.last_cleaned_date}
                            onChange={e => setFormData({ ...formData, last_cleaned_date: e.target.value })}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
                        <button type="button" className="btn btn-ghost" onClick={onClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {initialData ? 'Save Changes' : 'Create Equipment'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
