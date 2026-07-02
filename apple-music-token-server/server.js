import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import jwt from 'jsonwebtoken';

const app = Fastify({ logger: true });
await app.register(cors, { origin: true });

function requireEnv(name) {
  const value = process.env[name];
  if (!value) throw new Error('Missing ' + name);
  return value;
}

app.get('/health', async () => ({ ok: true }));

app.get('/apple-music/developer-token', async () => {
  const teamId = requireEnv('APPLE_TEAM_ID');
  const keyId = requireEnv('APPLE_MUSIC_KEY_ID');
  const rawPrivateKey = requireEnv('APPLE_MUSIC_PRIVATE_KEY');
  const privateKey = rawPrivateKey.replace(/\\n/g, '\n');
  const now = Math.floor(Date.now() / 1000);
  const token = jwt.sign(
    { iss: teamId, iat: now, exp: now + 60 * 60 * 12 },
    privateKey,
    { algorithm: 'ES256', header: { alg: 'ES256', kid: keyId } }
  );
  return { developerToken: token, expiresIn: 60 * 60 * 12 };
});

const port = Number(process.env.PORT || 8787);
app.listen({ port, host: '0.0.0.0' });
