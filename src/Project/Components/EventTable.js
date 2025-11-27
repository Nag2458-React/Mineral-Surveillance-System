import React from "react";

const EventTable = (props) => {
  return (
    <div className="table-responsive">
      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>User Name</th>
            <th>User Email</th>
            <th>phone</th>
          </tr>
        </thead>
        <tbody>
          {props.products.map((even) => (
            <tr>
              <td>{even.id}</td>
              <td>{even.username}</td>
              <td>{even.email}</td>
              <td>{even.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EventTable;
