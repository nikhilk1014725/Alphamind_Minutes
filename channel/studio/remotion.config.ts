import {Config} from '@remotion/cli/config';

Config.setEntryPoint('./src/index.ts');
Config.setVideoImageFormat('jpeg');
// 16 GB Mac: keep rendering light (see ~/.claude/CLAUDE.md machine limits).
Config.setConcurrency(2);
// Owner, 2026-11-19: use the Mac GPU. Benchmark (900 frames, concurrency 4): 57 s with
// ANGLE + VideoToolbox hardware encoder vs ~4-6 fps on our old default; SSIM 0.985, same look.
Config.setChromiumOpenGlRenderer('angle');
Config.setHardwareAcceleration('if-possible');
