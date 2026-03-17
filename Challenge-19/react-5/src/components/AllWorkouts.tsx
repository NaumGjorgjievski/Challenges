import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import WorkoutItem from "./WorkoutItem";

interface Workout {
  id: string;
  type: string;
  duration: number;
  intensity: string;
  uid: string;
}

const AllWorkouts = () => {
  const { user } = useAuth();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, "workouts"), where("uid", "==", user.uid));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const workoutsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Workout[];
      setWorkouts(workoutsData);
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <div className="all-workouts">
      <h2>Your Workouts</h2>
      {workouts.map((workout) => (
        <div className="workout-list">
          <WorkoutItem
            key={workout.id}
            type={workout.type}
            duration={workout.duration}
            intensity={workout.intensity}
          />
        </div>
      ))}
    </div>
  );
};

export default AllWorkouts;
