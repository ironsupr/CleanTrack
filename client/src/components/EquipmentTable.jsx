import { Edit2, Trash2 } from 'lucide-react';

export function EquipmentTable({ equipment, onEdit, onDelete }) {
    if (equipment.length === 0) {
        return (
            <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
                <p style={{ color: 'var(--text-secondary)' }}>No equipment found. Add some items to get started.</p>
            </div>
        );
    }

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Active': return 'badge badge-active';
            case 'Inactive': return 'badge badge-inactive';
            case 'Under Maintenance': return 'badge badge-maintenance';
            default: return 'badge';
        }
    };

    return (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th>Last Cleaned</th>
                            <th style={{ textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {equipment.map((item) => (
                            <tr key={item.id}>
                                <td style={{ fontWeight: 500 }}>{item.name}</td>
                                <td>{item.type}</td>
                                <td>
                                    <span className={getStatusBadge(item.status)}>{item.status}</span>
                                </td>
                                <td>{item.last_cleaned_date}</td>
                                <td style={{ textAlign: 'right' }}>
                                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                                        <button
                                            className="btn btn-ghost"
                                            onClick={() => onEdit(item)}
                                            title="Edit"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            className="btn btn-danger"
                                            onClick={() => onDelete(item.id)}
                                            title="Delete"
                                            style={{ padding: '0.5rem' }}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
