import fs from 'fs';
import path from 'path';

export function loadEnv(): void {
  try {
    const envPath = path.join(process.cwd(), '.env');
    if (fs.existsSync(envPath)) {
      const env = fs.readFileSync(envPath, 'utf8');
      env.split(/\r?\n/).forEach((line) => {
        const m = line.match(/^\s*([^#=]+?)\s*=\s*(.*)\s*$/);
        if (m) {
          const key = m[1].trim();
          let val = m[2].trim();
          if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.substring(1, val.length - 1);
          }
          if (!(key in process.env)) process.env[key] = val;
        }
      });
    }
  } catch (e) {
    // ignore .env loading errors
  }
}

export function uniqueSuffix(): string {
  return `${Date.now()}`;
}
