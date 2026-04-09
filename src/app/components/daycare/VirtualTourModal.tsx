import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent } from "../ui/dialog";
import { Button } from "../ui/button";
import { useState } from "react";

interface VirtualTourModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
}

export function VirtualTourModal({ isOpen, onClose, images }: VirtualTourModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-[95vw] max-h-[95vh] p-0 overflow-hidden rounded-[18px]">
        <div className="relative w-full h-[90vh] bg-black">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 w-10 h-10 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Image */}
          <img
            src={images[currentIndex]}
            alt={`Virtual tour ${currentIndex + 1}`}
            className="w-full h-full object-contain"
          />

          {/* Navigation */}
          <Button
            variant="secondary"
            size="icon"
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full w-12 h-12"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full w-12 h-12"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>

          {/* Counter */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full">
            {currentIndex + 1} / {images.length}
          </div>

          {/* Thumbnails */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  index === currentIndex
                    ? "border-white scale-110"
                    : "border-transparent opacity-50 hover:opacity-100"
                }`}
              >
                <img src={image} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
