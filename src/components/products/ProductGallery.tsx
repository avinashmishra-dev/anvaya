import { useState, useEffect } from 'react';

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [productName]);

  const activeImage = images[selectedIndex] ?? images[0];

  return (
    <div className="space-y-4">
      <div className="aspect-[4/5] w-full overflow-hidden bg-[#F3EDE2] border border-[#E2D9CA]">
        <img
          src={activeImage}
          alt={productName}
          className="w-full h-full object-cover object-center transition-opacity duration-300"
        />
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {images.map((img, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={`${img}-${index}`}
                type="button"
                onClick={() => setSelectedIndex(index)}
                aria-label={`View image ${index + 1} of ${productName}`}
                className={`aspect-square overflow-hidden bg-[#F3EDE2] border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#1E1C1A] ring-1 ring-[#1E1C1A]'
                    : 'border-[#E2D9CA] opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`${productName} view ${index + 1}`}
                  className="w-full h-full object-cover object-center"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
