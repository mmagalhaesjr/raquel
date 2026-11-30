
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { usuariosAutorizados } from "../../components/Curso/ListaLogin/ListaLogin";

import {
  Button,
  Card,
  Input,
  StyledCurso,
  Title,
} from "./styled";

import { PiKeyReturnLight } from "react-icons/pi";

export default function LoginCurso() {
  const [codigo, setCodigo] = useState("");

  const navigate = useNavigate();

  function handleLogin() {
    const codigoLimpo = codigo.trim().toLowerCase();

    const usuario = usuariosAutorizados.find(
      (pessoa) => pessoa.codigo === codigoLimpo
    );

    if (!usuario) {
      alert("Código inválido");
      return;
    }

    sessionStorage.setItem("cursoLogado", "true");
    sessionStorage.setItem("cursoNome", usuario.nome);

    // Após o login, vai para a seleção de cursos
    navigate("/selecaocursos");
  }

  return (
    <StyledCurso>
      <PiKeyReturnLight
        id="icone"
        onClick={() => navigate("/")}
      />

      <Card>
        <Title>Login do Curso</Title>

        <Input
          type="password"
          placeholder="Digite seu código de acesso"
          value={codigo}
          onChange={(e) => setCodigo(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleLogin();
            }
          }}
        />

        <Button onClick={handleLogin}>
          Entrar
        </Button>
      </Card>
    </StyledCurso>
  );
}
