import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import { iniciarServidor } from "../src/server.js";

test("o serviço local atende o navegador somente em loopback", async (t) => {
	const servidor = iniciarServidor(0);
	t.after(() => servidor[Symbol.asyncDispose]());
	await once(servidor, "listening");

	const endereco = servidor.address();
	assert.ok(endereco && typeof endereco === "object");
	assert.equal(endereco.address, "127.0.0.1");
	const origem = `http://localhost:${endereco.port}`;

	await t.test(
		"a página inicial identifica o projeto em português",
		async () => {
			const resposta = await fetch(origem);
			assert.equal(resposta.status, 200);
			assert.match(
				resposta.headers.get("content-type") ?? "",
				/^text\/html\b/i,
			);
			const html = await resposta.text();
			assert.match(html, /<html\b[^>]*\blang=["']pt-BR["']/i);
			assert.match(html, /<title>StageCheck<\/title>/);
			assert.match(html, /<h1>StageCheck<\/h1>/);
		},
	);

	await t.test("um caminho desconhecido devolve 404", async () => {
		const resposta = await fetch(`${origem}/inexistente`);
		assert.equal(resposta.status, 404);
	});
});
