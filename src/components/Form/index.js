import { useState } from "react";

const Form = ({ onSubmit }) => {
  const [userName, setUserName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (userName && email) {
      onSubmit({ userName, email });
    } else {
      // window.alert("Please fill in all fields");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-container">
        <div className="form-group">
          <label htmlFor="userName">User Name</label>
          <input
            type="text"
            id="userName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </div>
    </form>
  );
};

export default Form;
