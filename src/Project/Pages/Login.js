import React from "react";

const Login = () => {
  return (
    <div className="container-fluid">
      <div className="login">
        Welecome to login
        <div className="form-group">
          <label>User Name </label>
          <input
            className="form-control"
            name="fname"
            placeholder="First Name"
          ></input>
        </div>
        <div className="form-group">
          <label>User Name </label>
          <input
            className="form-control"
            name="fname"
            placeholder="First Name"
          ></input>
        </div>
        <div className="form-group">
          <button>Register</button>
        </div>
      </div>
    </div>
  );
};

export default Login;
