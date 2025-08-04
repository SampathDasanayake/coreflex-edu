import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { addDoc, collection, getDocs } from "firebase/firestore";

export default function TrainerDashboard() {
  const [topic, setTopic] = useState("");
  const [classes, setClasses] = useState([]);

  const startClass = async () => {
    const room = `CoreFlexEduClass-${Date.now()}`;
    await addDoc(collection(db, "classes"), {
      topic,
      link: `https://meet.jit.si/${room}#config.disableModeratorIndicator=true`,
      timestamp: new Date()
    });
    window.open(`https://meet.jit.si/${room}#config.disableModeratorIndicator=true`,"_blank");
    alert("Class started!");
  };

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
      <h2>Trainer Dashboard</h2>
      <input placeholder="Class Topic" onChange={(e) => setTopic(e.target.value)} />
      <button onClick={startClass}>Start New Class</button>
      <h3>Past Classes</h3>
      {classes.map((cls, idx) => (
        <div key={idx}>
        <a href={cls.link} target="_blank" rel="noreferrer">Join</a>: {cls.topic}
      </div>
      ))}
    </div>
  );
}