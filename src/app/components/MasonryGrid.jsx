import React from "react";

// Simple responsive masonry layout using CSS columns
// Expects items with at least { id, src, alt }

const MasonryGrid = ({ items, renderItem }) => {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]">
      {items.map((item, index) => (
        <div key={item.id} className="mb-4 break-inside-avoid">
          {renderItem ? (
            renderItem(item, index)
          ) : (
            <img
              src={item.src}
              alt={item.alt}
              className="w-full rounded-2xl object-cover shadow-[0_12px_35px_rgba(0,0,0,0.7)]"
              loading="lazy"
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default MasonryGrid;
