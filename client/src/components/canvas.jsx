import React, { useRef, useEffect } from "react";

const Canvas = ({ points, result, onAddPoint }) => {
  const canvasRef = useRef(null);

  const handleClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    onAddPoint({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 🔴 Draw points
    points.forEach((p) => {
      if (!p) return;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "red";
      ctx.fill();
    });

    // 🟡 Draw Convex Hull (SAFE)
    if (result?.hull && result.hull.length > 0) {
      ctx.beginPath();
      ctx.moveTo(result.hull[0].x, result.hull[0].y);

      result.hull.forEach((p) => {
        if (p) ctx.lineTo(p.x, p.y);
      });

      ctx.closePath();
      ctx.strokeStyle = "yellow";
      ctx.stroke();
    }

    // 🔵 Draw Closest Pair (SAFE)
    if (result?.pair && result.pair.length === 2) {
      const [p1, p2] = result.pair;

      if (p1 && p2) {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = "cyan";
        ctx.stroke();
      }
    }
  }, [points, result]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={500}
      onClick={handleClick}
      style={{ border: "2px solid white", background: "#111" }}
    />
  );
};

export default Canvas;