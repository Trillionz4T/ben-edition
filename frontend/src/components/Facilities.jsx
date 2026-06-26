import React, { useContext } from 'react'
import { useAuth0 } from '@auth0/auth0-react'
import { Box, Button, Group, NumberInput } from '@mantine/core'
import { useForm } from '@mantine/form'
import UserDetailContext from '../context/UserDetailContext'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { createResidency } from '../utils/api'
import useProperties from '../hooks/useProperties'

/**
 * This component is the last step in the property creation process. It displays three
 * input fields for the user to enter the number of bedrooms, bathrooms, and parking
 * spaces in the property. The form is validated to ensure that the user enters a valid
 * number of bedrooms and bathrooms. When the form is submitted, the `createResidency`
 * mutation is called with the entered values and the property details from the previous
 * steps. If the mutation is successful, the property is created and the modal is closed.
 * If there is an error, the user is notified with a toast message.
 */
const Facilities = ({
    prevStep,
    propertyDetails,
    setPropertyDetails,
    setOpened,
    setActiveStep,
    resetForm,
}) => {
   const form = useForm({
    initialValues: {
      bedrooms: propertyDetails?.facilities?.bedrooms || 1,
      parkings: propertyDetails?.facilities?.parkings || 0,
      bathrooms: propertyDetails?.facilities?.bathrooms || 1,
    },
    validate: {
      bedrooms: (value) => 
        value < 1 ? "Please enter at least 1 bedroom" : null,
      bathrooms: (value) => 
        value < 1 ? "Please enter at least 1 bathroom" : null,
    },
  });

  const { bedrooms, bathrooms, parkings } = form.values;
  const handleSubmit = () => {
    const { hasErrors } = form.validate();
    if (!hasErrors) {
      setPropertyDetails((prev) => ({ 
        ...prev, 
        facilities: { bedrooms, parkings, bathrooms },
      }));
      mutate();
    }
  };

  // UPLOAD
  const { user } = useAuth0();
  const { 
    UserDetails: { token },
  } = useContext(UserDetailContext);
  const { refetch: refetchProperties } = useProperties();

  const { mutate, isLoading } = useMutation({
     mutationFn: () => {
        const finalPropertyDetails = {
           ...propertyDetails,
           facilities: { bedrooms, parkings, bathrooms },
        };
        
        console.log("Submitting property with data:", finalPropertyDetails);
        
        return createResidency(
           finalPropertyDetails,
           token,
           user?.email
        );
     },
     onError: (error) => {
        console.error("Property creation error:", error);
        if (error.response?.data?.message) {
           toast.error(error.response.data.message, { position: "bottom-right" });
        } else {
           toast.error("Failed to create property", { position: "bottom-right" });
        }
     },
     onSuccess: () => {
        toast.success("Property created successfully!", { position: "bottom-right" });
        
        // Reset form and close modal
        if (resetForm) {
           resetForm();
        }
        setOpened(false);
        setActiveStep(0);
        refetchProperties();
     },
  });

  return (
    <Box maw={"30%"} mx="auto" my={"sm"}>
      <form 
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <NumberInput
          required
          withAsterisk
          label="Bedrooms"
          placeholder="Number of bedrooms"
          min={1}
          {...form.getInputProps("bedrooms")}
        />
        <NumberInput
          required
          withAsterisk
          label="Bathrooms"
          placeholder="Number of bathrooms"
          min={1}
          {...form.getInputProps("bathrooms")}
        />
        <NumberInput
          label="Parking Spaces"
          placeholder="Number of parking spaces"
          min={0}
          {...form.getInputProps("parkings")}
        />
        <Group justify="center" mt="xl">
          <Button variant='default' onClick={prevStep}>
            Go Back
          </Button>
          <Button type="submit" color='green' disabled={isLoading}>
            {isLoading ? "Creating Property..." : "Create Property"}
          </Button>
        </Group>
      </form>
    </Box>
  )
}

export default Facilities