import React from "react";

interface WorkoutItemProps {
  type: string;
  duration: number;
  intensity: string;
}

const WorkoutItem: React.FC<WorkoutItemProps> = ({
  type,
  duration,
  intensity,
}) => {
  return (
    <div>
      <p>Type: {type}</p>
      <p>Duration: {duration} minutes</p>
      <p>Intensity: {intensity}</p>
    </div>
  );
};

export default WorkoutItem;
