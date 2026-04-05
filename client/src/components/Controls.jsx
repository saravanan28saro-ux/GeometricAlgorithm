import { convexHull } from "../algorithms/convexHull";
import { closestPair } from "../algorithms/closestPair";

const Controls = ({ points, setPoints, setResult }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      
      <button
        onClick={() => {
          if (points.length < 3) {
            alert("Need at least 3 points for Convex Hull");
            return;
          }
          setResult({ hull: convexHull(points) });
        }}
      >
        Convex Hull
      </button>

      <button
        onClick={() => {
          if (points.length < 2) {
            alert("Need at least 2 points for Closest Pair");
            return;
          }
          setResult(closestPair(points));
        }}
      >
        Closest Pair
      </button>

      <button
        onClick={() => {
          setPoints([]);
          setResult({});
        }}
      >
        Clear
      </button>

    </div>
  );
};

export default Controls;