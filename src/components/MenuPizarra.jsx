import PlatoCard from "./PlatoCard";

function MenuPizarra({
  menu,
  editarPrecio,
  eliminarPlato,
}) {
  return (
    <div className="menu-container">
      {menu.map((plato) => (
        <PlatoCard
          key={plato.idMeal}
          plato={plato}
          editarPrecio={editarPrecio}
          eliminarPlato={eliminarPlato}
        />
      ))}
    </div>
  );
}

export default MenuPizarra;