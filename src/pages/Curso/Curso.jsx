
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  cursoDiversidade,
  cursoSaudeMental,
} from "../../components/Curso/ListaVideos/ListaVideos";

import {
  AulaButton,
  Button,
  Chevron,
  Layout,
  ModuleHeader,
  Sidebar,
  VideoArea,
} from "./styled";

// ---------- Progresso (localStorage) ----------

// Uma chave por aluno e por curso
function chaveProgresso(nome, cursoId) {
  return `cursoProgresso_${cursoId}_${nome}`;
}

function carregarProgresso(nome, cursoId) {
  if (!nome || !cursoId) return [];

  try {
    return (
      JSON.parse(
        localStorage.getItem(chaveProgresso(nome, cursoId))
      ) || []
    );
  } catch {
    return [];
  }
}

function salvarProgresso(nome, cursoId, concluidas) {
  localStorage.setItem(
    chaveProgresso(nome, cursoId),
    JSON.stringify(concluidas)
  );
}

// Identificador de cada aula: "modulo-aula"
function idAula(moduloIndex, aulaIndex) {
  return `${moduloIndex}-${aulaIndex}`;
}

export default function Curso() {
  const navigate = useNavigate();

  const nome = sessionStorage.getItem("cursoNome") || "";

  // Curso escolhido na página de seleção
  const cursoId = sessionStorage.getItem("cursoSelecionado");

  // Carrega os módulos do curso selecionado
  const modulos =
    cursoId === "saudeMental"
      ? cursoSaudeMental
      : cursoDiversidade;

  // Guarda a posição da aula selecionada
  const [aulaSelecionada, setAulaSelecionada] = useState(null);

  const [moduloAberto, setModuloAberto] = useState(null);

  const [concluidas, setConcluidas] = useState(() =>
    carregarProgresso(nome, cursoId)
  );

  // ---------- Proteção de acesso ----------

  useEffect(() => {
    if (sessionStorage.getItem("cursoLogado") !== "true") {
      navigate("/login", { replace: true });
      return;
    }

    if (
      cursoId !== "diversidade" &&
      cursoId !== "saudeMental"
    ) {
      navigate("/cursos", { replace: true });
    }
  }, [navigate, cursoId]);

  // ---------- Regras de progresso ----------

  function aulaConcluida(m, a) {
    return concluidas.includes(idAula(m, a));
  }

  function moduloConcluido(m) {
    return modulos[m].aulas.every((_, a) =>
      aulaConcluida(m, a)
    );
  }

  // Módulo 1 sempre liberado;
  // os demais só depois de concluir o módulo anterior
  function moduloLiberado(m) {
    return m === 0 || moduloConcluido(m - 1);
  }

  function marcarConcluida() {
    if (!aulaSelecionada) return;

    const { m, a } = aulaSelecionada;
    const id = idAula(m, a);

    if (!concluidas.includes(id)) {
      const novas = [...concluidas, id];

      setConcluidas(novas);
      salvarProgresso(nome, cursoId, novas);
    }

    // Avança automaticamente para a próxima aula
    if (a + 1 < modulos[m].aulas.length) {
      setAulaSelecionada({ m, a: a + 1 });
    } else if (m + 1 < modulos.length) {
      setModuloAberto(m + 1);
      setAulaSelecionada({ m: m + 1, a: 0 });
    }
  }

  function abrirModulo(index) {
    if (!moduloLiberado(index)) {
      alert("Conclua o módulo anterior para liberar este.");
      return;
    }

    setModuloAberto(
      moduloAberto === index ? null : index
    );
  }

  // ---------- Curso completo ----------

  const cursoConcluido = modulos.every((_, m) =>
    moduloConcluido(m)
  );

  function solicitarCertificado() {
    navigate("/certificado");
  }

  // ---------- Progresso geral ----------

  const totalAulas = modulos.reduce(
    (soma, mod) => soma + mod.aulas.length,
    0
  );

  const percentual = totalAulas
    ? Math.round((concluidas.length / totalAulas) * 100)
    : 0;

  const aulaAtual = aulaSelecionada
    ? modulos[aulaSelecionada.m]?.aulas[aulaSelecionada.a]
    : null;

  return (
    <Layout>
      <Sidebar>
        <h3 id="nome">Bem-vindo, {nome}</h3>

        <p style={{ margin: "0 0 12px" }}>
          Progresso: {percentual}% ({concluidas.length}/{totalAulas} aulas)
        </p>

        {cursoConcluido && (
          <Button
            onClick={solicitarCertificado}
            style={{
              marginBottom: "16px",
              width: "100%",
            }}
          >
            Solicitar certificado
          </Button>
        )}

        {modulos.map((modulo, m) => {
          const liberado = moduloLiberado(m);

          const feitas = modulo.aulas.filter((_, a) =>
            aulaConcluida(m, a)
          ).length;

          return (
            <div key={m}>
              <ModuleHeader
                onClick={() => abrirModulo(m)}
                style={{
                  opacity: liberado ? 1 : 0.5,
                  cursor: liberado ? "pointer" : "not-allowed",
                }}
              >
                {liberado ? "" : "🔒 "}
                {modulo.nome} ({feitas}/{modulo.aulas.length})

                <Chevron>
                  {moduloAberto === m ? "▲" : "▼"}
                </Chevron>
              </ModuleHeader>

              {moduloAberto === m &&
                liberado &&
                modulo.aulas.map((aula, a) => (
                  <AulaButton
                    key={a}
                    onClick={() =>
                      setAulaSelecionada({ m, a })
                    }
                    style={{
                      fontWeight:
                        aulaSelecionada?.m === m &&
                        aulaSelecionada?.a === a
                          ? "bold"
                          : "normal",
                    }}
                  >
                    {aulaConcluida(m, a) ? "✓ " : ""}
                    {aula.titulo}
                  </AulaButton>
                ))}
            </div>
          );
        })}
      </Sidebar>

      <VideoArea>
        {aulaAtual ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: "100%",
              height: "100%",
            }}
          >
            <iframe
              key={aulaAtual.video}
              width="100%"
              style={{ flex: 1 }}
              src={aulaAtual.video}
              title={aulaAtual.titulo}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />

            <div
              style={{
                padding: "12px 0",
                textAlign: "right",
              }}
            >
              {cursoConcluido ? (
                <Button onClick={solicitarCertificado}>
                  Solicitar certificado
                </Button>
              ) : (
                <Button onClick={marcarConcluida}>
                  {aulaConcluida(
                    aulaSelecionada.m,
                    aulaSelecionada.a
                  )
                    ? "Próxima aula"
                    : "Marcar como concluída"}
                </Button>
              )}
            </div>
          </div>
        ) : (
          <p>Selecione uma aula</p>
        )}
      </VideoArea>
    </Layout>
  );
}
