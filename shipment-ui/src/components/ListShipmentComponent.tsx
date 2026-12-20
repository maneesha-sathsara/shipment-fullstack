import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteShipment, getShipments } from '../services/ShipmentService';
import type { Shipment } from '../types/Shipment';

const badgeClass = (status: string): string => {
  if (status === 'DELIVERED') return 'bg-success';
  if (status === 'IN_TRANSIT') return 'bg-warning text-dark';
  return 'bg-secondary';
};

const ListShipmentComponent: React.FC = () => {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchShipments = async () => {
      try {
        const data = await getShipments();
        setShipments(data);
      } catch (error) {
        console.error('Failed to fetch shipments:', error);
        setErrorMessage('Could not load the shipments. Is the back end running?');
      }
    };
    fetchShipments();
  }, []);

  const handleAddShipment = () => {
    navigate('/add-shipment');
  };

  const handleUpdate = (id: string) => {
    navigate(`/update-shipment/${id}`);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this shipment?')) {
      return;
    }

    try {
      await deleteShipment(id);
      setShipments((prev) => prev.filter((shipment) => shipment.id !== id));
    } catch (error) {
      console.error('Failed to delete shipment:', error);
      setErrorMessage('Could not delete the shipment.');
    }
  };

  return (
    <div>
      <h3 className="text-primary">
        Shipment List <span className="badge bg-secondary">{shipments.length}</span>
      </h3>

      <button className="btn btn-primary mb-3" onClick={handleAddShipment}>
        Add Shipment
      </button>

      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}

      {shipments.length === 0 && !errorMessage ? (
        <p className="text-muted">No shipments found.</p>
      ) : (
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Sender</th>
              <th>Receiver</th>
              <th>Destination</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {shipments.map((shipment) => (
              <tr key={shipment.id}>
                <td>{shipment.id}</td>
                <td>{shipment.senderName}</td>
                <td>{shipment.receiverName}</td>
                <td>{shipment.destination}</td>
                <td>
                  <span className={`badge ${badgeClass(shipment.status)}`}>
                    {shipment.status}
                  </span>
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => handleUpdate(shipment.id)}
                  >
                    Update
                  </button>
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDelete(shipment.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ListShipmentComponent;