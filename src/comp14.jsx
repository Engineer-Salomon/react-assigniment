
import React, { useState } from "react";
import "./App.css";

function Comp14() {
  // Track the current step
  const [step, setStep] = useState(1);

  // Store all form information
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    country: "",
    city: "",
    address: "",
    cardholder: "",
    cardNumber: "",
    expiry: ""
  });

  // Store validation errors
  const [errors, setErrors] = useState({});

  // Update form values
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Validate each step
  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.name.trim()) {
        newErrors.name = "Name is required";
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Enter a valid email";
      }
    }

    if (step === 2) {
      if (!formData.country.trim()) {
        newErrors.country = "Country is required";
      }

      if (!formData.city.trim()) {
        newErrors.city = "City is required";
      }

      if (!formData.address.trim()) {
        newErrors.address = "Address is required";
      }
    }

    if (step === 3) {
      if (!formData.cardholder.trim()) {
        newErrors.cardholder = "Cardholder name is required";
      }

      if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ""))) {
        newErrors.cardNumber = "Enter a 16-digit demo card number";
      }

      if (!formData.expiry.trim()) {
        newErrors.expiry = "Expiry date is required";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Move to next step
  const nextStep = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  // Move to previous step
  const previousStep = () => {
    setErrors({});
    setStep(step - 1);
  };

  // Submit the form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateStep()) {
      alert("Form completed successfully!");

      console.log("Form Data:", formData);
    }
  };

  return (
    <div className="container">
      <form
        className="multi-form"
        onSubmit={handleSubmit}
      >
        <h2>Registration Form</h2>

        {/* Progress indicator */}
        <div className="progress">
          <div
            className="progress-bar"
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>

        <p className="step-text">
          Step {step} of 3
        </p>

        {/* STEP 1: PERSONAL INFORMATION */}
        {step === 1 && (
          <div>
            <h3>Personal Information</h3>

            <label>Full Name</label>
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error">{errors.name}</p>}

            <label>Email</label>
            <input
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>
        )}

        {/* STEP 2: ADDRESS INFORMATION */}
        {step === 2 && (
          <div>
            <h3>Address Information</h3>

            <label>Country</label>
            <input
              name="country"
              type="text"
              placeholder="Enter your country"
              value={formData.country}
              onChange={handleChange}
            />
            {errors.country && <p className="error">{errors.country}</p>}

            <label>City</label>
            <input
              name="city"
              type="text"
              placeholder="Enter your city"
              value={formData.city}
              onChange={handleChange}
            />
            {errors.city && <p className="error">{errors.city}</p>}

            <label>Street Address</label>
            <input
              name="address"
              type="text"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
            />
            {errors.address && <p className="error">{errors.address}</p>}
          </div>
        )}

        {/* STEP 3: PAYMENT INFORMATION */}
        {step === 3 && (
          <div>
            <h3>Payment Information</h3>

            <label>Cardholder Name</label>
            <input
              name="cardholder"
              type="text"
              placeholder="Name on card"
              value={formData.cardholder}
              onChange={handleChange}
            />
            {errors.cardholder && <p className="error">{errors.cardholder}</p>}

            <label>Card Number (demo only)</label>
            <input
              name="cardNumber"
              type="text"
              placeholder="16-digit test number"
              value={formData.cardNumber}
              onChange={handleChange}
            />
            {errors.cardNumber && <p className="error">{errors.cardNumber}</p>}

            <label>Expiry Date</label>
            <input
              name="expiry"
              type="month"
              value={formData.expiry}
              onChange={handleChange}
            />
            {errors.expiry && <p className="error">{errors.expiry}</p>}
          </div>
        )}

        {/* NAVIGATION BUTTONS */}
        <div className="buttons">

          {step > 1 && (
            <button
              type="button"
              className="previous"
              onClick={previousStep}
            >
              Previous
            </button>
          )}

          {step < 3 ? (
            <button
              type="button"
              onClick={nextStep}
            >
              Next
            </button>
          ) : (
            <button type="submit">
              Submit
            </button>
          )}

        </div>
      </form>
    </div>
  );
}

export default Comp14;
