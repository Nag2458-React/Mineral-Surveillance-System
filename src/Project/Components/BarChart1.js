import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const Barchart1 = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((res) => setUsers(res.data.users))
      .catch((err) => console.log(err));
  }, []);

  // Count University-wise Users
  const universityCount = {};
  users.forEach((u) => {
    if (!u.university) return;
    universityCount[u.university] = (universityCount[u.university] || 0) + 1;
  });

  // Convert to Chart Data
  const universityData = Object.entries(universityCount).map(
    ([university, count]) => ({
      university,
      count,
    })
  );

  return (
    <div>
      <BarChart width={"100%"} height={350} data={universityData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="university" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#222020ff" />
      </BarChart>
    </div>
  );
};

export default Barchart1;
