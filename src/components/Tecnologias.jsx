function Tecnologias() {
  const tecnologias = [
    { id: 1, nombre: "React" },
    { id: 2, nombre: "JavaScript" },
    { id: 3, nombre: "HTML" },
    { id: 4, nombre: "CSS" },
    { id: 5, nombre: "Node.js" },
    { id: 4, nombre: "CSS" },
    { id: 5, nombre: "MongoDB" },
    { id: 6, nombre: "Express.js" },
    { id: 7, nombre: "React Native" },
    { id: 8, nombre: "TypeScript" },
    { id: 9, nombre: "Git" },
    { id: 10, nombre: "Docker" },
  ];

  return (
    <ul>
      {tecnologias.map((tech) => (
        <li key={tech.id}>{tech.nombre}</li>
      ))}
    </ul>
  );
}

export default Tecnologias;
