import React, { useEffect, useState, useRef } from 'react'
import { MdOutlineCloudUpload, MdClose, MdAdd } from 'react-icons/md'
import { Button, Group } from '@mantine/core'

const UploadImage = ({ prevStep, nextStep, propertyDetails, setPropertyDetails }) => {
  const [images, setImages] = useState(propertyDetails.images || []);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const cloudinaryRef = useRef();
  const widgetRef = useRef();

  const handleNext = () => { 
    setPropertyDetails((prev) => ({ 
      ...prev, 
      images: images,
      image: images[0] || null // Keep main image for backward compatibility
    }));
    nextStep();
  };

  useEffect(() => {
    cloudinaryRef.current = window.cloudinary;
    widgetRef.current = cloudinaryRef.current.createUploadWidget({
      cloudName: "dyjyye9xn",
      uploadPreset: "xyzbenford",
      maxFiles: 10, // Allow up to 10 images
      multiple: true
    }, (err, result) => {
      if (result.event === "success") {
        setImages(prev => [...prev, result.info.secure_url]);
      }
    });
  }, []);

  const removeImage = (indexToRemove) => {
    setImages(prev => prev.filter((_, index) => index !== indexToRemove));
    if (mainImageIndex >= images.length - 1) {
      setMainImageIndex(Math.max(0, images.length - 2));
    }
  };

  const setAsMainImage = (index) => {
    setMainImageIndex(index);
  };

  return (
    <div className='!mt-8 flexCenter flex-col gap-6 w-full max-w-4xl !mx-auto'>
      {/* Main Image Display */}
      {images.length === 0 ? (
        <div 
          onClick={() => widgetRef.current.open()} 
          className='flexCenter flex-col w-full h-[24rem] border-dashed border-2 cursor-pointer border-gray-300 rounded-xl hover:border-gray-400 transition-colors bg-gray-50 hover:bg-gray-100'
        >
          <MdOutlineCloudUpload size={48} color="gray" />
          <span className='text-gray-600 font-medium'>Upload Property Images</span>
          <span className='text-sm text-gray-400 !mt-1'>Support up to 10 images</span>
        </div>
      ) : (
        <div className='w-full'>
          {/* Main Image */}
          <div className='relative w-full h-[24rem] rounded-xl overflow-hidden shadow-lg !mb-4'>
            <img 
              src={images[mainImageIndex]} 
              alt={`Property image ${mainImageIndex + 1}`} 
              className='h-full w-full object-cover' 
            />
            <div className='absolute top-3 right-3 bg-black/50 text-white !px-2 !py-1 rounded-md text-sm'>
              {mainImageIndex + 1} / {images.length}
            </div>
          </div>

          {/* Thumbnail Gallery */}
          <div className='flex flex-wrap gap-3 justify-center'>
            {images.map((image, index) => (
              <div 
                key={index}
                className={`relative group cursor-pointer transition-all duration-200 ${
                  index === mainImageIndex 
                    ? 'ring-3 ring-blue-500 scale-105' 
                    : 'hover:scale-105 hover:shadow-md'
                }`}
                onClick={() => setAsMainImage(index)}
              >
                <img 
                  src={image} 
                  alt={`Thumbnail ${index + 1}`}
                  className='w-20 h-20 object-cover rounded-lg'
                />
                
                {/* Remove Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(index);
                  }}
                  className='absolute -top-2 -right-2 bg-red-500 hover:bg-red-600 text-white rounded-full !p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-md'
                >
                  <MdClose size={14} />
                </button>

                {/* Main Image Indicator */}
                {index === mainImageIndex && (
                  <div className='absolute bottom-1 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-xs !px-2 !py-0.5 rounded-full'>
                    Main
                  </div>
                )}
              </div>
            ))}

            {/* Add More Button */}
            {images.length < 10 && (
              <div 
                onClick={() => widgetRef.current.open()}
                className='w-20 h-20 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-gray-400 hover:bg-gray-50 flexCenter transition-colors group'
              >
                <MdAdd size={24} className='text-gray-400 group-hover:text-gray-600' />
              </div>
            )}
          </div>

          {/* Image Count Info */}
          <div className='text-center !mt-3 text-sm text-gray-500'>
            {images.length} / 10 images uploaded
            {images.length < 10 && (
              <span className='block text-xs !mt-1'>Click + to add more images</span>
            )}
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <Group justify='center' mt={'xl'} className='!pb-6'>
        <Button onClick={prevStep} variant='outline'>Go Back</Button>
        <Button onClick={handleNext} disabled={images.length === 0}>
          Next ({images.length} image{images.length !== 1 ? 's' : ''})
        </Button>
      </Group>
    </div>
  )
}

export default UploadImage