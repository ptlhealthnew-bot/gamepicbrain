import React from 'react';
import { ArtworkId, ArtworkVariant } from '../data/questions';

interface PuzzleArtworkProps {
  artworkId: ArtworkId;
  variant: ArtworkVariant;
  className?: string;
}

export const PuzzleArtwork: React.FC<PuzzleArtworkProps> = ({
  artworkId,
  variant,
  className = 'w-full h-full',
}) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      aria-hidden="true"
      shapeRendering="geometricPrecision"
    >
      {renderArtwork(artworkId, variant)}
    </svg>
  );
};

function renderArtwork(id: ArtworkId, variant: ArtworkVariant): React.ReactNode {
  switch (id) {
    case 'apple': {
      // exact: 1 green leaf on right, stem leaning right, red body
      // decoyA: 2 green leaves (left & right), red body
      // decoyB: no leaf, stem leaning left, red body with yellow stripe highlight
      return (
        <g>
          {/* Stem */}
          {variant === 'decoyB' ? (
            <path
              d="M100 58 Q92 36 80 30"
              fill="none"
              stroke="#6B4423"
              strokeWidth="8"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M100 58 Q106 36 118 28"
              fill="none"
              stroke="#6B4423"
              strokeWidth="8"
              strokeLinecap="round"
            />
          )}

          {/* Leaves */}
          {variant !== 'decoyB' && (
            <path
              d="M103 48 C116 26, 146 28, 150 48 C134 58, 114 56, 103 48 Z"
              fill="#2E9E4B"
              stroke="#1E6B31"
              strokeWidth="3.5"
            />
          )}
          {variant === 'decoyA' && (
            <path
              d="M97 48 C84 26, 54 28, 50 48 C66 58, 86 56, 97 48 Z"
              fill="#2E9E4B"
              stroke="#1E6B31"
              strokeWidth="3.5"
            />
          )}

          {/* Apple Body */}
          <path
            d="M100 62 C72 48, 36 66, 38 112 C40 152, 68 176, 92 172 C97 171, 103 171, 108 172 C132 176, 160 152, 162 112 C164 66, 128 48, 100 62 Z"
            fill={variant === 'decoyB' ? '#E65100' : '#DC2626'}
            stroke="#7F1D1D"
            strokeWidth="4"
          />

          {/* Highlight */}
          <path
            d="M58 90 C54 106, 56 124, 66 138"
            fill="none"
            stroke="#FCA5A5"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.85"
          />
          {variant === 'decoyB' && (
            <circle cx="132" cy="116" r="11" fill="#FDE047" opacity="0.9" />
          )}
        </g>
      );
    }

    case 'sunflower': {
      // exact: 12 bright yellow petals, dark brown center, 2 green leaves
      // decoyA: only 1 leaf (right)
      // decoyB: light amber center with white dots & orange inner ring, 2 leaves
      const petals = Array.from({ length: 12 }, (_, i) => i * 30);
      return (
        <g>
          {/* Stem */}
          <rect x="94" y="112" width="12" height="72" rx="6" fill="#2E9E4B" stroke="#1E6B31" strokeWidth="3" />
          {/* Leaves */}
          {variant !== 'decoyA' && (
            <path
              d="M94 148 C70 132, 46 138, 44 156 C62 168, 82 164, 94 156 Z"
              fill="#2E9E4B"
              stroke="#1E6B31"
              strokeWidth="3"
            />
          )}
          <path
            d="M106 140 C130 124, 154 130, 156 148 C138 160, 118 156, 106 148 Z"
            fill="#2E9E4B"
            stroke="#1E6B31"
            strokeWidth="3"
          />
          {/* Petals */}
          {petals.map((deg) => (
            <ellipse
              key={deg}
              cx="100"
              cy="42"
              rx="12"
              ry="24"
              fill={variant === 'decoyB' ? '#FB923C' : '#FACC15'}
              stroke="#B45309"
              strokeWidth="2.5"
              transform={`rotate(${deg} 100 82)`}
            />
          ))}
          {/* Center */}
          <circle
            cx="100"
            cy="82"
            r="30"
            fill={variant === 'decoyB' ? '#FDE047' : '#5C3A21'}
            stroke="#3B2314"
            strokeWidth="4"
          />
          <circle
            cx="100"
            cy="82"
            r="16"
            fill="none"
            stroke={variant === 'decoyB' ? '#D97706' : '#855836'}
            strokeWidth="3"
            strokeDasharray={variant === 'decoyB' ? '4 4' : undefined}
          />
        </g>
      );
    }

    case 'teapot': {
      // exact: spout RIGHT, handle LEFT, 3 white polka dots, red knob
      // decoyA: spout LEFT, handle RIGHT (mirrored)
      // decoyB: spout RIGHT, handle LEFT, horizontal cream band (no polka dots) & yellow knob
      const mirrored = variant === 'decoyA';
      return (
        <g transform={mirrored ? 'translate(200,0) scale(-1,1)' : undefined}>
          {/* Handle (left) */}
          <path
            d="M62 84 C30 82, 28 134, 62 134"
            fill="none"
            stroke="#0284C7"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M62 84 C30 82, 28 134, 62 134"
            fill="none"
            stroke="#075985"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Spout (right) */}
          <path
            d="M138 118 C162 114, 166 88, 174 76 L158 72 C152 84, 146 94, 134 96 Z"
            fill="#0EA5E9"
            stroke="#075985"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Body */}
          <ellipse cx="100" cy="116" rx="46" ry="40" fill="#0EA5E9" stroke="#075985" strokeWidth="4" />
          {/* Base */}
          <rect x="68" y="150" width="64" height="12" rx="6" fill="#0369A1" stroke="#075985" strokeWidth="3" />
          {/* Lid */}
          <path d="M68 80 C76 62, 124 62, 132 80 Z" fill="#38BDF8" stroke="#075985" strokeWidth="3.5" />
          <circle
            cx="100"
            cy="56"
            r="10"
            fill={variant === 'decoyB' ? '#FACC15' : '#EF4444'}
            stroke="#7F1D1D"
            strokeWidth="3"
          />
          {/* Pattern */}
          {variant === 'decoyB' ? (
            <rect x="55" y="110" width="90" height="14" rx="4" fill="#FEF3C7" />
          ) : (
            <g fill="#FFFFFF">
              <circle cx="76" cy="116" r="8" />
              <circle cx="100" cy="116" r="8" />
              <circle cx="124" cy="116" r="8" />
            </g>
          )}
        </g>
      );
    }

    case 'star_circle': {
      // exact: deep blue circle + 5-point yellow star
      // decoyA: deep blue circle + 6-point yellow star
      // decoyB: yellow circle + 5-point deep blue star
      const outerFill = variant === 'decoyB' ? '#FACC15' : '#1D4ED8';
      const starFill = variant === 'decoyB' ? '#1D4ED8' : '#FACC15';
      const starStroke = variant === 'decoyB' ? '#1E3A8A' : '#B45309';

      return (
        <g>
          <circle cx="100" cy="100" r="76" fill={outerFill} stroke="#1E293B" strokeWidth="4" />
          {variant === 'decoyA' ? (
            // 6-pointed star
            <g fill={starFill} stroke={starStroke} strokeWidth="3" strokeLinejoin="round">
              <polygon points="100,40 152,130 48,130" />
              <polygon points="100,160 152,70 48,70" />
              <polygon points="100,44 148,128 52,128" stroke="none" />
              <polygon points="100,156 148,72 52,72" stroke="none" />
            </g>
          ) : (
            // 5-pointed star
            <polygon
              points="100,38 117,76 159,81 128,109 136,151 100,130 64,151 72,109 41,81 83,76"
              fill={starFill}
              stroke={starStroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
          )}
        </g>
      );
    }

    case 'orange': {
      // exact: bright orange circle, 2 green leaves on top, dimple dots right
      // decoyA: only 1 green leaf leaning right
      // decoyB: deep reddish-coral fruit with 3 green leaves
      return (
        <g>
          <rect x="96" y="34" width="8" height="22" rx="4" fill="#6B4423" />
          {/* Leaves */}
          <path
            d="M104 44 C122 22, 152 24, 156 46 C138 56, 118 54, 104 44 Z"
            fill="#2E9E4B"
            stroke="#1E6B31"
            strokeWidth="3.5"
          />
          {variant !== 'decoyA' && (
            <path
              d="M96 44 C78 22, 48 24, 44 46 C62 56, 82 54, 96 44 Z"
              fill="#2E9E4B"
              stroke="#1E6B31"
              strokeWidth="3.5"
            />
          )}
          {variant === 'decoyB' && (
            <path
              d="M100 42 C88 18, 112 14, 110 38 Z"
              fill="#4ADE80"
              stroke="#1E6B31"
              strokeWidth="3"
            />
          )}

          {/* Fruit body */}
          <circle
            cx="100"
            cy="112"
            r="60"
            fill={variant === 'decoyB' ? '#E11D48' : '#F97316'}
            stroke={variant === 'decoyB' ? '#881337' : '#9A3412'}
            strokeWidth="4"
          />
          {/* Highlight */}
          <path
            d="M62 84 C54 98, 54 114, 60 128"
            fill="none"
            stroke="#FED7AA"
            strokeWidth="8"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Dimples */}
          <g fill={variant === 'decoyB' ? '#9F1239' : '#C2410C'}>
            <circle cx="122" cy="128" r="3.5" />
            <circle cx="134" cy="114" r="3.5" />
            <circle cx="114" cy="142" r="3.5" />
          </g>
        </g>
      );
    }

    case 'clock': {
      // exact: red body, 2 red bells, hands at 3:00 (up + right)
      // decoyA: hands at 9:00 (up + left)
      // decoyB: blue bells, hands at 6:00 (up + down)
      const bellColor = variant === 'decoyB' ? '#0284C7' : '#DC2626';
      return (
        <g>
          {/* Legs */}
          <line x1="64" y1="154" x2="50" y2="174" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
          <line x1="136" y1="154" x2="150" y2="174" stroke="#334155" strokeWidth="10" strokeLinecap="round" />
          {/* Bells */}
          <circle cx="56" cy="50" r="20" fill={bellColor} stroke="#1E293B" strokeWidth="4" />
          <circle cx="144" cy="50" r="20" fill={bellColor} stroke="#1E293B" strokeWidth="4" />
          <line x1="100" y1="30" x2="100" y2="48" stroke="#334155" strokeWidth="7" strokeLinecap="round" />
          <circle cx="100" cy="28" r="6" fill="#FACC15" stroke="#1E293B" strokeWidth="3" />
          {/* Body */}
          <circle cx="100" cy="106" r="58" fill="#DC2626" stroke="#7F1D1D" strokeWidth="4" />
          <circle cx="100" cy="106" r="45" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
          {/* Dial ticks */}
          <circle cx="100" cy="68" r="3.5" fill="#1E293B" />
          <circle cx="138" cy="106" r="3.5" fill="#1E293B" />
          <circle cx="100" cy="144" r="3.5" fill="#1E293B" />
          <circle cx="62" cy="106" r="3.5" fill="#1E293B" />
          {/* Minute hand (always up to 12) */}
          <line x1="100" y1="106" x2="100" y2="74" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          {/* Hour hand */}
          {variant === 'decoyA' && (
            <line x1="100" y1="106" x2="72" y2="106" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
          )}
          {variant === 'decoyB' && (
            <line x1="100" y1="106" x2="100" y2="134" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
          )}
          {variant === 'exact' && (
            <line x1="100" y1="106" x2="128" y2="106" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
          )}
          <circle cx="100" cy="106" r="6" fill="#1E293B" />
        </g>
      );
    }

    case 'lotus': {
      // exact: pink petals, lily pad notch on RIGHT
      // decoyA: purple petals, lily pad notch on RIGHT
      // decoyB: pink petals, lily pad notch on LEFT + golden crown center
      const petalMain = variant === 'decoyA' ? '#9333EA' : '#EC4899';
      const petalLight = variant === 'decoyA' ? '#D8B4FE' : '#FBCFE8';
      const petalStroke = variant === 'decoyA' ? '#581C87' : '#9D174D';
      return (
        <g>
          {/* Lily pad */}
          <path
            d={
              variant === 'decoyB'
                ? 'M100 144 L28 134 A72 26 0 1 0 36 154 Z'
                : 'M100 144 L172 134 A72 26 0 1 1 164 154 Z'
            }
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Outer back petals */}
          <path
            d="M100 132 C62 130, 32 106, 34 78 C58 76, 82 96, 100 132 Z"
            fill={petalMain}
            stroke={petalStroke}
            strokeWidth="3"
          />
          <path
            d="M100 132 C138 130, 168 106, 166 78 C142 76, 118 96, 100 132 Z"
            fill={petalMain}
            stroke={petalStroke}
            strokeWidth="3"
          />
          {/* Middle petals */}
          <path
            d="M100 136 C68 124, 52 88, 62 56 C84 68, 96 94, 100 136 Z"
            fill={petalLight}
            stroke={petalStroke}
            strokeWidth="3"
          />
          <path
            d="M100 136 C132 124, 148 88, 138 56 C116 68, 104 94, 100 136 Z"
            fill={petalLight}
            stroke={petalStroke}
            strokeWidth="3"
          />
          {/* Center petal */}
          <path
            d="M100 136 C78 112, 78 68, 100 38 C122 68, 122 112, 100 136 Z"
            fill={petalMain}
            stroke={petalStroke}
            strokeWidth="3.5"
          />
          {variant === 'decoyB' && (
            <circle cx="100" cy="84" r="12" fill="#FACC15" stroke="#B45309" strokeWidth="3" />
          )}
        </g>
      );
    }

    case 'watermelon': {
      // exact: red flesh, 5 black seeds
      // decoyA: red flesh, 2 black seeds
      // decoyB: golden yellow flesh, 5 black seeds
      return (
        <g>
          {/* Green rind */}
          <path
            d="M24 78 A76 76 0 0 0 176 78 Z"
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* White pith */}
          <path d="M36 78 A64 64 0 0 0 164 78 Z" fill="#F0FDF4" />
          {/* Red or yellow flesh */}
          <path
            d="M44 78 A56 56 0 0 0 156 78 Z"
            fill={variant === 'decoyB' ? '#FACC15' : '#EF4444'}
            stroke={variant === 'decoyB' ? '#CA8A04' : '#991B1B'}
            strokeWidth="2.5"
          />
          {/* Seeds */}
          <g fill="#1C1917">
            <ellipse cx="76" cy="96" rx="4" ry="7" transform="rotate(20 76 96)" />
            <ellipse cx="124" cy="96" rx="4" ry="7" transform="rotate(-20 124 96)" />
            {variant !== 'decoyA' && (
              <>
                <ellipse cx="100" cy="100" rx="4" ry="7" />
                <ellipse cx="88" cy="116" rx="4" ry="7" transform="rotate(10 88 116)" />
                <ellipse cx="112" cy="116" rx="4" ry="7" transform="rotate(-10 112 116)" />
              </>
            )}
          </g>
        </g>
      );
    }

    case 'triangles': {
      // exact: upright green outer, upright yellow inner
      // decoyA: upside-down green outer, upside-down yellow inner
      // decoyB: upright yellow outer, upright green inner
      const upsideDown = variant === 'decoyA';
      const outerFill = variant === 'decoyB' ? '#FACC15' : '#16A34A';
      const innerFill = variant === 'decoyB' ? '#16A34A' : '#FACC15';
      return (
        <g transform={upsideDown ? 'rotate(180 100 100)' : undefined}>
          <polygon
            points="100,26 174,162 26,162"
            fill={outerFill}
            stroke="#1E293B"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <polygon
            points="100,76 138,144 62,144"
            fill={innerFill}
            stroke="#1E293B"
            strokeWidth="4"
            strokeLinejoin="round"
          />
        </g>
      );
    }

    case 'umbrella': {
      // exact: Red-White-Blue-White dome, handle curves RIGHT
      // decoyA: Red-White-Blue-White dome, handle curves LEFT
      // decoyB: Yellow-White-Green-White dome, handle curves RIGHT
      const c1 = variant === 'decoyB' ? '#FACC15' : '#DC2626';
      const c3 = variant === 'decoyB' ? '#16A34A' : '#2563EB';
      return (
        <g>
          {/* Top tip */}
          <line x1="100" y1="22" x2="100" y2="38" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          {/* Shaft & Handle */}
          {variant === 'decoyA' ? (
            <path
              d="M100 102 L100 156 C100 174, 72 174, 72 156"
              fill="none"
              stroke="#78350F"
              strokeWidth="9"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M100 102 L100 156 C100 174, 128 174, 128 156"
              fill="none"
              stroke="#78350F"
              strokeWidth="9"
              strokeLinecap="round"
            />
          )}
          {/* Canopy segments */}
          <path d="M26 106 C32 54, 66 36, 100 36 L66 106 Z" fill={c1} stroke="#1E293B" strokeWidth="3.5" />
          <path d="M100 36 L66 106 L100 106 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M100 36 L100 106 L134 106 Z" fill={c3} stroke="#1E293B" strokeWidth="3.5" />
          <path d="M100 36 C134 36, 168 54, 174 106 L134 106 Z" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
        </g>
      );
    }

    case 'grapes': {
      // exact: purple grapes, leaf LEFT, curly tendril RIGHT
      // decoyA: purple grapes, leaf RIGHT, curly tendril LEFT
      // decoyB: lime green grapes, leaf LEFT, curly tendril RIGHT
      const grapeFill = variant === 'decoyB' ? '#84CC16' : '#7E22CE';
      const grapeStroke = variant === 'decoyB' ? '#3F6212' : '#4C1D95';
      const mirroredTop = variant === 'decoyA';
      return (
        <g>
          {/* Top stem/leaf/tendril */}
          <g transform={mirroredTop ? 'translate(200,0) scale(-1,1)' : undefined}>
            <path d="M100 28 L100 58" stroke="#6B4423" strokeWidth="8" strokeLinecap="round" />
            <path
              d="M96 48 C76 26, 46 32, 46 54 C64 64, 84 60, 96 48 Z"
              fill="#2E9E4B"
              stroke="#1E6B31"
              strokeWidth="3.5"
            />
            <path
              d="M104 42 C122 28, 138 38, 132 50 C126 58, 142 64, 150 52"
              fill="none"
              stroke="#2E9E4B"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
          </g>
          {/* Grape cluster */}
          <g fill={grapeFill} stroke={grapeStroke} strokeWidth="3.5">
            {/* Row 1 */}
            <circle cx="72" cy="76" r="15" />
            <circle cx="100" cy="76" r="15" />
            <circle cx="128" cy="76" r="15" />
            {/* Row 2 */}
            <circle cx="84" cy="102" r="15" />
            <circle cx="116" cy="102" r="15" />
            {/* Row 3 */}
            <circle cx="100" cy="128" r="15" />
            <circle cx="100" cy="154" r="14" />
          </g>
        </g>
      );
    }

    case 'rose': {
      // exact: deep crimson rose, 2 leaves, no thorns
      // decoyA: bright pink rose, 2 leaves, no thorns
      // decoyB: deep crimson rose, 1 leaf (left), 2 sharp thorns on stem
      const roseOuter = variant === 'decoyA' ? '#EC4899' : '#DC2626';
      const roseInner = variant === 'decoyA' ? '#F9A8D4' : '#FCA5A5';
      const roseDark = variant === 'decoyA' ? '#9D174D' : '#7F1D1D';
      return (
        <g>
          {/* Stem */}
          <rect x="95" y="98" width="10" height="80" rx="5" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          {/* Thorns for decoyB */}
          {variant === 'decoyB' && (
            <g fill="#16A34A" stroke="#14532D" strokeWidth="2.5">
              <polygon points="105,116 122,110 105,126" />
              <polygon points="95,152 78,146 95,162" />
            </g>
          )}
          {/* Leaves */}
          <path
            d="M95 134 C70 118, 48 126, 48 144 C66 154, 84 148, 95 138 Z"
            fill="#16A34A"
            stroke="#14532D"
            strokeWidth="3"
          />
          {variant !== 'decoyB' && (
            <path
              d="M105 134 C130 118, 152 126, 152 144 C134 154, 116 148, 105 138 Z"
              fill="#16A34A"
              stroke="#14532D"
              strokeWidth="3"
            />
          )}
          {/* Rose bloom */}
          <path
            d="M58 58 C54 94, 76 112, 100 112 C124 112, 146 94, 142 58 C128 42, 114 48, 100 44 C86 48, 72 42, 58 58 Z"
            fill={roseOuter}
            stroke={roseDark}
            strokeWidth="4"
          />
          {/* Spiral swirl */}
          <path
            d="M100 66 C112 66, 116 78, 104 84 C90 90, 78 76, 86 62 C94 48, 122 50, 126 72"
            fill="none"
            stroke={roseInner}
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      );
    }

    case 'coffee_cup': {
      // exact: handle RIGHT, red heart, 2 steam lines
      // decoyA: handle LEFT, red heart, 2 steam lines
      // decoyB: handle RIGHT, blue star, NO steam lines
      return (
        <g>
          {/* Steam */}
          {variant !== 'decoyB' && (
            <g fill="none" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round">
              <path d="M84 56 C78 44, 92 38, 84 26" />
              <path d="M114 56 C108 44, 122 38, 114 26" />
            </g>
          )}
          {/* Handle */}
          {variant === 'decoyA' ? (
            <path
              d="M62 82 C34 82, 34 126, 62 126"
              fill="none"
              stroke="#0F766E"
              strokeWidth="10"
              strokeLinecap="round"
            />
          ) : (
            <path
              d="M138 82 C166 82, 166 126, 138 126"
              fill="none"
              stroke="#0F766E"
              strokeWidth="10"
              strokeLinecap="round"
            />
          )}
          {/* Cup body */}
          <path
            d="M58 72 L142 72 L134 134 C132 146, 118 152, 100 152 C82 152, 68 146, 66 134 Z"
            fill="#F8FAFC"
            stroke="#0F766E"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Saucer */}
          <ellipse cx="100" cy="158" rx="64" ry="12" fill="#CCFBF1" stroke="#0F766E" strokeWidth="4" />
          {/* Emblem */}
          {variant === 'decoyB' ? (
            <polygon
              points="100,90 105,103 118,103 108,111 112,124 100,116 88,124 92,111 82,103 95,103"
              fill="#2563EB"
            />
          ) : (
            <path
              d="M100 124 C100 124, 80 110, 80 98 C80 90, 90 86, 100 96 C110 86, 120 90, 120 98 C120 110, 100 124, 100 124 Z"
              fill="#DC2626"
            />
          )}
        </g>
      );
    }

    case 'checker': {
      // exact: TL Red, TR Blue, BL Yellow, BR Green
      // decoyA: TL Blue, TR Red, BL Yellow, BR Green
      // decoyB: TL Red, TR Blue, BL Green, BR Yellow + white center circle
      const tl = variant === 'decoyA' ? '#2563EB' : '#DC2626';
      const tr = variant === 'decoyA' ? '#DC2626' : '#2563EB';
      const bl = variant === 'decoyB' ? '#16A34A' : '#FACC15';
      const br = variant === 'decoyB' ? '#FACC15' : '#16A34A';
      return (
        <g>
          <rect x="34" y="34" width="66" height="66" rx="10" fill={tl} stroke="#1E293B" strokeWidth="4" />
          <rect x="100" y="34" width="66" height="66" rx="10" fill={tr} stroke="#1E293B" strokeWidth="4" />
          <rect x="34" y="100" width="66" height="66" rx="10" fill={bl} stroke="#1E293B" strokeWidth="4" />
          <rect x="100" y="100" width="66" height="66" rx="10" fill={br} stroke="#1E293B" strokeWidth="4" />
          {variant === 'decoyB' && (
            <circle cx="100" cy="100" r="18" fill="#FFFFFF" stroke="#1E293B" strokeWidth="4" />
          )}
        </g>
      );
    }

    case 'pineapple': {
      // exact: 5 crown leaves, diamond crosshatch pattern
      // decoyA: 3 crown leaves, horizontal stripes
      // decoyB: 5 crown leaves, polka dots instead of crosshatch
      return (
        <g>
          {/* Crown */}
          <g fill="#16A34A" stroke="#14532D" strokeWidth="3.5" strokeLinejoin="round">
            <polygon points="100,18 88,68 112,68" />
            <polygon points="74,28 84,70 100,66" />
            <polygon points="126,28 116,70 100,66" />
            {variant !== 'decoyA' && (
              <>
                <polygon points="56,46 78,74 90,68" />
                <polygon points="144,46 122,74 110,68" />
              </>
            )}
          </g>
          {/* Body */}
          <ellipse cx="100" cy="122" rx="46" ry="54" fill="#F59E0B" stroke="#92400E" strokeWidth="4" />
          {/* Pattern */}
          {variant === 'exact' && (
            <g stroke="#92400E" strokeWidth="3.5" strokeLinecap="round">
              <line x1="66" y1="92" x2="134" y2="148" />
              <line x1="78" y1="76" x2="140" y2="128" />
              <line x1="60" y1="116" x2="120" y2="166" />
              <line x1="134" y1="92" x2="66" y2="148" />
              <line x1="122" y1="76" x2="60" y2="128" />
              <line x1="140" y1="116" x2="80" y2="166" />
            </g>
          )}
          {variant === 'decoyA' && (
            <g stroke="#92400E" strokeWidth="4.5" strokeLinecap="round">
              <line x1="62" y1="96" x2="138" y2="96" />
              <line x1="56" y1="122" x2="144" y2="122" />
              <line x1="64" y1="148" x2="136" y2="148" />
            </g>
          )}
          {variant === 'decoyB' && (
            <g fill="#78350F">
              <circle cx="82" cy="98" r="6" />
              <circle cx="118" cy="98" r="6" />
              <circle cx="100" cy="122" r="6" />
              <circle cx="76" cy="134" r="6" />
              <circle cx="124" cy="134" r="6" />
              <circle cx="100" cy="152" r="6" />
            </g>
          )}
        </g>
      );
    }

    case 'blue_flower': {
      // exact: 5 rounded blue petals, round yellow center
      // decoyA: 6 rounded blue petals, round yellow center
      // decoyB: 5 pointed blue petals, orange center
      const count = variant === 'decoyA' ? 6 : 5;
      const angles = Array.from({ length: count }, (_, i) => (i * 360) / count);
      return (
        <g>
          {angles.map((deg) =>
            variant === 'decoyB' ? (
              <polygon
                key={deg}
                points="100,26 122,72 100,96 78,72"
                fill="#0284C7"
                stroke="#075985"
                strokeWidth="3.5"
                strokeLinejoin="round"
                transform={`rotate(${deg} 100 100)`}
              />
            ) : (
              <circle
                key={deg}
                cx="100"
                cy="54"
                r="26"
                fill="#0EA5E9"
                stroke="#075985"
                strokeWidth="3.5"
                transform={`rotate(${deg} 100 100)`}
              />
            )
          )}
          <circle
            cx="100"
            cy="100"
            r="26"
            fill={variant === 'decoyB' ? '#F97316' : '#FACC15'}
            stroke="#9A3412"
            strokeWidth="4"
          />
        </g>
      );
    }

    case 'house': {
      // exact: terracotta red roof, chimney LEFT, brown door center, 2 blue windows
      // decoyA: terracotta red roof, chimney RIGHT, brown door center, 2 blue windows
      // decoyB: blue roof, chimney LEFT, brown door center, 1 round attic window + 2 windows
      const roofFill = variant === 'decoyB' ? '#2563EB' : '#DC2626';
      return (
        <g>
          {/* Chimney */}
          <rect
            x={variant === 'decoyA' ? 132 : 48}
            y="38"
            width="20"
            height="42"
            rx="3"
            fill="#78350F"
            stroke="#451A03"
            strokeWidth="3.5"
          />
          {/* Wall */}
          <rect x="42" y="94" width="116" height="76" rx="4" fill="#FEF3C7" stroke="#78350F" strokeWidth="4" />
          {/* Roof */}
          <polygon
            points="100,32 174,98 26,98"
            fill={roofFill}
            stroke="#1E293B"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Door */}
          <rect x="85" y="122" width="30" height="48" rx="4" fill="#92400E" stroke="#451A03" strokeWidth="3.5" />
          <circle cx="109" cy="146" r="3" fill="#FACC15" />
          {/* Windows */}
          <rect x="52" y="114" width="22" height="22" rx="3" fill="#38BDF8" stroke="#075985" strokeWidth="3" />
          <rect x="126" y="114" width="22" height="22" rx="3" fill="#38BDF8" stroke="#075985" strokeWidth="3" />
          {variant === 'decoyB' && (
            <circle cx="100" cy="72" r="12" fill="#FEF08A" stroke="#1E293B" strokeWidth="3" />
          )}
        </g>
      );
    }

    case 'hexagon': {
      // exact: purple hexagon with 3 horizontal white stripes
      // decoyA: purple hexagon with 3 vertical white stripes
      // decoyB: teal-green hexagon with 2 diagonal white stripes
      const hexFill = variant === 'decoyB' ? '#0D9488' : '#7C3AED';
      return (
        <g>
          <polygon
            points="100,26 164,63 164,137 100,174 36,137 36,63"
            fill={hexFill}
            stroke="#1E293B"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          {variant === 'exact' && (
            <g stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round">
              <line x1="58" y1="74" x2="142" y2="74" />
              <line x1="50" y1="100" x2="150" y2="100" />
              <line x1="58" y1="126" x2="142" y2="126" />
            </g>
          )}
          {variant === 'decoyA' && (
            <g stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round">
              <line x1="72" y1="58" x2="72" y2="142" />
              <line x1="100" y1="46" x2="100" y2="154" />
              <line x1="128" y1="58" x2="128" y2="142" />
            </g>
          )}
          {variant === 'decoyB' && (
            <g stroke="#FFFFFF" strokeWidth="12" strokeLinecap="round">
              <line x1="62" y1="122" x2="124" y2="60" />
              <line x1="76" y1="140" x2="138" y2="78" />
            </g>
          )}
        </g>
      );
    }

    case 'tulip': {
      // exact: coral-orange tulip with 3-pointed top, 2 leaves
      // decoyA: bright yellow tulip with 3-pointed top, 2 leaves
      // decoyB: coral-orange tulip with rounded flat top (no center point) & 1 leaf right
      const cupFill = variant === 'decoyA' ? '#FACC15' : '#EA580C';
      const cupStroke = variant === 'decoyA' ? '#A16207' : '#9A3412';
      return (
        <g>
          {/* Stem */}
          <rect x="95" y="102" width="10" height="76" rx="5" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
          {/* Leaves */}
          {variant !== 'decoyB' && (
            <path
              d="M95 166 C60 154, 48 118, 56 96 C74 114, 86 140, 95 166 Z"
              fill="#22C55E"
              stroke="#14532D"
              strokeWidth="3"
            />
          )}
          <path
            d="M105 166 C140 154, 152 118, 144 96 C126 114, 114 140, 105 166 Z"
            fill="#22C55E"
            stroke="#14532D"
            strokeWidth="3"
          />
          {/* Flower Cup */}
          {variant === 'decoyB' ? (
            <path
              d="M62 46 L138 46 C142 86, 126 110, 100 110 C74 110, 58 86, 62 46 Z"
              fill={cupFill}
              stroke={cupStroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M60 40 L82 62 L100 30 L118 62 L140 40 C144 86, 126 110, 100 110 C74 110, 56 86, 60 40 Z"
              fill={cupFill}
              stroke={cupStroke}
              strokeWidth="4"
              strokeLinejoin="round"
            />
          )}
        </g>
      );
    }

    case 'target_rings': {
      // exact: Blue outer -> White middle -> Red center circle
      // decoyA: Red outer -> White middle -> Blue center circle
      // decoyB: Blue outer -> Yellow middle -> Red center SQUARE
      const outer = variant === 'decoyA' ? '#DC2626' : '#2563EB';
      const middle = variant === 'decoyB' ? '#FACC15' : '#FFFFFF';
      return (
        <g>
          <circle cx="100" cy="100" r="76" fill={outer} stroke="#1E293B" strokeWidth="4" />
          <circle cx="100" cy="100" r="50" fill={middle} stroke="#1E293B" strokeWidth="4" />
          {variant === 'decoyB' ? (
            <rect x="76" y="76" width="48" height="48" rx="6" fill="#DC2626" stroke="#1E293B" strokeWidth="4" />
          ) : (
            <circle
              cx="100"
              cy="100"
              r="25"
              fill={variant === 'decoyA' ? '#2563EB' : '#DC2626'}
              stroke="#1E293B"
              strokeWidth="4"
            />
          )}
        </g>
      );
    }
  }
}
