import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

interface WorkoutTypesProps {
  value: string;
  onChange: (value: string) => void;
}

const WorkoutTypes: React.FC<WorkoutTypesProps> = ({ value, onChange }) => {
  const [types, setTypes] = useState<string[]>([]);

  useEffect(() => {
    const fetchTypes = async () => {
      const snapshot = await getDocs(collection(db, "workoutTypes"));
      const data = snapshot.docs.map((doc) => doc.data().name as string);
      setTypes(data);
    };

    fetchTypes();
  }, []);

  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      <option value="">Select Type</option>
      {types.map((type) => (
        <option key={type} value={type}>
          {type}
        </option>
      ))}
    </select>
  );
};

export default WorkoutTypes;
