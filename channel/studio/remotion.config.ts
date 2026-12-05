import {Config} from '@remotion/cli/config';

Config.setEntryPoint('./src/index.ts');
Config.setVideoImageFormat('jpeg');
// 16 GB Mac: keep rendering light (see ~/.claude/CLAUDE.md machine limits).
Config.setConcurrency(2);
// Owner, 2026-11-19, updated 2026-11-21: 100% GPU Hardware Acceleration (Metal/ANGLE + VideoToolbox).
Config.setChromiumOpenGlRenderer('angle');
Config.setHardwareAcceleration('required');
