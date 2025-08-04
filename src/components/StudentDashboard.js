import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function StudentDashboard() {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    const fetchClasses = async () => {
      const snapshot = await getDocs(collection(db, "classes"));
      const data = snapshot.docs.map((doc) => doc.data());
      setClasses(data);
    };
    fetchClasses();
  }, []);

  return (
    <div>
      <h2>Student Dashboard</h2>
      <h3>Available Classes</h3>
      {classes.map((cls, idx) => (
        <div key={idx}>
        <a href={cls.link} target="_blank" rel="noreferrer">Join Class</a>: {cls.topic}
      </div>
      ))}
    </div>
  );
}