import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  // PieChart,
  // Pie,
  // Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

// const COLORS = ["#0088FE", "#FF8042"];

const UserCharts = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://dummyjson.com/users")
      .then((res) => setUsers(res.data.users))
      .catch((err) => console.log(err));
  }, []);

  // -----------------------------
  // 1️⃣ Gender Count (Pie Chart)
  // -----------------------------
  //   const genderData = [
  //     { name: "Male", value: users.filter((u) => u.gender === "male").length },
  //     {
  //       name: "Female",
  //       value: users.filter((u) => u.gender === "female").length,
  //     },
  //   ];

  // -----------------------------
  // 2️⃣ City-wise Count (Bar Chart)
  // -----------------------------
  const cityCount = {};
  users.forEach((u) => {
    const city = u.address.city;
    cityCount[city] = (cityCount[city] || 0) + 1;
  });

  const cityData = Object.entries(cityCount).map(([city, count]) => ({
    city,
    count,
  }));

  // -----------------------------
  // 3️⃣ University-wise Count (Bar Chart)
  // -----------------------------
  const universityCount = {};
  users.forEach((u) => {
    const uni = u.university;
    universityCount[uni] = (universityCount[uni] || 0) + 1;
  });

  // const universityData = Object.entries(universityCount).map(
  //   ([university, count]) => ({
  //     university,
  //     count,
  //   })
  // );

  return (
    <div>
      {/* <PieChart width={400} height={350}>
        <Pie
          data={genderData}
          cx="50%"
          cy="50%"
          outerRadius={120}
          dataKey="value"
          label
        >
          {genderData.map((entry, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart> */}

      {/* BAR CHART – CITY */}

      <BarChart width={"100%"} height={350} data={cityData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="city" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#ac0000" />
      </BarChart>

      {/* BAR CHART – UNIVERSITY */}
      {/* <h3>Users by University</h3>
      <BarChart width={700} height={350} data={universityData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="university" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="count" fill="#8884d8" />
      </BarChart> */}
    </div>
  );
};

export default UserCharts;
