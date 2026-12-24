import {
  BIRD,
  CLOUDS,
  FRONDS,
  GLINTS,
  GUSTS,
  RIDGES,
  RIPPLES,
  STARS,
  TREES,
} from './loadingScenePaths';
import styles from './LoadingScene.module.css';

/** The strip that holds clouds, mountains and trees: always 300px high, cut at the sides. */
const STRIP = {
  viewBox: '0 0 1600 300',
  preserveAspectRatio: 'xMidYMax slice',
  className: 'absolute bottom-0 left-0 h-[300px] w-full',
};
/** The same strip on the water, which starts at the waterline. */
const WATER_STRIP = {
  viewBox: '0 0 1600 300',
  preserveAspectRatio: 'xMidYMin slice',
  className: 'absolute top-0 left-0 h-[300px] w-full',
};

type Stop = [offset: number, color: string, opacity?: number];

/** Colours of the mountains: warm in the middle, below the sun. */
const RIDGE_COLORS: { id: string; r: number; stops: Stop[] }[] = [
  {
    id: 'far-day',
    r: 860,
    stops: [
      [0, '#ffe0a4'],
      [0.2, '#dcc48c'],
      [0.5, '#8fae88'],
      [1, '#5f9480'],
    ],
  },
  {
    id: 'middle-day',
    r: 860,
    stops: [
      [0, '#e0bd7c'],
      [0.24, '#a4a578'],
      [0.58, '#4f8370'],
      [1, '#37705f'],
    ],
  },
  {
    id: 'far',
    r: 820,
    stops: [
      [0, '#e2b87a'],
      [0.22, '#a99a69'],
      [0.55, '#4f7560'],
      [1, '#33604f'],
    ],
  },
  {
    id: 'middle',
    r: 820,
    stops: [
      [0, '#b39a64'],
      [0.24, '#6d7f5a'],
      [0.58, '#2d5d50'],
      [1, '#214f45'],
    ],
  },
  {
    id: 'near',
    r: 820,
    stops: [
      [0, '#6d7450'],
      [0.26, '#37594a'],
      [0.6, '#164239'],
      [1, '#113a33'],
    ],
  },
  {
    id: 'shore',
    r: 820,
    stops: [
      [0, '#2e4a3a'],
      [0.3, '#123931'],
      [0.65, '#082722'],
      [1, '#06211e'],
    ],
  },
];

const BIRDS = [
  { size: 44, left: 44, top: 0, duration: 4.3, delay: -0.4 },
  { size: 36, left: 0, top: 20, duration: 3.8, delay: -2.1 },
  { size: 31, left: 92, top: 28, duration: 4, delay: -1.2 },
];

/** The reflection is cut into strips that sway on their own, wider towards the viewer. */
const REFLECTION_STRIPS = Array.from({ length: 13 }, (_, i) => ({
  top: 4 * i + 0.75 * i * (i - 1),
  height: 4.6 + 1.5 * i,
  delay: -0.43 * i,
  sway: [styles.sway0, styles.sway1, styles.sway2][i % 3],
}));

/** Ids are shared by the whole page, so they get a prefix. */
const id = (name: string) => `loading-${name}`;
const url = (name: string) => `url(#${id(name)})`;
const seconds = (value: number) => `${value}s`;

const Stops = ({ stops }: { stops: Stop[] }) =>
  stops.map(([offset, color, opacity]) => (
    <stop
      key={offset}
      offset={offset}
      stopColor={color}
      stopOpacity={opacity}
    />
  ));

const Wing = ({ timing }: { timing: React.CSSProperties }) => (
  <g className={styles.wing} style={timing}>
    <path d={BIRD.wing} />
    <g className={styles.wingTip} style={timing}>
      <path d={BIRD.wingTip} />
    </g>
  </g>
);

const Flock = () => (
  <div className={`absolute bottom-[188px] left-0 h-0 w-full ${styles.flock}`}>
    <div className={styles.rise}>
      {BIRDS.map(({ size, left, top, duration, delay }) => {
        const timing = {
          animationDuration: seconds(duration),
          animationDelay: seconds(delay),
        };
        return (
          <svg
            key={size}
            width={size}
            height={size}
            viewBox="-24 -24 48 48"
            fill="#0c302b"
            style={{ left, top }}
            className="absolute overflow-visible"
          >
            <g className={styles.bird} style={timing}>
              <path d={BIRD.body} />
              <Wing timing={timing} />
              <g transform="scale(-1 1)">
                <Wing timing={timing} />
              </g>
            </g>
          </svg>
        );
      })}
    </div>
  </div>
);

const Sky = () => (
  <div
    className={`absolute inset-x-0 top-0 h-3/5 overflow-hidden ${styles.sky}`}
  >
    <div className={`absolute inset-0 ${styles.day} ${styles.skyByDay}`} />

    <svg
      {...WATER_STRIP}
      className={`${WATER_STRIP.className} ${styles.stars}`}
    >
      {STARS.map(({ x, y, r, opacity, delay }) => (
        <circle
          key={`${x} ${y}`}
          cx={x}
          cy={y}
          r={r}
          fill="#e6fff4"
          fillOpacity={opacity}
          className={delay === undefined ? undefined : styles.twinkle}
          style={
            delay === undefined ? undefined : { animationDelay: seconds(delay) }
          }
        />
      ))}
    </svg>

    <div
      className={`absolute bottom-[-460px] left-1/2 ml-[-1100px] h-[920px] w-[2200px] ${styles.warm} ${styles.skyGlow}`}
    />

    <svg
      {...STRIP}
      className={`${STRIP.className} overflow-visible ${styles.clouds}`}
    >
      <defs>
        <filter
          id={id('cloud-blur')}
          x="-5%"
          y="-40%"
          width="110%"
          height="180%"
        >
          <feGaussianBlur stdDeviation="1.4" />
        </filter>
        <radialGradient
          id={id('cloud')}
          cx="800"
          cy="300"
          r="760"
          gradientUnits="userSpaceOnUse"
        >
          <Stops
            stops={[
              [0, '#ffdca0'],
              [0.3, '#e0b074'],
              [0.7, '#5d8570'],
              [1, '#3a6a5b'],
            ]}
          />
        </radialGradient>
      </defs>
      <g filter={url('cloud-blur')}>
        {CLOUDS.map(({ opacity, d }) => (
          <path key={d} d={d} fill={url('cloud')} fillOpacity={opacity} />
        ))}
      </g>
    </svg>

    {/* Sun */}
    <svg
      width="640"
      height="400"
      viewBox="0 0 640 400"
      className="absolute bottom-0 left-1/2 ml-[-320px]"
    >
      <defs>
        <linearGradient id={id('sun')} x1="0" y1="0" x2="0" y2="1">
          <Stops
            stops={[
              [0, '#fff8e6'],
              [0.55, '#ffdfa6'],
              [1, '#f5ad55'],
            ]}
          />
        </linearGradient>
        <radialGradient id={id('sun-bloom')}>
          <Stops
            stops={[
              [0.3, '#fff0cc', 0.75],
              [0.48, '#ffd894', 0.34],
              [0.72, '#ffc878', 0.1],
              [1, '#ffc878', 0],
            ]}
          />
        </radialGradient>
      </defs>
      <g className={styles.sun}>
        <circle cx="320" cy="364" r="205" fill={url('sun-bloom')} />
        <circle cx="320" cy="364" r="72" fill={url('sun')} />
      </g>
    </svg>

    <Flock />

    {/* Mountains. The day version lies on top and fades in. */}
    <svg {...STRIP}>
      <defs>
        {RIDGE_COLORS.map(({ id: name, r, stops }) => (
          <radialGradient
            key={name}
            id={id(name)}
            cx="800"
            cy="300"
            r={r}
            gradientUnits="userSpaceOnUse"
          >
            <Stops stops={stops} />
          </radialGradient>
        ))}
      </defs>
      <path id={id('ridge-far')} d={RIDGES.far} fill={url('far')} />
      <path id={id('ridge-middle')} d={RIDGES.middle} fill={url('middle')} />
    </svg>
    <svg {...STRIP} className={`${STRIP.className} ${styles.day}`}>
      <path
        d={RIDGES.far}
        fill={url('far-day')}
        stroke={url('far-day')}
        strokeWidth="1.2"
      />
      <path
        d={RIDGES.middle}
        fill={url('middle-day')}
        stroke={url('middle-day')}
        strokeWidth="1.2"
      />
    </svg>

    <div
      className={`absolute bottom-1.5 left-[-10%] h-16 w-[120%] ${styles.mist}`}
    />

    <svg {...STRIP}>
      <path id={id('ridge-near')} d={RIDGES.near} fill={url('near')} />
      <path d={RIDGES.shore} fill={url('shore')} />
    </svg>
    {TREES.map(({ delay, d }) => (
      <svg
        key={delay}
        {...STRIP}
        className={`${STRIP.className} ${styles.tree}`}
        style={{ animationDelay: seconds(delay) }}
      >
        <path d={d} fill={url('shore')} />
      </svg>
    ))}
  </div>
);

const Lake = () => (
  <div
    className={`absolute inset-x-0 top-3/5 bottom-0 overflow-hidden ${styles.lake}`}
  >
    <div className={`absolute inset-0 ${styles.day} ${styles.lakeByDay}`} />
    <div
      className={`absolute top-[-260px] left-1/2 ml-[-750px] h-[520px] w-[1500px] ${styles.warm} ${styles.lakeGlow}`}
    />

    {/* Reflection: the mountains and trees upside down, a little flatter and blurred */}
    <svg width="0" height="0" className="absolute">
      <defs>
        <filter id={id('soft')} x="-2%" y="-5%" width="104%" height="110%">
          <feGaussianBlur stdDeviation="1.6 1" />
        </filter>
        <g id={id('mirror')} filter={url('soft')}>
          <g transform="translate(0 270) scale(1 -0.9)">
            <use href={`#${id('ridge-far')}`} />
            <use href={`#${id('ridge-middle')}`} />
            <use href={`#${id('ridge-near')}`} />
            <path
              d={RIDGES.shore + TREES.map(({ d }) => d).join('')}
              fill={url('shore')}
            />
          </g>
        </g>
      </defs>
    </svg>
    <div
      className={`absolute inset-x-[-24px] top-0 h-[170px] opacity-62 ${styles.reflection}`}
    >
      {REFLECTION_STRIPS.map(({ top, height, delay, sway }) => (
        <div
          key={top}
          style={{ top, height }}
          className="absolute inset-x-0 overflow-hidden"
        >
          <svg
            {...WATER_STRIP}
            className={`${WATER_STRIP.className} ${styles.strip} ${sway}`}
            style={{ top: -top, animationDelay: seconds(delay) }}
          >
            <use href={`#${id('mirror')}`} />
          </svg>
        </div>
      ))}
    </div>

    <svg {...WATER_STRIP}>
      {RIPPLES.map(({ color, opacity, delay, d }) => (
        <path
          key={color}
          d={d}
          fill={color}
          fillOpacity={opacity}
          className={styles.ripple}
          style={{ animationDelay: seconds(delay) }}
        />
      ))}
    </svg>

    <div className="absolute inset-0 overflow-hidden">
      {GUSTS.map(({ top, width, height, duration, delay, lines }) => (
        <div
          key={top}
          className={`absolute left-0 w-full ${styles.gust}`}
          style={{
            top,
            animationDuration: seconds(duration),
            animationDelay: seconds(delay),
          }}
        >
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            fill="#dcf7e6"
          >
            {lines.map(({ opacity, d }) => (
              <path key={opacity} d={d} fillOpacity={opacity} />
            ))}
          </svg>
        </div>
      ))}
    </div>

    {/* Sunlight on the water */}
    <svg
      width="460"
      height="216"
      viewBox="0 0 460 216"
      className="absolute top-0 left-1/2 ml-[-230px]"
    >
      <defs>
        <linearGradient
          id={id('glint')}
          x1="0"
          y1="0"
          x2="0"
          y2="206"
          gradientUnits="userSpaceOnUse"
        >
          <Stops
            stops={[
              [0, '#fff2d2', 0.95],
              [0.4, '#ffd593', 0.7],
              [1, '#f7b566', 0.08],
            ]}
          />
        </linearGradient>
      </defs>
      <g className={styles.glintColumn}>
        {GLINTS.map((d, i) => (
          <path
            key={d}
            d={d}
            fill={url('glint')}
            className={styles.glint}
            style={{ animationDelay: seconds(-0.55 * i) }}
          />
        ))}
      </g>
    </svg>
  </div>
);

const Ferns = () => (
  <>
    <svg
      viewBox="0 0 340 320"
      className={`absolute bottom-0 left-0 h-auto w-[clamp(130px,19vw,350px)] ${styles.fern}`}
    >
      <g id={id('fern')}>
        {FRONDS.map(({ color, origin, delay, leaf, stem }) => (
          <g
            key={color}
            className={styles.frond}
            style={{ transformOrigin: origin, animationDelay: seconds(delay) }}
          >
            <path d={leaf} fill={color} />
            <path
              d={stem}
              fill="none"
              stroke={color}
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </g>
        ))}
      </g>
    </svg>
    <svg
      viewBox="0 0 340 320"
      className={`absolute right-0 bottom-0 h-auto w-[clamp(120px,17vw,310px)] -scale-x-100 ${styles.fern}`}
    >
      <use href={`#${id('fern')}`} />
    </svg>
  </>
);

/** Sunrise over a lake: a day in 11 seconds. Only a picture, without text. */
const LoadingScene = () => (
  <div aria-hidden="true" className="absolute inset-0">
    <Sky />
    <Lake />
    <div
      className={`absolute inset-x-0 top-3/5 -mt-px h-0.5 ${styles.waterline}`}
    />
    <Ferns />
    <div className={`absolute inset-0 ${styles.shadeNear}`} />
    <div className={`absolute inset-0 ${styles.shadeFar}`} />
  </div>
);

export default LoadingScene;
