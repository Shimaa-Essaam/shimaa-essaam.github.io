import type { Script, ScriptLine } from './agencies';

/** A line of a script and the second it begins. */
export type Cue = { at: number; scene: number; line: number };

/** What plays a script: its film, or a reading at an even pace. */
export type Clock = {
  time: number;
  length: number;
  running: boolean;
  /** False until the visitor presses play for the first time. */
  started: boolean;
  play: () => void;
  toggle: () => void;
  seek: (at: number) => void;
};

/** About how many seconds a line takes to say. */
export const pace = (line: ScriptLine) => 0.9 + line.text.length * 0.06;

/** Every line in the order it is heard. A film's lines carry checked times. Without a film, one line follows another. */
export function cuesOf({ scenes }: Script, filmed: boolean): Cue[] {
  let clock = 0;
  return scenes
    .flatMap(({ lines }, scene) => lines.flatMap((line, n) => {
      const times = filmed ? (line.at ?? []) : [clock];
      clock += pace(line);
      return times.map((at) => ({ at, scene, line: n }));
    }))
    .sort((a, b) => a.at - b.at);
}

export const readingLength = ({ scenes }: Script) => scenes.flatMap((scene) => scene.lines).reduce((sum, line) => sum + pace(line), 0);

/** 0:07. The start of a scene is rounded first, so one that begins at 0.7 s reads 0:01. */
export const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
