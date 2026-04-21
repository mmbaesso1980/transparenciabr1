const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();

const fn = functions.region("us-central1");
const db = admin.firestore();

exports.ping = fn.https.onCall(async () => ({
  status: "ok",
  project: "transparenciabr",
  region: "us-central1",
  timestamp: new Date().toISOString()
}));

exports.searchEntities = fn.https.onCall(async (data) => {
  const q = (data.query || "").toLowerCase().trim();
  if (!q || q.length < 2) return { results: [] };
  const cap = q.charAt(0).toUpperCase() + q.slice(1);
  const snap = await db.collection("deputados_federais")
    .orderBy("nome")
    .startAt(cap)
    .endAt(cap + "\uf8ff")
    .limit(10)
    .get();
  return { results: snap.docs.map(d => ({ id: d.id, ...d.data() })) };
});

exports.getDeputado = fn.https.onCall(async (data) => {
  const { id } = data;
  if (!id) throw new functions.https.HttpsError("invalid-argument", "ID obrigatorio");
  const doc = await db.collection("deputados_federais").doc(id).get();
  if (!doc.exists) throw new functions.https.HttpsError("not-found", "Deputado nao encontrado");
  return { id: doc.id, ...doc.data() };
});
