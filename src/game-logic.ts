export interface CarDef {
  id: string;
  maker: 'veloce' | 'kestrel' | 'orion';
  name: string;
  color: string;
  price: number;
  power: number;
  weight: number;
  handling: number;
  grip: number;
}

export interface TuningLevels {
  engine: number;
  tyres: number;
  brakes: number;
  suspension: number;
  weight: number;
  turbo: number;
}

export interface EffectiveSpec {
  power: number;
  weight: number;
  handling: number;
  grip: number;
  braking: number;
}

export interface CarPhysicsMultipliers {
  accel: number;
  top: number;
  steer: number;
  corner: number;
  brake: number;
}

export interface LicenseTargets {
  gold: number;
  silver: number;
  bronze: number;
}

export type LicenseMedal = 'gold' | 'silver' | 'bronze' | null;

export interface ZoneCatalog {
  id: number;
  name: string;
  weather: string;
  tagline: string;
  circuits: { trackIndex: number; name: string; difficulty: string }[];
}

export const TUNE_GAIN: Record<keyof TuningLevels, number> = {
  engine: 4,
  tyres: 4,
  brakes: 4,
  suspension: 4,
  weight: 3,
  turbo: 5,
};

export const TUNE_MAX = 3;

export const RACE_PRIZES = [5000, 3500, 2500, 1800, 1200, 800, 500] as const;

export const DIFFICULTY_SPEED_MULT = [0.86, 1.0, 1.12] as const;

export const CARS_CATALOG: readonly CarDef[] = [
  { id: 'v-piccio', maker: 'veloce', name: 'PICCIO', color: '#d62828', price: 6800, power: 40, weight: 42, handling: 46, grip: 44 },
  { id: 'v-rondine', maker: 'veloce', name: 'RONDINE', color: '#f4a259', price: 9500, power: 48, weight: 50, handling: 52, grip: 50 },
  { id: 'v-falco', maker: 'veloce', name: 'FALCO GT', color: '#06d6a0', price: 16500, power: 62, weight: 58, handling: 60, grip: 58 },
  { id: 'k-merlo', maker: 'kestrel', name: 'MERLO S', color: '#3a86ff', price: 11800, power: 54, weight: 52, handling: 58, grip: 56 },
  { id: 'k-sparviero', maker: 'kestrel', name: 'SPARVIERO', color: '#ffd166', price: 21000, power: 70, weight: 62, handling: 66, grip: 62 },
  { id: 'k-alba', maker: 'kestrel', name: 'ALBA RS', color: '#ef476f', price: 38000, power: 82, weight: 68, handling: 74, grip: 70 },
  { id: 'o-quasar', maker: 'orion', name: 'QUASAR', color: '#8338ec', price: 13500, power: 60, weight: 66, handling: 54, grip: 52 },
  { id: 'o-eclisse', maker: 'orion', name: 'ECLISSE GT-R', color: '#212529', price: 45000, power: 88, weight: 72, handling: 72, grip: 74 },
  { id: 'o-nova', maker: 'orion', name: 'NOVA LM', color: '#e5e5e5', price: 62000, power: 100, weight: 78, handling: 82, grip: 84 },
];

export const ZONES_CATALOG: readonly ZoneCatalog[] = [
  {
    id: 0,
    name: 'Coastal',
    weather: 'Clear',
    tagline: 'Sun-drenched cliffside sweepers, ocean straights, and fast chicanes.',
    circuits: [
      { trackIndex: 0, name: 'Coast Loop', difficulty: 'Clubman' },
      { trackIndex: 1, name: 'Harbor Sprint', difficulty: 'Clubman' },
      { trackIndex: 2, name: 'Cape Dash', difficulty: 'Sport' },
    ],
  },
  {
    id: 1,
    name: 'Forest',
    weather: 'Clear',
    tagline: 'Technical pine-lined hairpins with rolling elevation changes.',
    circuits: [
      { trackIndex: 3, name: 'Pine Valley', difficulty: 'Sport' },
      { trackIndex: 4, name: 'Moss Circuit', difficulty: 'Pro' },
      { trackIndex: 5, name: 'Timber Loop', difficulty: 'Sport' },
    ],
  },
  {
    id: 2,
    name: 'Desert',
    weather: 'Sunset',
    tagline: 'High-speed red-rock canyons, flat-out salt straights, and dunes.',
    circuits: [
      { trackIndex: 6, name: 'Canyon Run', difficulty: 'Pro' },
      { trackIndex: 7, name: 'Dune Rally', difficulty: 'Pro' },
      { trackIndex: 8, name: 'Salt Flats', difficulty: 'Clubman' },
    ],
  },
  {
    id: 3,
    name: 'Snow',
    weather: 'Snowfall',
    tagline: 'Icy alpine switchbacks with steep climbs and snowstorm visibility.',
    circuits: [
      { trackIndex: 9, name: 'Alpine Pass', difficulty: 'Pro' },
      { trackIndex: 10, name: 'Frozen Lake', difficulty: 'Sport' },
      { trackIndex: 11, name: 'Ice Ridge', difficulty: 'Master' },
    ],
  },
  {
    id: 4,
    name: 'Night City',
    weather: 'Midnight',
    tagline: 'Tight metropolitan corners under glowing sodium lamps and skyline towers.',
    circuits: [
      { trackIndex: 12, name: 'Neon Loop', difficulty: 'Master' },
      { trackIndex: 13, name: 'Downtown GP', difficulty: 'Master' },
      { trackIndex: 14, name: 'Skyline Run', difficulty: 'Master' },
    ],
  },
];

export function computeEffectiveSpec(
  car: Pick<CarDef, 'power' | 'weight' | 'handling' | 'grip'>,
  tuning?: Partial<TuningLevels>
): EffectiveSpec {
  const clampLevel = (v: number | undefined) =>
    Math.max(0, Math.min(TUNE_MAX, Math.floor(v ?? 0)));

  const engine = clampLevel(tuning?.engine);
  const tyres = clampLevel(tuning?.tyres);
  const brakes = clampLevel(tuning?.brakes);
  const suspension = clampLevel(tuning?.suspension);
  const weightLv = clampLevel(tuning?.weight);
  const turbo = clampLevel(tuning?.turbo);

  return {
    power: car.power + engine * TUNE_GAIN.engine + turbo * TUNE_GAIN.turbo,
    weight: Math.max(5, car.weight - weightLv * TUNE_GAIN.weight),
    handling: car.handling + suspension * TUNE_GAIN.suspension,
    grip: car.grip + tyres * TUNE_GAIN.tyres,
    braking: 55 + brakes * TUNE_GAIN.brakes,
  };
}

export function computeCarPhysics(
  car: Pick<CarDef, 'power' | 'weight' | 'handling' | 'grip'>,
  tuning?: Partial<TuningLevels>
): CarPhysicsMultipliers {
  const s = computeEffectiveSpec(car, tuning);
  const m = (val: number, per: number) => (val - 55) * per;

  return {
    accel: 1 + m(s.power, 0.004) + m(s.weight, -0.0022),
    top: 1 + m(s.power, 0.0022),
    steer: 1 + m(s.handling, 0.003) - (s.weight - 55) * 0.0012,
    corner: 1 + m(s.grip, 0.0026) + m(s.handling, 0.0014),
    brake: 1 + m(s.braking, 0.005) + m(s.grip, 0.002) + m(s.weight, -0.0012),
  };
}

export function evaluateLicenseMedal(
  elapsedSeconds: number,
  targets: LicenseTargets
): LicenseMedal {
  if (!Number.isFinite(elapsedSeconds) || elapsedSeconds < 0) return null;
  if (elapsedSeconds <= targets.gold) return 'gold';
  if (elapsedSeconds <= targets.silver) return 'silver';
  if (elapsedSeconds <= targets.bronze) return 'bronze';
  return null;
}

export function computeRacePrize(position: number, difficultyIndex: number): number {
  const posIdx = Math.max(0, Math.min(RACE_PRIZES.length - 1, Math.floor(position) - 1));
  const diffIdx = Math.max(0, Math.min(DIFFICULTY_SPEED_MULT.length - 1, Math.floor(difficultyIndex)));
  return Math.round(RACE_PRIZES[posIdx] * DIFFICULTY_SPEED_MULT[diffIdx]);
}

export function formatLapTime(seconds: number | null | undefined): string {
  if (seconds === null || seconds === undefined || !Number.isFinite(seconds) || seconds < 0) {
    return '--:--.--';
  }
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  const cs = Math.floor((seconds * 100) % 100);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${String(cs).padStart(2, '0')}`;
}
