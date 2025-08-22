// src/components/ServiceDetailModal.jsx
import React, { useContext } from "react";
import { BookingContext } from "../context/BookingContext";

const ServiceDetailModal = () => {
  const { selectedService, setSelectedService } = useContext(BookingContext);

  if (!selectedService) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-11/12 max-w-2xl relative">
        <button
          className="absolute top-2 right-2 text-xl font-bold"
          onClick={() => setSelectedService(null)}
        >
          X
        </button>
        <h2 className="text-2xl font-bold mb-4">{selectedService.name}</h2>
        <p>Category: {selectedService.category}</p>
        <p>Price: ${selectedService.price}</p>
        <p>Rating: {selectedService.rating}</p>

        <div className="grid grid-cols-2 gap-2 mt-4">
          {selectedService.images.map((img, idx) => (
            <img key={idx} src={img} alt={selectedService.name} className="w-full h-40 object-cover rounded" />
          ))}
        </div>

        <div className="mt-4">
          <h3 className="font-bold mb-2">Availability:</h3>
          <ul>
            {selectedService.availability.map((date, idx) => (
              <li key={idx}>{date}</li>
            ))}
          </ul>
        </div>

        <div className="mt-4">
          <h3 className="font-bold mb-2">Reviews:</h3>
          {selectedService.reviews.length ? (
            selectedService.reviews.map((rev) => (
              <p key={rev.id}>
                {rev.name} ({rev.rating}): {rev.comment}
              </p>
            ))
          ) : (
            <p>No reviews yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceDetailModal;
