
import { useNavigate } from "react-router-dom";

import {
  StyledCurso,
  Card,
  Title,
  Button,
} from "./styled";

import { PiKeyReturnLight } from "react-icons/pi";

export default function SelecaoCursos() {
  const navigate = useNavigate();

  function escolherCurso(curso) {
    sessionStorage.setItem("cursoSelecionado", curso);
    navigate("/areadoaluno");
  }

  return (
    <StyledCurso>
        <PiKeyReturnLight
        id="icone"
        onClick={() => navigate("/")}
      />

      <Card>
        <Title>Escolha seu curso</Title>

        <Button
          onClick={() => escolherCurso("diversidade")}
          style={{ width: "100%", marginBottom: "12px" }}
        >
            Treinamento de Diversidade
        </Button>

        <Button
          onClick={() => escolherCurso("saudeMental")}
          style={{ width: "100%" }}
        >
          Saúde Mental e Mundo do Trabalho
        </Button>
      </Card>
    </StyledCurso>
  );
}
