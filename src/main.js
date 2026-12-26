import { iniciarServidor } from "./server.js";

const servidor = iniciarServidor();

servidor.once("listening", () => {
	process.stdout.write("StageCheck disponível em http://localhost:3000/\n");
});

servidor.once("error", (erro) => {
	process.stderr.write(`Falha ao iniciar o StageCheck: ${erro.message}\n`);
	process.exitCode = 1;
});
