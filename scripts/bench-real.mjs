import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { performance } from 'node:perf_hooks';

const root = path.resolve(import.meta.dirname, '..');

function parseArgs(argv) {
  let dir = path.join(root, 'fixtures', 'real-solves');
  let verbose = false;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--dir' && argv[i + 1]) dir = path.resolve(argv[++i]);
    else if (argv[i] === '--verbose' || argv[i] === '-v') verbose = true;
  }
  return { dir, verbose };
}

function loadEngine() {
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const match = html.match(/<script id="engineSrc">([\s\S]*?)<\/script>/);
  if (!match) throw new Error('Could not find <script id="engineSrc"> in index.html');
  const ctx = vm.createContext({
    console, Math, Date, Map, Set, WeakMap, Float64Array,
    Array, Object, String, Number, RegExp, JSON, self: {}
  });
  vm.runInContext(match[1] + '\n;globalThis.__Engine = Engine;', ctx);
  return ctx.__Engine;
}

function parseVerifiedRecon(raw, Engine) {
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return { tokens: null, reason: 'empty verifiedRecon' };
    const parsed = Engine.parseAlg(trimmed);
    if (parsed.bad.length) return { tokens: null, reason: `invalid tokens: ${parsed.bad.join(' ')}` };
    return parsed.tokens.length ? { tokens: parsed.tokens } : { tokens: null, reason: 'empty verifiedRecon' };
  }
  if (Array.isArray(raw)) {
    const tokens = raw.map(x => typeof x === 'string' ? x.trim() : x && typeof x.tok === 'string' ? x.tok.trim() : '').filter(Boolean);
    if (!tokens.length) return { tokens: null, reason: 'empty verifiedRecon' };
    const bad = tokens.filter(t => !Engine.parseTok(t));
    if (bad.length) return { tokens: null, reason: `invalid tokens: ${bad.join(' ')}` };
    return { tokens };
  }
  return { tokens: null, reason: 'missing verifiedRecon' };
}

function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1));
  return sorted[idx];
}

function main() {
  const { dir, verbose } = parseArgs(process.argv.slice(2));
  if (!fs.existsSync(dir)) {
    console.log(`No fixtures directory found at ${path.relative(root, dir) || dir}.`);
    console.log('Export verified solves from the Solve Replay UI ("Export Benchmark Fixtures") to populate it.');
    return;
  }

  const files = fs.readdirSync(dir).filter(f => f.toLowerCase().endsWith('.json')).sort();
  if (!files.length) {
    console.log(`No .json fixtures found in ${path.relative(root, dir) || dir}.`);
    console.log('Export solves from the Solve Replay UI ("Export Benchmark Fixtures") and fill in verifiedRecon.');
    return;
  }

  const Engine = loadEngine();
  const results = [];
  const skipped = [];

  for (const file of files) {
    const fullPath = path.join(dir, file);
    let data;
    try {
      data = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
    } catch (err) {
      skipped.push({ file, reason: `JSON parse error: ${err.message}` });
      continue;
    }

    const { tokens: verified, reason } = parseVerifiedRecon(data.verifiedRecon, Engine);
    if (!verified) {
      skipped.push({ file, reason });
      continue;
    }

    const moves = data.rawMoves || data.moves;
    const gyro = data.rawGyro || data.gyro || [];
    const start = typeof data.start === 'string' ? data.start.split('') : Array.isArray(data.start) ? data.start : null;
    if (!Array.isArray(moves) || !moves.length || !start || start.length !== 54) {
      skipped.push({ file, reason: 'missing rawMoves or valid 54-char start state' });
      continue;
    }

    const t0 = performance.now();
    const track = Engine.gyroTrack(gyro, data.home || null, data.axes || Engine.DEFAULT_AXES);
    const res = Engine.solveGrip(moves, track, {}, { start, cam: data.cam || null });
    const latencyMs = performance.now() - t0;

    const pred = (res?.list || []).map(x => x.tok);
    const dist = Engine.distance(pred, verified);
    const lcsLen = (pred.length + verified.length - dist) / 2;
    const denom = Math.max(pred.length, verified.length, 1);
    const matchRate = lcsLen / denom;
    const exact = pred.join(' ') === verified.join(' ');

    results.push({ file, timeMs: data.timeMs ?? null, pred, verified, lcsLen, denom, matchRate, exact, latencyMs });
  }

  console.log(`Benchmark directory: ${path.relative(root, dir) || dir}`);
  console.log(`Files found: ${files.length} | Verified: ${results.length} | Skipped: ${skipped.length}`);

  if (skipped.length) {
    console.log('\nSkipped fixtures:');
    for (const s of skipped) console.log(`  - ${s.file}: ${s.reason}`);
  }

  if (!results.length) {
    console.log('\nNo verified fixtures to benchmark. Fill in "verifiedRecon" in your fixture JSON files and re-run.');
    return;
  }

  console.log('\nPer-solve results:');
  for (const r of results) {
    const solveSec = r.timeMs != null ? `${(r.timeMs / 1000).toFixed(2)}s` : 'n/a';
    const pct = `${(r.matchRate * 100).toFixed(1)}%`;
    const tag = r.exact ? 'EXACT' : 'DIFF ';
    console.log(`  ${tag}  ${r.file.padEnd(18)}  solve ${solveSec.padStart(7)}  moves ${String(r.pred.length).padStart(2)}/${String(r.verified.length).padEnd(2)}  match ${pct.padStart(6)}  decode ${r.latencyMs.toFixed(1).padStart(6)} ms`);
    if (verbose && !r.exact) {
      const hunks = Engine.diff(r.pred, r.verified);
      for (const h of hunks) {
        console.log(`        @${h.at}: "${h.from.join(' ') || '—'}" -> "${h.to.join(' ') || '—'}"`);
      }
    }
  }

  const exactCount = results.filter(r => r.exact).length;
  const totalLcs = results.reduce((a, r) => a + r.lcsLen, 0);
  const totalDenom = results.reduce((a, r) => a + r.denom, 0);
  const meanRate = results.reduce((a, r) => a + r.matchRate, 0) / results.length;
  const latencies = results.map(r => r.latencyMs).sort((a, b) => a - b);
  const totalMs = latencies.reduce((a, x) => a + x, 0);

  console.log('\nSummary:');
  console.log(`  Exact solve match : ${exactCount}/${results.length} (${((100 * exactCount) / results.length).toFixed(1)}%)`);
  console.log(`  Move match rate   : ${((100 * totalLcs) / totalDenom).toFixed(1)}% weighted (${(100 * meanRate).toFixed(1)}% mean per solve)`);
  console.log(`  Decode latency    : mean ${(totalMs / latencies.length).toFixed(1)} ms | p50 ${percentile(latencies, 50).toFixed(1)} ms | p95 ${percentile(latencies, 95).toFixed(1)} ms | max ${latencies.at(-1).toFixed(1)} ms | total ${totalMs.toFixed(1)} ms`);
}

main();
