import { createContext, useContext, useReducer } from "react";

const WorkoutContext = createContext();

function reducer(state, action) {
  switch (action.type) {
    case "SET_WORKOUTS":
      return { workouts: action.payload };
    case "ADD_WORKOUT":
      return { workouts: [action.payload, ...(state.workouts || [])] };
    case "DELETE_WORKOUT":
      return { workouts: state.workouts.filter((w) => w._id !== action.payload) };
    default:
      return state;
  }
}

export function WorkoutProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { workouts: null });
  return <WorkoutContext.Provider value={{ ...state, dispatch }}>{children}</WorkoutContext.Provider>;
}

export const useWorkouts = () => useContext(WorkoutContext);
