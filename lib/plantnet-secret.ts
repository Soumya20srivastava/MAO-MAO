let cachedSecret: string | null = null;
let cacheUntil = 0;

export async function getPlantNetApiKey(): Promise<string | null> {
  const localKey = process.env.PLANTNET_API_KEY?.trim();
  if (localKey) return localKey;
  const secretArn = process.env.PLANTNET_SECRET_ARN?.trim();
  if (!secretArn) return null;
  if (cachedSecret && Date.now() < cacheUntil) return cachedSecret;
  const { GetSecretValueCommand, SecretsManagerClient } = await import("@aws-sdk/client-secrets-manager");
  const client = new SecretsManagerClient({ region: process.env.PLANTNET_REGION });
  const response = await client.send(new GetSecretValueCommand({ SecretId: secretArn }));
  const value = response.SecretString?.trim();
  if (!value) throw new Error("PlantNet secret is empty or binary.");
  cachedSecret = value;
  cacheUntil = Date.now() + 10 * 60_000;
  return cachedSecret;
}
