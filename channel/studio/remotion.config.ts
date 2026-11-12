import {Config} from '@remotion/cli/config';

Config.setEntryPoint('./src/index.ts');
Config.setVideoImageFormat('jpeg');
// 16 GB Mac: keep rendering light (see ~/.claude/CLAUDE.md machine limits).
Config.setConcurrency(2);
