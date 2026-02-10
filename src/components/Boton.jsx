import { useState } from "react";

function Boton() {
  const [texto, setTexto] = useState("Haz clic aquí");

  const handleClick = () => {
    setTexto(
      texto === "Haz clic aquí"
        ? "Si funciona, Visca EL BARÇA"
        : "Haz clic aquí"
    );
  };

  return (
    <button onClick={handleClick}>
      {texto}
    </button>
  );
}

export default Boton;
