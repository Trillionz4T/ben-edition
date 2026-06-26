// components/AdminPropertyManager.jsx
import React, { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { Button, Modal, Group } from '@mantine/core';
import { MdEdit, MdDelete, MdVisibility } from 'react-icons/md';
import { deleteResidency } from '../utils/api';
import useProperties from '../hooks/useProperties';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';

const AdminPropertyManager = ({ property, token }) => {
  const [deleteModalOpened, setDeleteModalOpened] = useState(false);
  const navigate = useNavigate();
  const { refetch } = useProperties();

  const { mutate: deleteProperty, isLoading: deleting } = useMutation({
    mutationFn: () => deleteResidency(property.id, token),
    onSuccess: () => {
      setDeleteModalOpened(false);
      refetch();
    }
  });

  const handleEdit = () => {
    // You can implement this to open the AddPropertyModal in edit mode
    // or navigate to an edit page
    console.log('Edit property:', property.id);
    // For now, just show a message
    toast.info("Edit functionality can be implemented with a modal or separate page", 
      { position: "bottom-right" });
  };

  return (
    <div className="absolute top-3 right-3 flex !gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      {/* View Property */}
      <button
        onClick={() => navigate(`/listing/${property.id}`)}
        className="!p-2 bg-blue-500 hover:bg-blue-600 !text-white rounded-full shadow-lg transition-all"
        title="View Property"
      >
        <MdVisibility size={16} />
      </button>

      {/* Edit Property */}
      <button
        onClick={handleEdit}
        className="!p-2 bg-green-500 hover:bg-green-600 !text-white rounded-full shadow-lg transition-all"
        title="Edit Property"
      >
        <MdEdit size={16} />
      </button>

      {/* Delete Property */}
      <button
        onClick={() => setDeleteModalOpened(true)}
        className="!p-2 bg-red-500 hover:bg-red-600 !text-white rounded-full shadow-lg transition-all"
        title="Delete Property"
      >
        <MdDelete size={16} />
      </button>

      {/* Delete Confirmation Modal */}
      <Modal
        opened={deleteModalOpened}
        onClose={() => setDeleteModalOpened(false)}
        title="Delete Property"
        centered
      >
        <div className="!space-y-4">
          <p>Are you sure you want to delete "{property.title}"?</p>
          <p className="text-sm text-red-600">This action cannot be undone.</p>
          
          <Group justify="flex-end" mt="md">
            <Button variant="outline" onClick={() => setDeleteModalOpened(false)}>
              Cancel
            </Button>
            <Button 
              color="red" 
              onClick={() => deleteProperty()}
              loading={deleting}
            >
              Delete Property
            </Button>
          </Group>
        </div>
      </Modal>
    </div>
  );
};

export default AdminPropertyManager;