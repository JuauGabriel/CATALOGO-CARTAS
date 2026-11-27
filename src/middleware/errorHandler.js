const errorHandler = (error, req, res, next) => {
  console.error("Erro:", error);

  if (error.code === "P2025") {
    return res.status(404).json({
      message: "Registro não encontrado."
    });
  }

  if (error.code === "P2003") {
    return res.status(409).json({
      message: "Não é possível realizar essa operação devido a um relacionamento existente."
    });
  }

  if (error.code === "P2002") {
    return res.status(409).json({
      message: "Esse registro já existe."
    });
  }

  return res.status(500).json({
    message: "Erro interno do servidor."
  });
};

export default errorHandler;