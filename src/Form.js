import React, { useState } from "react";

import "./Form.css";

const Form = () => {
  const [input, setinput] = useState("");
  const [id, setid] = useState("");
  const [Name, setname] = useState("");
  const [Location, setlocation] = useState("");

  const handleSave = () => {
    [id, Name, input, Location].forEach((value) => console.log(value));
  };
  return (
    <div className="forms">
      <div className="description">
        <div className="text">
          <p>Create unit</p>
          <span>
           <i class="fa-solid fa-xmark"></i>
          </span>
        </div>
      </div>
      <hr />
      <div>
        <label className="parent-label">Parent B2B unit</label>

        <select>
          <option></option>
        </select>
        <form>
          <label>ID*</label>
          <input
            type="text"
            placeholder="ID"
            onChange={(e) => {
              setid(e.target.value);
            }}
          ></input>
          <label>Name*</label>
          <input
            type="text"
            placeholder="Name"
            onChange={(e) => {
            setname(e.target.value);
            }}
          ></input>
          <label>Description*</label>
          <input
            type="text"
            placeholder="Description"
            onChange={(e) => {
              setinput(e.target.value);
            }}
          ></input>
          <label>Location*</label>
          <input
            type="text"
            placeholder="Location"
            onChange={(e) => {
              setlocation(e.target.value);
            }}
          ></input>
        </form>
        <div class="button-container">
          <button class="cancel_button">Cancel</button>
          <button class="save_button" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
export default Form;
