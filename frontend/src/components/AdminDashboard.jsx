import React, { useState, useContext } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { useMutation } from '@tanstack/react-query';
import { Button, Modal, Group, TextInput, Select, Grid, Card, Badge, ActionIcon } from '@mantine/core';
import { MdEdit, MdDelete, MdVisibility, MdAdd } from 'react-icons/md';
import { deleteResidency } from '../utils/api';
import useProperties from '../hooks/useProperties';
import UserDetailContext from '../context/UserDetailContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import AddPropertyModal from './AddPropertyModal';

const AdminDashboard = () => {
  const [deleteModalOpened, setDeleteModalOpened] = useState(false);
  const [addModalOpened, setAddModalOpened] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [searchFilter, setSearchFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const { user } = useAuth0();
  const navigate = useNavigate();
  const { data: properties = [], refetch, isLoading } = useProperties();
  const { UserDetails } = useContext(UserDetailContext) || {};

  // Format price in KSh
  const formatPrice = (price) => {
    if (price >= 1000000) {
      return `KSh ${(price / 1000000).toFixed(1)}M`;
    } else if (price >= 1000) {
      return `KSh ${(price / 1000).toFixed(0)}K`;
    } else {
      return `KSh ${price.toLocaleString()}`;
    }
  };

  // Property type colors
  const getPropertyTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'for sale': return 'blue';
      case 'for rent': return 'green';
      case 'off-plan': return 'orange';
      default: return 'gray';
    }
  };

  // Filter properties created by current admin
  const adminProperties = properties.filter(property => 
    property.userEmail === user?.email
  );

  // Apply search and status filters
  const filteredProperties = adminProperties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchFilter.toLowerCase()) ||
                         property.city.toLowerCase().includes(searchFilter.toLowerCase()) ||
                         property.country.toLowerCase().includes(searchFilter.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'recent' && new Date(property.createdAt) > new Date(Date.now() - 7*24*60*60*1000)) ||
      (statusFilter === 'expensive' && property.price > 10000000) ||
      (statusFilter === property.propertyType);

    return matchesSearch && matchesStatus;
  });

  const { mutate: deleteProperty, isLoading: deleting } = useMutation({
    mutationFn: () => deleteResidency(selectedProperty.id, UserDetails.token),
    onSuccess: () => {
      toast.success('Property deleted successfully!');
      setDeleteModalOpened(false);
      setSelectedProperty(null);
      refetch();
    },
    onError: (error) => {
      console.error('Delete error:', error);
    }
  });

  const handleDelete = (property) => {
    setSelectedProperty(property);
    setDeleteModalOpened(true);
  };

  const handleEdit = (property) => {
    setSelectedProperty(property);
    toast.info("Edit functionality will be implemented next", { position: "bottom-right" });
  };

  const PropertyCard = ({ property }) => {
    const images = property.images || (property.image ? [property.image] : []);
    const mainImage = images[0] || property.image;

    return (
      <Card shadow="sm" padding="lg" radius="md" withBorder className="hover:shadow-lg transition-shadow">
        <Card.Section>
          <div className="relative h-48 overflow-hidden">
            <img
              src={mainImage}
              alt={property.title}
              className="w-full h-full object-cover"
            />
            {images.length > 1 && (
              <Badge 
                className="absolute bottom-2 left-2" 
                variant="filled" 
                color="dark"
              >
                {images.length} photos
              </Badge>
            )}
            {property.propertyType && (
              <Badge 
                className="absolute top-2 left-2 capitalize" 
                variant="filled" 
                color={getPropertyTypeColor(property.propertyType)}
              >
                {property.propertyType}
              </Badge>
            )}
          </div>
        </Card.Section>

        <div className="!mt-3 !space-y-2">
          <div className="flex justify-between items-start">
            <h3 className="font-semibold text-lg line-clamp-1">{property.title}</h3>
            <div className="flex gap-1">
              <ActionIcon 
                variant="light" 
                color="blue"
                onClick={() => navigate(`/listing/${property.id}`)}
                title="View Property"
              >
                <MdVisibility size={16} />
              </ActionIcon>
              <ActionIcon 
                variant="light" 
                color="green"
                onClick={() => handleEdit(property)}
                title="Edit Property"
              >
                <MdEdit size={16} />
              </ActionIcon>
              <ActionIcon 
                variant="light" 
                color="red"
                onClick={() => handleDelete(property)}
                title="Delete Property"
              >
                <MdDelete size={16} />
              </ActionIcon>
            </div>
          </div>

          <p className="text-sm !text-gray-600 line-clamp-2">{property.description}</p>
          
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium !text-gray-700">
              {property.city}, {property.country}
            </span>
            <span className="text-lg font-bold !text-green-600">
              {formatPrice(property.price)}
            </span>
          </div>

          <div className="flex gap-4 text-sm !text-gray-600">
            <span>{property.facilities?.bedrooms || 0} beds</span>
            <span>{property.facilities?.bathrooms || 0} baths</span>
            <span>{property.facilities?.parkings || 0} parking</span>
          </div>

          <div className="text-xs !text-gray-400">
            Created: {new Date(property.createdAt).toLocaleDateString()}
          </div>
        </div>
      </Card>
    );
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Loading properties...</div>
      </div>
    );
  }

  const totalValue = adminProperties.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="max-padd-container !my-24">
      <div className="!space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="!text-gray-600">Manage your property listings</p>
          </div>
          <Button 
            leftSection={<MdAdd size={18} />}
            onClick={() => setAddModalOpened(true)}
            size="lg"
            color="green"
          >
            Add New Property
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card padding="lg" radius="md" withBorder className="text-center">
            <h3 className="text-2xl font-bold !text-blue-600">{adminProperties.length}</h3>
            <p className="!text-gray-600">Total Properties</p>
          </Card>
          <Card padding="lg" radius="md" withBorder className="text-center">
            <h3 className="text-2xl font-bold !text-green-600">
              {formatPrice(totalValue)}
            </h3>
            <p className="!text-gray-600">Total Value</p>
          </Card>
          <Card padding="lg" radius="md" withBorder className="text-center">
            <h3 className="text-2xl font-bold !text-purple-600">
              {adminProperties.reduce((sum, p) => sum + (p.images?.length || 1), 0)}
            </h3>
            <p className="!text-gray-600">Total Images</p>
          </Card>
          <Card padding="lg" radius="md" withBorder className="text-center">
            <h3 className="text-2xl font-bold !text-orange-600">
              {adminProperties.filter(p => p.propertyType === 'for sale').length}
            </h3>
            <p className="!text-gray-600">For Sale</p>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex gap-4 items-center">
          <TextInput
            placeholder="Search properties..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            className="flex-1"
          />
          <Select
            placeholder="Filter by status"
            value={statusFilter}
            onChange={setStatusFilter}
            data={[
              { value: 'all', label: 'All Properties' },
              { value: 'for sale', label: 'For Sale' },
              { value: 'for rent', label: 'For Rent' },
              { value: 'off-plan', label: 'Off-Plan' },
              { value: 'recent', label: 'Recently Added' },
              { value: 'expensive', label: 'High Value (10M+)' }
            ]}
            className="w-48"
          />
        </div>

        {/* Properties Grid */}
        {filteredProperties.length === 0 ? (
          <Card padding="xl" className="text-center">
            <div className="!space-y-4">
              <MdAdd size={48} className="!mx-auto !text-gray-400" />
              <h3 className="text-xl font-semibold">No Properties Found</h3>
              <p className="!text-gray-600">
                {adminProperties.length === 0 
                  ? "You haven't created any properties yet. Click 'Add New Property' to get started."
                  : "No properties match your current search criteria."
                }
              </p>
            </div>
          </Card>
        ) : (
          <Grid>
            {filteredProperties.map((property) => (
              <Grid.Col key={property.id} span={{ base: 12, md: 6, lg: 4 }}>
                <PropertyCard property={property} />
              </Grid.Col>
            ))}
          </Grid>
        )}
      </div>

      {/* Add Property Modal */}
      <AddPropertyModal 
        opened={addModalOpened} 
        setOpened={setAddModalOpened}
      />

      {/* Delete Confirmation Modal */}
      <Modal
        opened={deleteModalOpened}
        onClose={() => {
          setDeleteModalOpened(false);
          setSelectedProperty(null);
        }}
        title="Delete Property"
        centered
      >
        {selectedProperty && (
          <div className="!space-y-4">
            <div className="flex gap-3">
              <img 
                src={selectedProperty.images?.[0] || selectedProperty.image} 
                alt={selectedProperty.title}
                className="w-16 h-16 object-cover rounded"
              />
              <div>
                <h4 className="font-semibold">{selectedProperty.title}</h4>
                <p className="text-sm !text-gray-600">
                  {selectedProperty.city}, {selectedProperty.country}
                </p>
                <p className="text-sm font-medium !text-green-600">
                  {formatPrice(selectedProperty.price)}
                </p>
                {selectedProperty.propertyType && (
                  <Badge 
                    variant="filled" 
                    color={getPropertyTypeColor(selectedProperty.propertyType)}
                    className="capitalize !mt-1"
                    size="sm"
                  >
                    {selectedProperty.propertyType}
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="bg-red-50 border border-red-200 rounded p-3">
              <p className="!text-red-800 font-medium">Are you sure you want to delete this property?</p>
              <p className="!text-red-600 text-sm !mt-1">This action cannot be undone.</p>
            </div>
            
            <Group justify="flex-end" mt="md">
              <Button 
                variant="outline" 
                onClick={() => {
                  setDeleteModalOpened(false);
                  setSelectedProperty(null);
                }}
              >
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
        )}
      </Modal>
    </div>
  );
};

export default AdminDashboard;