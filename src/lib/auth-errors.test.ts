import assert from "node:assert/strict";
import { test } from "node:test";
import { authErrorMessage, isCancelledByUser } from "./auth-errors.ts";

test("dado un error de la API por demasiados pedidos, cuando se traduce, entonces se muestra su mensaje", () => {
  const e = Object.assign(new Error("demasiados pedidos: esperá un minuto y probá de nuevo"), { status: 429 });
  assert.equal(authErrorMessage(e), "Pediste el correo hace muy poco. Esperá un minuto y probá de nuevo.");
});

test("dado un error de la API por email inválido, cuando se traduce, entonces se muestra su mensaje", () => {
  const e = Object.assign(new Error("email inválido"), { status: 422 });
  assert.equal(authErrorMessage(e), "Revisá el correo: no parece válido.");
});

test("dado un error de Firebase, cuando se traduce, entonces sigue funcionando igual", () => {
  assert.equal(authErrorMessage({ code: "auth/email-already-in-use" }), "Ya existe una cuenta con ese correo. Probá iniciar sesión.");
});

test("dado un correo que ya tiene cuenta con contraseña, cuando se intenta entrar con Google, entonces se pide ingresar con la contraseña", () => {
  assert.equal(authErrorMessage({ code: "auth/account-exists-with-different-credential" }), "Ya existe una cuenta con ese correo. Ingresá con tu contraseña.");
});

test("dada una ventana de Google bloqueada o un sitio no autorizado, cuando se traduce, entonces el mensaje dice qué pasó", () => {
  assert.match(authErrorMessage({ code: "auth/popup-blocked" }), /bloqueó la ventana/);
  assert.match(authErrorMessage({ code: "auth/unauthorized-domain" }), /no está autorizado/);
  assert.match(authErrorMessage({ code: "auth/operation-not-allowed" }), /no está habilitado/);
});

test("dada una ventana de Google cerrada por la persona, cuando se evalúa, entonces no se considera un error", () => {
  assert.equal(isCancelledByUser({ code: "auth/popup-closed-by-user" }), true);
  assert.equal(isCancelledByUser({ code: "auth/cancelled-popup-request" }), true);
  assert.equal(isCancelledByUser({ code: "auth/popup-blocked" }), false);
  assert.equal(isCancelledByUser(new Error("x")), false);
});
