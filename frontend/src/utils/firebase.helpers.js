import { collection, getDocs, query, limit, orderBy } from "firebase/firestore";
import { httpsCallable } from "firebase/functions";
import { db, functions } from "../firebase";

export const searchEntitiesFn = httpsCallable(functions, "searchEntities");
export const getDeputadoFn    = httpsCallable(functions, "getDeputado");

export async function getTopDeputados(n = 20) {
  const q = query(
    collection(db, "deputados_federais"),
    orderBy("score", "desc"),
    limit(n)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}
