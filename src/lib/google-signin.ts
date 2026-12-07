import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { isCancelledByUser } from "./auth-errors";
import { firebaseAuth } from "./firebase";

/**
 * Ingresa con una cuenta de Google en una ventana emergente. Devuelve false si la persona cerró la ventana sin elegir
 * (no es un error); cualquier otro problema se lanza para mostrarlo. Una cuenta de Google ya trae el correo verificado.
 */
export async function signInWithGoogle(): Promise<boolean> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" }); // que deje elegir la cuenta aunque ya haya una abierta
  try {
    await signInWithPopup(firebaseAuth(), provider);
    return true;
  } catch (e) {
    if (isCancelledByUser(e)) return false;
    throw e;
  }
}
