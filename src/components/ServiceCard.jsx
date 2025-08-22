// src/components/ServiceCard.jsx
import React from "react";

const ServiceCard = ({ service, onClick }) => {
  return (
    <div
      className="border rounded-lg p-4 shadow hover:shadow-lg cursor-pointer"
      onClick={onClick}
    >
      <img
        src={service.images[0]}
        alt={service.name}
        className="w-40 h-32 object-cover rounded mb-2"
      />
      <h2 className="text-xl font-semibold">{service.name}</h2>
      <p className="text-gray-600">Category: {service.category}</p>
      <p className="text-gray-600">Price: ${service.price}</p>
      <p className="text-gray-600">Rating: {service.rating}</p>
      <button className="mt-2 px-4 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
        View / Book
      </button>
    </div>
  );
};

export default ServiceCard;
