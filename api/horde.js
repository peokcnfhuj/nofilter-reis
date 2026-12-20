// Proxy sem segredo para a rede gratuita AI Horde (chave anônima pública 0000000000).
// Só repassa os 3 caminhos que o chat usa.
module.exports = async (req, res) => {
  const caminho = String(req.query.caminho || "");
  const permitido = caminho === "status/models?type=text" ||
    caminho === "generate/text/async" ||
    /^generate\/text\/status\/[\w-]+$/.test(caminho);
  if (!permitido) return res.status(400).json({ message: "Caminho não permitido" });
  try {
    const r = await fetch("https://aihorde.net/api/v2/" + caminho, {
      method: req.method === "POST" ? "POST" : "GET",
      headers: { "Content-Type": "application/json", apikey: "0000000000", "Client-Agent": "nofilter-reis:1.0" },
      body: req.method === "POST" ? JSON.stringify(req.body || {}) : undefined,
    });
    const texto = await r.text();
    res.status(r.status).setHeader("Content-Type", "application/json").send(texto);
  } catch (e) {
    res.status(502).json({ message: "Rede gratuita indisponível agora" });
  }
};
