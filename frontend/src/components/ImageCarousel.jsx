import React, { useState, useEffect } from 'react';
import { Modal } from '@mantine/core';
import { MdClose, MdChevronLeft, MdChevronRight } from 'react-icons/md';

const ImageCarousel = ({ opened, setOpened, images, initialIndex = 0 }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [initialIndex, opened]);

  const goToPrevious = React.useCallback(() => {
    setCurrentIndex(prev => prev === 0 ? images.length - 1 : prev - 1);
  }, [images.length]);

  const goToNext = React.useCallback(() => {
    setCurrentIndex(prev => prev === images.length - 1 ? 0 : prev + 1);
  }, [images.length]);

  const handleKeyDown = React.useCallback((e) => {
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
    if (e.key === 'Escape') setOpened(false);
  }, [goToPrevious, goToNext, setOpened]);

  useEffect(() => {
    if (opened) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [opened, handleKeyDown]);

  if (!images || images.length === 0) return null;

  return (
    <Modal
      opened={opened}
      onClose={() => setOpened(false)}
      size="90vw"
      padding={0}
      styles={{
        modal: {
          backgroundColor: 'rgba(0, 0, 0, 0.95)',
          backdropFilter: 'blur(10px)',
        },
        header: { display: 'none' },
        body: { padding: 0 }
      }}
      centered
    >
      <div className="relative w-full h-[90vh] flex items-center justify-center">
        {/* Close Button */}
        <button
          onClick={() => setOpened(false)}
          className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white !p-2 rounded-full transition-all duration-200"
        >
          <MdClose size={24} />
        </button>

        {/* Image Counter */}
        <div className="absolute top-4 left-4 z-50 bg-black/50 text-white !px-3 !py-1 rounded-full text-sm">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Main Image */}
        <div className="relative w-full h-full flex items-center justify-center !px-16">
          <img
            src={images[currentIndex]}
            alt={`Property image ${currentIndex + 1}`}
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
          />

          {/* Navigation Arrows */}
          {images.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white !p-3 rounded-full transition-all duration-200 hover:scale-110"
              >
                <MdChevronLeft size={28} />
              </button>
              
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white !p-3 rounded-full transition-all duration-200 hover:scale-110"
              >
                <MdChevronRight size={28} />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Strip */}
        {images.length > 1 && (
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 bg-black/30 backdrop-blur-sm rounded-full !px-4 !py-2 max-w-[80vw] overflow-x-auto">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden transition-all duration-200 ${
                  index === currentIndex 
                    ? 'ring-2 ring-white scale-110' 
                    : 'opacity-60 hover:opacity-100 hover:scale-105'
                }`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Swipe Indicators for Mobile */}
        <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 text-white/50 text-xs hidden !max-md:block">
          Swipe left/right or use arrows to navigate
        </div>
      </div>
    </Modal>
  );
};

export default ImageCarousel;