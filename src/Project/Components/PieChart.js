import React, { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["#ac0000", "#292726ff"];

const UserPieChart = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((res) => setUsers(res.data.users))
      .catch((err) => console.log(err));
  }, []);

  // Count gender
  const data = [
    {
      name: "Male",
      value: users.filter((u) => u.gender === "male").length,
    },
    {
      name: "Female",
      value: users.filter((u) => u.gender === "female").length,
    },
  ];

  return (
    <div>
      <PieChart
        width={400}
        height={350}
        className="text-center"
        style={{ margin: "auto" }}
      >
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={120}
          dataKey="value"
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default UserPieChart;
