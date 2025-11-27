import React, { useEffect, useState } from "react";
import { getData } from "./API";
import EventTable from "./EventTable";

const Events = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    getProducts();
  }, []);
  let getProducts = async () => {
    let res = await getData();
    setProducts(res.data);
  };
  return (
    <div className="events">
      <h5>Recent Events</h5>
      <EventTable products={products} />
    </div>
  );
};

export default Events;
