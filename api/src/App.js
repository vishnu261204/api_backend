import './App.css';
import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    age: '',
    image: null
  });
  console.log(formData);
      const handleChange = (e) => {
      if (e.target.type === 'file') {
        setFormData({ ...formData, [e.target.name]: e.target.files[0] });
      } else {
        setFormData({ ...formData, [e.target.name]: e.target.value });
      }
    };
    const handleSubmit = async (e) => {
    e.preventDefault();
    let base64Image = null;
    if (formData.image) {
      base64Image = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = function(event) {
          resolve(event.target.result);
        };
        reader.readAsDataURL(formData.image);
      });
    }
    const data = {
      name: formData.name,
      username: formData.username,
      age: formData.age,
      image: base64Image
    };
    console.log(data);
    if (!formData.image) {
      alert("Please select an image before submitting!");
    return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/submit', data, {
        headers: { 'Content-Type': 'application/json' }
      });
      console.log("Response from backend:", res.data);
      alert("Form submitted successfully!");
    } catch (err) {
      console.error("Error sending data:", err);
      alert("Error submitting form");
    }
  };
  return (
    <div className="signup-container">
      <form className="signup-form"  onSubmit={handleSubmit} >
        <h2>Api Form</h2>
        <div className="signup-columns">
          <div className="signup-column">
            <div className="signup-inputBox">
              <input name="name" onChange={handleChange} placeholder="Full Name" required />
            </div>
            <div className="signup-inputBox">
              <input name="username" onChange={handleChange} placeholder="User Name" required />
            </div>
            <div className="signup-inputBox">
              <input name="age" onChange={handleChange} placeholder="Age" required />
            </div>
            <div className="image-upload">
                  <input type="file" name="image" onChange={handleChange} accept="image/*"/>
            </div>
          </div>
        </div>
        <br/>
        <div className="signup-inputBox">
          <input type="submit" value="Submit" />
        </div>
      </form>
    </div>
  )
};
export default App;
