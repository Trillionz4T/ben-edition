import React from 'react'
import { Box, Button, Group, NumberInput, TextInput, Textarea, Select } from '@mantine/core'
import { useForm } from '@mantine/form'
import { validateString } from '../utils/common'

const BasicDetails = ({
    prevStep,
    nextStep,
    propertyDetails,
    setPropertyDetails
}) => {
    
   const form = useForm({
    initialValues: {
      title: propertyDetails?.title || "",
      description: propertyDetails?.description || "",
      price: propertyDetails?.price || "",
      propertyType: propertyDetails?.propertyType || "for sale",
    },
    validate: {
      title: (value) => validateString(value),
      description: (value) => validateString(value),
      price: (value) => value < 50000 ? "Please enter a valid price (minimum KSh 50,000)" : null,
      propertyType: (value) => validateString(value),
    },
  });

  const { title, description, price, propertyType } = form.values;
  
  const handleSubmit = () => {
    const {hasError} = form.validate();
    if (!hasError) {
      setPropertyDetails((prev) => ({ 
        ...prev, 
        title, 
        description, 
        price: parseInt(price), 
        propertyType 
      }));
      nextStep();
    }
  };

  return (
    <Box maw={"60%"} mx="auto" my={"md"}>
       <form onSubmit={(e) => {
        e.preventDefault() 
        handleSubmit()
        }}>
        <TextInput
          required
          withAsterisk
          label="Property Title"
          placeholder="Enter property title (e.g., 'Luxury 3BR Villa in Karen')"
          {...form.getInputProps('title')}
          mb="md"
        />
        
        <Textarea
          required
          withAsterisk
          label="Property Description"
          placeholder="Describe the property features, location, and amenities..."
          minRows={4}
          {...form.getInputProps('description')}
          mb="md"
        />
        
        <Select
          required
          withAsterisk
          label="Property Type"
          placeholder="Select property type"
          data={[
            { value: 'for sale', label: 'For Sale' },
            { value: 'for rent', label: 'For Rent' },
            { value: 'off-plan', label: 'Off-Plan' },
          ]}
          {...form.getInputProps('propertyType')}
          mb="md"
        />
        
        <NumberInput
          required
          withAsterisk
          label="Price (KSh)"
          placeholder="Enter price in Kenyan Shillings"
          min={50000}
          max={1000000000}
          thousandSeparator=","
          leftSection="KSh"
          {...form.getInputProps('price')}
          mb="xl"
        />
        
        <Group justify="center" mt="xl">
          <Button variant='default' onClick={prevStep}>Go Back</Button>
          <Button type='submit'>Next</Button>
        </Group>
      </form>
    </Box>
  )
}

export default BasicDetails