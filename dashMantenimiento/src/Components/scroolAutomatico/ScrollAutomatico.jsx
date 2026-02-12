import React, { useState, useEffect, useRef } from "react";

const ScrollAutomatico = ({ items}) => {
  const [posY, setPosY] = useState(0);
  const direccionRef = useRef(1); // Usamos ref para direccion mutable sin reiniciar efecto
  const contenedorRef = useRef(null);
  const contenidoRef = useRef(null);

  useEffect(() => {
    if (!contenedorRef.current || !contenidoRef.current) return;

    const alturaCont = contenedorRef.current.offsetHeight;
    const alturaConten = contenidoRef.current.scrollHeight;

    if (alturaConten <= alturaCont) return; // no scrollear si no hay overflow

    const intervalo = setInterval(() => {
      setPosY((prev) => {
        let nuevo = prev + direccionRef.current * 1;

        if (nuevo > 0) {
          direccionRef.current = -1; // cambiar dirección para subir
          return 0;
        } else if (Math.abs(nuevo) + alturaCont >= alturaConten) {
          direccionRef.current = 1; // cambiar dirección para bajar
          return prev;
        }

        return nuevo;
      });
    }, 30);

    return () => clearInterval(intervalo);
  }, [items]);

  return (
    <div
      ref={contenedorRef}
      style={{
        height: "16vh",
        overflow: "hidden",
        position: "relative"
      }}
    >
      <div
        ref={contenidoRef}
        style={{
          transform: `translateY(${posY}px)`,
          transition: `transform ${30}ms linear`
        }}
      >
        {items.map((item, i) => (
          <div key={i} style={{ padding: "4px 0", borderBottom: "1px solid #eee" }}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScrollAutomatico;