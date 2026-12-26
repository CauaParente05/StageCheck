import { createServer } from "node:http";

const paginaInicial = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>StageCheck</title>
  </head>
  <body>
    <main>
      <h1>StageCheck</h1>
      <p>Serviço local ativo.</p>
    </main>
  </body>
</html>`;

/**
 * Inicia o serviço HTTP exclusivamente em loopback.
 * @param {number} [porta=3000] Porta TCP ou zero para alocação pelo sistema.
 * @returns {import("node:http").Server} Servidor que emite `listening` ao
 * ficar disponível ou `error` se a porta estiver indisponível.
 * @throws {RangeError} Se a porta estiver fora do intervalo permitido.
 */
export function iniciarServidor(porta = 3000) {
	const servidor = createServer((pedido, resposta) => {
		if (pedido.method !== "GET" || pedido.url !== "/") {
			resposta.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
			resposta.end("Página não encontrada.");
			return;
		}

		resposta.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
		resposta.end(paginaInicial);
	});

	return servidor.listen(porta, "127.0.0.1");
}
