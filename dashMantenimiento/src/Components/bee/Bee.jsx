import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import beeImage from "./bee.png"; 

const Bee = () => {
  const containerRef = useRef(null);
  const [containerSize, setContainerSize] = useState({ width: 300, height: 200 });
  const [posicion, setPosition] = useState({ x: 50, y: 50 });
  const [direccion, setDireccion] = useState({ dx: 2, dy: 2 });
  const beeSize = 50; 

  useEffect(() => {
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        setContainerSize({
          width: entry.contentRect.width,
          height: entry.contentRect.height,
        });
      }
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const moveBee = () => {
      setPosition((prev) => {
        let newX = prev.x + direccion.dx;
        let newY = prev.y + direccion.dy;
        let newDx = direccion.dx;
        let newDy = direccion.dy;

        if (newX <= 0) {
          newX = 0;
          newDx = Math.abs(newDx);
        }
        if (newX >= containerSize.width - beeSize) {
          newX = containerSize.width - beeSize;
          newDx = -Math.abs(newDx);
        }

        if (newY <= 0) {
          newY = 0;
          newDy = Math.abs(newDy);
        }
        if (newY >= containerSize.height - beeSize) {
          newY = containerSize.height - beeSize;
          newDy = -Math.abs(newDy);
        }

        setDireccion({ dx: newDx, dy: newDy });
        return { x: newX, y: newY };
      });
    };

    const interval = setInterval(moveBee, 16);
    return () => clearInterval(interval);
  }, [direccion, containerSize]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        // border: "2px solid black",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.img
        src={beeImage}
        alt="Abeja"
        style={{
          width: beeSize,
          height: beeSize,
          position: "absolute",
        }}
        animate={{ x: posicion.x, y: posicion.y }}
        transition={{ type: "tween", ease: "linear", duration: 0.02 }}
      />
    </div>
  );
};

export default Bee;
