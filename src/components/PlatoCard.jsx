function PlatoCard({ plato, editarPrecio, eliminarPlato }) {
  const actualizarPrecio = () => {
    const nuevoPrecio = prompt(
      `Nuevo precio para ${plato.strMeal}:`,
      plato.precio
    );

    if (nuevoPrecio === null) return;

    editarPrecio(plato.idMeal, nuevoPrecio);
  };

  return (
    <div className="card">
      <img src={plato.strMealThumb} alt={plato.strMeal} />

      <h3>{plato.strMeal}</h3>

      <p>
        <strong>Precio:</strong> ${plato.precio}
      </p>

      <p>
        <strong>Disponible:</strong>{" "}
        {plato.disponible ? "Sí" : "No"}
      </p>

      <button onClick={actualizarPrecio}>
        Editar Precio
      </button>

      <button
        className="btn-eliminar"
        onClick={() => eliminarPlato(plato.idMeal)}
      >
        Eliminar
      </button>
    </div>
  );
}

export default PlatoCard;