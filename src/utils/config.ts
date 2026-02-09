/**
 * dotenv-based configuration utility
 * Ports Java config (Maven/Gradle + custom utils) to TypeScript.
 *
 * Original Java source: TODO link exact config class path in https://github.com/PilotFlyingJ/DAX-IM-QA/tree/DAX-IM-JL
 */
import dotenv from 'dotenv';

dotenv.config();

export interface FrameworkConfig {
  baseURL: string;
  apiToken?: string;
  defaultHeaders: Record<string, string>;
  testUser?: string;
  testPassword?: string;
}

function parseDefaultHeaders(input?: string): Record<string, string> {
  if (!input) return {};
  const out: Record<string, string> = {};
  input.split(',').forEach(pair => {
    const [k, v] = pair.split('=');
    if (k && v) out[k.trim()] = v.trim();
  });
  return out;
}

export function getConfig(): FrameworkConfig {
  const baseURL = process.env.BASE_URL ?? 'http://localhost:3000';
  const apiToken = process.env.API_TOKEN || undefined;
  const defaultHeaders = parseDefaultHeaders(process.env.DEFAULT_HEADERS);
  const testUser = process.env.TEST_USER || undefined;
  const testPassword = process.env.TEST_PASSWORD || undefined;

  return {
    baseURL,
    apiToken,
    defaultHeaders,
    testUser,
    testPassword
  };
}