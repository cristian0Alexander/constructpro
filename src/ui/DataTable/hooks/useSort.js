import { useMemo, useState } from "react";

function useSort(data) {
  const [sortBy, setSortBy] = useState(null);
  const [direction, setDirection] = useState("asc");

  const ordenar = (campo) => {
    if (sortBy === campo) {
      setDirection((prev) =>
        prev === "asc" ? "desc" : "asc"
      );
    } else {
      setSortBy(campo);
      setDirection("asc");
    }
  };

  const datosOrdenados = useMemo(() => {
    if (!sortBy) return data;

    const copia = [...data];

    copia.sort((a, b) => {
      let valorA = a[sortBy];
      let valorB = b[sortBy];

      if (typeof valorA === "string") {
        valorA = valorA.toLowerCase();
        valorB = valorB.toLowerCase();
      }

      if (valorA < valorB)
        return direction === "asc"
          ? -1
          : 1;

      if (valorA > valorB)
        return direction === "asc"
          ? 1
          : -1;

      return 0;
    });

    return copia;
  }, [data, sortBy, direction]);

  return {
    datosOrdenados,
    ordenar,
    sortBy,
    direction,
  };
}

export default useSort;