import { cert, initializeApp, type ServiceAccount } from "firebase-admin"
import serviceAccount from "../serviceAccountKey.json" with { type: "json" }

const credential: ServiceAccount = {
  projectId: serviceAccount.project_id,
  clientEmail: serviceAccount.client_email,
  privateKey: serviceAccount.private_key,
}

export const app = initializeApp({
  credential: cert(credential),
})
