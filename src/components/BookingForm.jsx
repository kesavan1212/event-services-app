// src/components/BookingForm.jsx
import React, { useContext } from "react";
import { useForm } from "react-hook-form";
import { BookingContext } from "../context/BookingContext";

const BookingForm = () => {
  const { bookingData, setBookingData } = useContext(BookingContext);
  const { register, handleSubmit } = useForm();

  const nextStep = (data) => {
    setBookingData((prev) => ({ ...prev, ...data, step: prev.step + 1 }));
  };

  const prevStep = () => {
    setBookingData((prev) => ({ ...prev, step: prev.step - 1 }));
  };

  const submitBooking = (data) => {
    alert("Booking confirmed! ✅ Check console for data.");
    console.log({ ...bookingData, ...data });
  };

  return (
    <div className="mt-4">
      {bookingData.step === 1 && (
        <form onSubmit={handleSubmit(nextStep)}>
          <h3 className="font-bold mb-2">Step 1: Select Date & Time</h3>
          <input
            type="date"
            {...register("date", { required: true })}
            className="border p-1 mb-2 w-full"
          />
          <input
            type="time"
            {...register("time", { required: true })}
            className="border p-1 mb-2 w-full"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Next
          </button>
        </form>
      )}

      {bookingData.step === 2 && (
        <form onSubmit={handleSubmit(nextStep)}>
          <h3 className="font-bold mb-2">Step 2: Guest Info</h3>
          <input
            type="number"
            placeholder="Number of Guests"
            {...register("guests", { required: true })}
            className="border p-1 mb-2 w-full"
          />
          <input
            type="text"
            placeholder="Special Requirements"
            {...register("requirements")}
            className="border p-1 mb-2 w-full"
          />
          <div>
            <button
              type="button"
              onClick={prevStep}
              className="mr-2 bg-gray-500 text-white px-3 py-1 rounded"
            >
              Back
            </button>
            <button
              type="submit"
              className="bg-blue-500 text-white px-3 py-1 rounded"
            >
              Next
            </button>
          </div>
        </form>
      )}

      {bookingData.step === 3 && (
        <form onSubmit={handleSubmit(submitBooking)}>
          <h3 className="font-bold mb-2">Step 3: Contact Info & Confirm</h3>
          <input
            type="text"
            placeholder="Your Name"
            {...register("name", { required: true })}
            className="border p-1 mb-2 w-full"
          />
          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
            className="border p-1 mb-2 w-full"
          />
          <div>
            <button
              type="button"
              onClick={prevStep}
              className="mr-2 bg-gray-500 text-white px-3 py-1 rounded"
            >
              Back
            </button>
            <button
              type="submit"
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Confirm Booking
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default BookingForm;
