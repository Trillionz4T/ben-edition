import React, { useState } from 'react'
import { Container, Stepper, Modal } from '@mantine/core'
import AddLocation from './AddLocation';   
import { useAuth0 } from '@auth0/auth0-react';
import UploadImage from './UploadImage';
import BasicDetails from './BasicDetails';
import Facilities from './Facilities';

const AddPropertyModal = ({ opened, setOpened }) => {

    const [active, setActive] = useState(0);
    const {user} = useAuth0();
    const [propertyDetails, setPropertyDetails] = useState({
      title: "",
      description: "",
      price: "",
      country: "",
      city: "",
      address: "",
      image: null, // Keep for backward compatibility
      images: [], // New field for multiple images
      facilities: {
        bedrooms: 0,
        bathrooms: 0,
        parkings: 0
      },
      propertyType: "for sale", // ✅ added
      userEmail: user?.email
    });

    const nextStep = () => {
      setActive((current) => (current < 4 ? current + 1 : current));
    };

    const prevStep = () => {
      setActive((current) => (current > 0 ? current - 1 : current));
    };

    const resetForm = () => {
      setPropertyDetails({
        title: "",
        description: "",
        price: "",
        country: "",
        city: "",
        address: "",
        image: null,
        images: [],
        facilities: {
          bedrooms: 0,
          bathrooms: 0,
          parkings: 0
        },
        userEmail: user?.email
      });
      setActive(0);
    };

    const handleClose = () => {
      setOpened(false);
      // Optional: Reset form when modal is closed
      // resetForm();
    };

    return (
        <Modal
         opened={opened}
         onClose={handleClose}
         closeOnClickOutside
         size="90rem"
         // Mobile responsive sizing
         fullScreen={window.innerWidth < 768} // Full screen on mobile
         styles={{
           modal: {
             maxHeight: window.innerWidth < 768 ? '100vh' : '90vh',
             overflow: 'hidden',
           },
           body: {
             padding: window.innerWidth < 768 ? '1rem' : '1.5rem',
             height: '100%',
             overflow: 'auto',
           },
           header: {
             padding: window.innerWidth < 768 ? '1rem 1rem 0.5rem' : '1.5rem 1.5rem 1rem',
             borderBottom: window.innerWidth < 768 ? '1px solid #e5e5e5' : 'none',
           }
         }}
        >
            <Container 
              h={window.innerWidth < 768 ? "auto" : "34rem"} 
              w={"100%"} 
              p={0}
              style={{
                minHeight: window.innerWidth < 768 ? 'calc(100vh - 120px)' : '34rem',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
                {/* Header - More compact on mobile */}
                <div className={`font-bold ${window.innerWidth < 768 ? 'text-lg mb-4' : 'text-2xl mb-10'}`}>
                  <h1 className={`font-bold ${window.innerWidth < 768 ? 'text-lg mb-2 text-slate-950' : 'text-2xl mb-5 text-slate-950'}`}>
                    Benford Edition
                  </h1>
                  <p className={`font-bold ${window.innerWidth < 768 ? 'text-sm mb-1 text-slate-600' : 'text-2xl mb-2 text-slate-600'}`}>
                    A  <span className='bg-gradient-to-r from-orange-300 to-silver-100 bg-clip-text text-transparent' href="https://wa.me/254705429463?text=Hello%2C%20Custos%20Stator%%2C%20I%20am%20interested%20in%20your%20services">
                      &copy;Custos Stator
                    </span> creation
                  </p>
                </div>

                {/* Stepper Container */}
                <div style={{ flex: 1, overflow: 'auto' }}>
                  <Stepper 
                    active={active} 
                    onStepClick={setActive}
                    // Mobile responsive stepper
                    orientation={window.innerWidth < 768 ? "vertical" : "horizontal"}
                    iconSize={window.innerWidth < 768 ? 28 : 32}
                    styles={{
                      step: {
                        minWidth: window.innerWidth < 768 ? 'auto' : undefined,
                      },
                      stepLabel: {
                        fontSize: window.innerWidth < 768 ? '0.875rem' : '1rem',
                        fontWeight: 600,
                      },
                      stepDescription: {
                        fontSize: window.innerWidth < 768 ? '0.75rem' : '0.875rem',
                      },
                      content: {
                        paddingTop: window.innerWidth < 768 ? '1rem' : '1.5rem',
                      }
                    }}
                  >
                    <Stepper.Step label="Location" description="Add location">
                      <AddLocation 
                         nextStep={nextStep}
                         propertyDetails={propertyDetails}
                         setPropertyDetails={setPropertyDetails}
                      />
                    </Stepper.Step>
                    <Stepper.Step label="Images" description="Upload property images">
                       <UploadImage 
                         prevStep={prevStep}
                         nextStep={nextStep}
                         propertyDetails={propertyDetails}
                         setPropertyDetails={setPropertyDetails}
                      />
                    </Stepper.Step>
                    <Stepper.Step label="Basics" description="Details about the property">
                       <BasicDetails
                         prevStep={prevStep}
                         nextStep={nextStep}
                         propertyDetails={propertyDetails}
                         setPropertyDetails={setPropertyDetails}
                      />
                    </Stepper.Step>
                    <Stepper.Step label="Facilities" description="Add facilities">
                       <Facilities
                         prevStep={prevStep}
                         nextStep={nextStep}
                         propertyDetails={propertyDetails}
                         setPropertyDetails={setPropertyDetails}
                         setOpened={setOpened}
                         setActiveStep={setActive}
                         resetForm={resetForm}
                      />
                    </Stepper.Step>
                    <Stepper.Completed>
                      <div className={`text-center ${window.innerWidth < 768 ? 'py-4' : 'py-8'}`}>
                        <h3 className={`font-semibold ${window.innerWidth < 768 ? 'text-lg mb-2' : 'text-xl mb-4'} text-green-600`}>
                          Property Added Successfully!
                        </h3>
                        <p className={`${window.innerWidth < 768 ? 'text-sm' : 'text-base'} text-gray-600`}>
                          Click back button to add another property or close to finish
                        </p>
                      </div>
                    </Stepper.Completed>
                  </Stepper>
                </div>
            </Container>
        </Modal>
    )
}

export default AddPropertyModal