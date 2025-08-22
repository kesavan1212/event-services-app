// src/pages/ServiceList.jsx
import React, { useContext } from "react";
import { services } from "../api/mockApi";
import ServiceCard from "../components/ServiceCard";
import ServiceDetailModal from "../components/Servicedetailmodal";
import { BookingContext } from "../context/BookingContext";

const ServiceList = () => {
  const { setSelectedService } = useContext(BookingContext);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6">Event Services</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onClick={() => setSelectedService(service)}
          />
        ))}
      </div>

      <ServiceDetailModal />
    </div>
  );
};

export default ServiceList;
