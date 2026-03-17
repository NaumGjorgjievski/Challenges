import React, { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import WorkoutTypes from "./WorkoutTypes";

const AddNewWorkout = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [intensity, setIntensity] = useState("");

  const intensityOptions = ["Low", "Medium", "High"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!type || !duration || !intensity) return;

    try {
      await addDoc(collection(db, "workouts"), {
        uid: user?.uid,
        type,
        duration: Number(duration),
        intensity,
        createdAt: serverTimestamp(),
      });

      navigate("/workouts");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="add-workout">
        <h2>Add Workout</h2>

        <div className="workout-type">
          <WorkoutTypes
            value={type}
            onChange={(newValue) => setType(newValue)}
          />
        </div>

        <div className="workout-duration">
          <input
            type="number"
            placeholder="Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
          />
        </div>

        <div className="workout-intensity">
          <select
            value={intensity}
            onChange={(e) => setIntensity(e.target.value)}
          >
            <option value="">Select Intensity</option>

            {intensityOptions.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>
        <div className="add-button">
          <button type="submit">ADD WORKOUT</button>
        </div>
      </div>
    </form>
  );
};

export default AddNewWorkout;
