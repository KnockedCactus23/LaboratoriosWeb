import { useState, useEffect, useRef } from "react";

export const Formulario = () => {

  const [matricula, setMatricula] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellidos, setApellidos] = useState("");
  const [edad, setEdad] = useState("");
  const [universidad, setUniversidad] = useState("");
  const [carrera, setCarrera] = useState("");

  const [enviado, setEnviado] = useState(false);

  const inputMatriculaRef = useRef();

  useEffect(() => {
    inputMatriculaRef.current.focus();
  }, []);

  useEffect(() => {
    if (enviado) {
      console.log("Formulario enviado");
    }
  }, [enviado]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setEnviado(true);
  };

  return (
    <div>
      <h2>Formulario</h2>

      <form onSubmit={handleSubmit}>

        <input
          ref={inputMatriculaRef}
          type="text"
          placeholder="Matricula"
          value={matricula}
          onChange={(e) => setMatricula(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Apellidos"
          value={apellidos}
          onChange={(e) => setApellidos(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Universidad"
          value={universidad}
          onChange={(e) => setUniversidad(e.target.value)}
        />
        <br /><br />

        <input
          type="text"
          placeholder="Carrera"
          value={carrera}
          onChange={(e) => setCarrera(e.target.value)}
        />
        <br /><br />

        <button type="submit">Enviar</button>
      </form>

      {enviado && (
        <div>
          <h3>Datos Ingresados:</h3>
          <p>Matricula: {matricula}</p>
          <p>Nombre: {nombre}</p>
          <p>Apellidos: {apellidos}</p>
          <p>Edad: {edad}</p>
          <p>Universidad: {universidad}</p>
          <p>Carrera: {carrera}</p>
        </div>
      )}
    </div>
  );
};