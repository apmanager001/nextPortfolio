import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

const Thailand = () => {
  const images = [
    "/photos/thailand/16.jpg",
    "/photos/thailand/17.jpg",
    "/photos/thailand/18.jpg",
    "/photos/thailand/19.jpg",
    "/photos/thailand/20.jpg",
    "/photos/thailand/21.jpg",
    "/photos/thailand/22.jpg",
    "/photos/thailand/23.jpg",
    "/photos/thailand/24.jpg",
    "/photos/thailand/25.jpg",
    "/photos/thailand/26.jpg",
    "/photos/thailand/27.jpg",
    "/photos/thailand/28.jpg",
  ];
  const lastArray = 12;
  const previousIndex = (index) => (index === 0 ? images.length : index);
  const nextIndex = (index) => (index === images.length - 1 ? 1 : index + 1);

  return (
    <div className="flex flex-col gap-6 items-center">
      {/* Main Carousel */}
      <div className="w-full max-w-2xl">
        <div className="carousel w-full h-96 rounded-2xl overflow-hidden shadow-2xl">
          {images.map((photo, index) => (
            <div
              key={index}
              id={`carousel-${index}`}
              className="carousel-item relative w-full h-full"
            >
              <Image
                src={photo}
                alt={`Thailand Photo ${index + 1}`}
                className="w-full h-full object-cover"
                width={800}
                height={600}
              />

              {/* Navigation Overlay */}
              <div className="absolute inset-0 flex items-center justify-between p-4 opacity-0 hover:opacity-100 transition-opacity duration-300">
                {index === 0 ? (
                  <div></div>
                ) : (
                  <Link
                    href={`#carousel-${previousIndex(index - 1)}`}
                    className="btn btn-circle btn-primary btn-sm shadow-lg hover:scale-110 transition-transform"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Link>
                )}
                {index === lastArray ? (
                  <div></div>
                ) : (
                  <Link
                    href={`#carousel-${nextIndex(index)}`}
                    className="btn btn-circle btn-primary btn-sm shadow-lg hover:scale-110 transition-transform"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </div>

              {/* Image Counter */}
              <div className="absolute bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {index + 1} / {images.length}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Thumbnail Navigation */}
      <div className="w-full max-w-4xl">
        <div className="text-center mb-4">
          <h3 className="text-lg font-semibold flex items-center justify-center gap-2">
            <ImageIcon className="w-5 h-5" />
            Photo Gallery
          </h3>
          <p className="text-sm text-base-content/70">
            Click thumbnails to navigate
          </p>
        </div>

        <div className="flex gap-3 w-full overflow-x-auto pb-4 justify-center">
          {images.map((photo, index) => (
            <div key={index} className="flex-shrink-0">
              <Link href={`photography/#carousel-${index}`}>
                <Image
                  src={photo}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-16 h-16 object-cover rounded-lg cursor-pointer border-2 border-base-300 hover:border-primary transition-colors duration-200 hover:scale-105"
                  width={64}
                  height={64}
                />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Location Info */}
      <div className="card bg-base-200 shadow-lg border border-base-300">
        <div className="card-body text-center">
          <h3 className="card-title justify-center text-lg">Thailand</h3>
          <p className="text-sm text-base-content/70">
            Exploring the vibrant culture, stunning temples, and beautiful
            landscapes of Southeast Asia
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <div className="badge badge-primary">Culture</div>
            <div className="badge badge-secondary">Temples</div>
            <div className="badge badge-accent">Landscapes</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Thailand;
