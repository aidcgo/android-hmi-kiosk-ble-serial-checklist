import {readFileSync} from 'node:fs';
import {readiness} from './readiness.mjs';
const c=JSON.parse(readFileSync(new URL('../config/hmi.example.json',import.meta.url),'utf8'));
console.log(readiness(c)); // Every subsystem remains false until verified.
