import { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import MenuPizarra from "./components/MenuPizarra";

import { obtenerPlatosChilenos } from "./services/api";

function App() {
  const [menu, setMenu] = useState(() => {
    try {
      const saved = localStorage.getItem(
        "cocina_chilena_menu"
      );

      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  });

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const cargarDatos = async () => {
    try {
      setLoading(true);
      setError("");

      const platos = await obtenerPlatosChilenos();

      if (menu.length === 0) {
        setMenu(platos);
      }
    } catch (err) {
      setError("Error al cargar datos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "cocina_chilena_menu",
      JSON.stringify(menu)
    );
  }, [menu]);

  const agregarPrecio = (idMeal) => {
    const precioIngresado = prompt(
      "Ingrese precio:"
    );

    const precio = Number(precioIngresado);

    if (
      Number.isNaN(precio) ||
      precio < 0
    ) {
      alert("Precio inválido");
      return;
    }

    setMenu(
      menu.map((plato) =>
        plato.idMeal === idMeal
          ? { ...plato, precio }
          : plato
      )
    );
  };

  const editarPrecio = (
    idMeal,
    nuevoPrecio
  ) => {
    const precio = Number(nuevoPrecio);

    if (
      Number.isNaN(precio) ||
      precio < 0
    ) {
      alert("Precio inválido");
      return;
    }

    setMenu(
      menu.map((plato) =>
        plato.idMeal === idMeal
          ? { ...plato, precio }
          : plato
      )
    );
  };

  const eliminarPlato = (idMeal) => {
    setMenu(
      menu.filter(
        (plato) => plato.idMeal !== idMeal
      )
    );
  };

  if (loading)
    return <h2>Cargando menú...</h2>;

  if (error)
    return (
      <div>
        <h2>{error}</h2>

        <button onClick={cargarDatos}>
          Reintentar
        </button>
      </div>
    );

  return (
    <>
      <Navbar />

      <div className="acciones">
        <button
          onClick={() => {
            const id = prompt(
              "Ingrese ID del plato:"
            );

            agregarPrecio(id);
          }}
        >
          Asignar Precio
        </button>
      </div>

      <MenuPizarra
        menu={menu}
        editarPrecio={editarPrecio}
        eliminarPlato={eliminarPlato}
      />
    </>
  );
}

export default App;