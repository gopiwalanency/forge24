import { memo } from 'react';

// Static artwork for the hero film. useFilm() animates it through its fm-* classes.
function FilmScene({ ref, viewBox }) {
  return (
    <svg
      ref={ref}
      className="fm-svg"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="fmGlow0">
          <stop offset="0" stopColor="#b08a90" stopOpacity=".28" />
          <stop offset=".45" stopColor="#b08a90" stopOpacity=".07" />
          <stop offset="1" stopColor="#b08a90" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fmGlow1">
          <stop offset="0" stopColor="#ff7a59" stopOpacity=".28" />
          <stop offset=".45" stopColor="#ff7a59" stopOpacity=".07" />
          <stop offset="1" stopColor="#ff7a59" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fmGlow2">
          <stop offset="0" stopColor="#ff4d6a" stopOpacity=".28" />
          <stop offset=".45" stopColor="#ff4d6a" stopOpacity=".07" />
          <stop offset="1" stopColor="#ff4d6a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fmGlow3">
          <stop offset="0" stopColor="#ED1734" stopOpacity=".28" />
          <stop offset=".45" stopColor="#ED1734" stopOpacity=".07" />
          <stop offset="1" stopColor="#ED1734" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fmGlow4">
          <stop offset="0" stopColor="#ff8a5c" stopOpacity=".28" />
          <stop offset=".45" stopColor="#ff8a5c" stopOpacity=".07" />
          <stop offset="1" stopColor="#ff8a5c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fmGlow5">
          <stop offset="0" stopColor="#e0405a" stopOpacity=".28" />
          <stop offset=".45" stopColor="#e0405a" stopOpacity=".07" />
          <stop offset="1" stopColor="#e0405a" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fmGlow6">
          <stop offset="0" stopColor="#c2185b" stopOpacity=".28" />
          <stop offset=".45" stopColor="#c2185b" stopOpacity=".07" />
          <stop offset="1" stopColor="#c2185b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="fmGlow7">
          <stop offset="0" stopColor="#ED1734" stopOpacity=".28" />
          <stop offset=".45" stopColor="#ED1734" stopOpacity=".07" />
          <stop offset="1" stopColor="#ED1734" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fmSpot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".75" />
          <stop offset=".7" stopColor="#fff" stopOpacity=".25" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="fmPool">
          <stop offset="0" stopColor="#fff" stopOpacity=".7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fmFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a0c1e" stopOpacity="0" />
          <stop offset="1" stopColor="#7a0c1e" stopOpacity=".18" />
        </linearGradient>
        <linearGradient id="fmPhoneGlare" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="fm-cam">
        <g className="fm-glows">
          <circle className="fm-glow" cx="1050" cy="430" r="640" fill="url(#fmGlow0)" />
          <circle className="fm-glow" cx="1050" cy="430" r="640" fill="url(#fmGlow1)" opacity="0" />
          <circle className="fm-glow" cx="1050" cy="430" r="640" fill="url(#fmGlow2)" opacity="0" />
          <circle className="fm-glow" cx="1050" cy="430" r="640" fill="url(#fmGlow3)" opacity="0" />
          <circle className="fm-glow" cx="1050" cy="430" r="640" fill="url(#fmGlow4)" opacity="0" />
          <circle className="fm-glow" cx="1050" cy="430" r="640" fill="url(#fmGlow5)" opacity="0" />
          <circle className="fm-glow" cx="1050" cy="430" r="640" fill="url(#fmGlow6)" opacity="0" />
          <circle className="fm-glow" cx="1050" cy="430" r="640" fill="url(#fmGlow7)" opacity="0" />
        </g>
        <g className="fm-words">
          <text
            className="fm-word"
            x="800"
            y="560"
            textAnchor="middle"
            fontFamily="Bebas Neue, Arial Narrow, sans-serif"
            fontSize="320"
            letterSpacing="6"
            fill="#ED1734"
            fillOpacity=".08"
            opacity="0"
          >
            UNKNOWN
          </text>
          <text
            className="fm-word"
            x="800"
            y="560"
            textAnchor="middle"
            fontFamily="Bebas Neue, Arial Narrow, sans-serif"
            fontSize="320"
            letterSpacing="6"
            fill="#ED1734"
            fillOpacity=".08"
            opacity="0"
          >
            STORY
          </text>
          <text
            className="fm-word"
            x="800"
            y="560"
            textAnchor="middle"
            fontFamily="Bebas Neue, Arial Narrow, sans-serif"
            fontSize="320"
            letterSpacing="6"
            fill="#ED1734"
            fillOpacity=".08"
            opacity="0"
          >
            AUDIENCE
          </text>
          <text
            className="fm-word"
            x="800"
            y="560"
            textAnchor="middle"
            fontFamily="Bebas Neue, Arial Narrow, sans-serif"
            fontSize="320"
            letterSpacing="6"
            fill="#ED1734"
            fillOpacity=".08"
            opacity="0"
          >
            ATTENTION
          </text>
          <text
            className="fm-word"
            x="800"
            y="560"
            textAnchor="middle"
            fontFamily="Bebas Neue, Arial Narrow, sans-serif"
            fontSize="320"
            letterSpacing="6"
            fill="#ED1734"
            fillOpacity=".08"
            opacity="0"
          >
            CREDIBILITY
          </text>
          <text
            className="fm-word"
            x="800"
            y="560"
            textAnchor="middle"
            fontFamily="Bebas Neue, Arial Narrow, sans-serif"
            fontSize="320"
            letterSpacing="6"
            fill="#ED1734"
            fillOpacity=".08"
            opacity="0"
          >
            TRUST
          </text>
          <text
            className="fm-word"
            x="800"
            y="560"
            textAnchor="middle"
            fontFamily="Bebas Neue, Arial Narrow, sans-serif"
            fontSize="320"
            letterSpacing="6"
            fill="#ED1734"
            fillOpacity=".08"
            opacity="0"
          >
            GROWTH
          </text>
          <text
            className="fm-word"
            x="800"
            y="560"
            textAnchor="middle"
            fontFamily="Bebas Neue, Arial Narrow, sans-serif"
            fontSize="320"
            letterSpacing="6"
            fill="#ED1734"
            fillOpacity=".08"
            opacity="0"
          >
            REPUTATION
          </text>
        </g>
        <g className="fm-dusts">
          <circle
            className="fm-dust"
            cx="1498"
            cy="432"
            r="2"
            fill="#ED1734"
            opacity="0.12"
            style={{ animationDelay: '-8.0s', animationDuration: '8s' }}
          />
          <circle
            className="fm-dust"
            cx="386"
            cy="726"
            r="1.5"
            fill="#ED1734"
            opacity="0.25"
            style={{ animationDelay: '-6.1s', animationDuration: '8s' }}
          />
          <circle
            className="fm-dust"
            cx="1487"
            cy="330"
            r="1.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-3.7s', animationDuration: '12s' }}
          />
          <circle
            className="fm-dust"
            cx="1340"
            cy="158"
            r="1.5"
            fill="#ED1734"
            opacity="0.25"
            style={{ animationDelay: '-1.3s', animationDuration: '10s' }}
          />
          <circle
            className="fm-dust"
            cx="1553"
            cy="494"
            r="2.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-7.6s', animationDuration: '7s' }}
          />
          <circle
            className="fm-dust"
            cx="1447"
            cy="300"
            r="2"
            fill="#ED1734"
            opacity="0.25"
            style={{ animationDelay: '-2.6s', animationDuration: '9s' }}
          />
          <circle
            className="fm-dust"
            cx="192"
            cy="595"
            r="2.5"
            fill="#ED1734"
            opacity="0.25"
            style={{ animationDelay: '-7.1s', animationDuration: '8s' }}
          />
          <circle
            className="fm-dust"
            cx="687"
            cy="387"
            r="1.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-0.8s', animationDuration: '12s' }}
          />
          <circle
            className="fm-dust"
            cx="1261"
            cy="196"
            r="3"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-2.1s', animationDuration: '12s' }}
          />
          <circle
            className="fm-dust"
            cx="600"
            cy="242"
            r="1.5"
            fill="#ED1734"
            opacity="0.25"
            style={{ animationDelay: '-4.0s', animationDuration: '8s' }}
          />
          <circle
            className="fm-dust"
            cx="1376"
            cy="186"
            r="2.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-1.6s', animationDuration: '11s' }}
          />
          <circle
            className="fm-dust"
            cx="309"
            cy="527"
            r="2.5"
            fill="#ED1734"
            opacity="0.25"
            style={{ animationDelay: '-6.1s', animationDuration: '11s' }}
          />
          <circle
            className="fm-dust"
            cx="536"
            cy="126"
            r="2"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-2.5s', animationDuration: '11s' }}
          />
          <circle
            className="fm-dust"
            cx="1368"
            cy="275"
            r="3"
            fill="#ED1734"
            opacity="0.12"
            style={{ animationDelay: '-6.4s', animationDuration: '10s' }}
          />
          <circle
            className="fm-dust"
            cx="176"
            cy="520"
            r="2.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-2.0s', animationDuration: '8s' }}
          />
          <circle
            className="fm-dust"
            cx="1216"
            cy="485"
            r="2.5"
            fill="#ED1734"
            opacity="0.12"
            style={{ animationDelay: '-7.2s', animationDuration: '7s' }}
          />
          <circle
            className="fm-dust"
            cx="158"
            cy="501"
            r="2.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-3.6s', animationDuration: '13s' }}
          />
          <circle
            className="fm-dust"
            cx="223"
            cy="78"
            r="1.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-5.7s', animationDuration: '13s' }}
          />
          <circle
            className="fm-dust"
            cx="810"
            cy="591"
            r="3"
            fill="#ED1734"
            opacity="0.25"
            style={{ animationDelay: '-4.2s', animationDuration: '13s' }}
          />
          <circle
            className="fm-dust"
            cx="851"
            cy="266"
            r="2.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-3.0s', animationDuration: '8s' }}
          />
          <circle
            className="fm-dust"
            cx="728"
            cy="104"
            r="1.5"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-7.4s', animationDuration: '7s' }}
          />
          <circle
            className="fm-dust"
            cx="1457"
            cy="701"
            r="3"
            fill="#ED1734"
            opacity="0.18"
            style={{ animationDelay: '-5.1s', animationDuration: '9s' }}
          />
          <circle
            className="fm-dust"
            cx="587"
            cy="501"
            r="3"
            fill="#ED1734"
            opacity="0.25"
            style={{ animationDelay: '-6.1s', animationDuration: '9s' }}
          />
          <circle
            className="fm-dust"
            cx="1517"
            cy="48"
            r="3"
            fill="#ED1734"
            opacity="0.12"
            style={{ animationDelay: '-3.9s', animationDuration: '13s' }}
          />
          <circle
            className="fm-dust"
            cx="179"
            cy="212"
            r="2"
            fill="#ED1734"
            opacity="0.12"
            style={{ animationDelay: '-4.2s', animationDuration: '11s' }}
          />
          <circle
            className="fm-dust"
            cx="476"
            cy="496"
            r="2"
            fill="#ED1734"
            opacity="0.12"
            style={{ animationDelay: '-6.6s', animationDuration: '7s' }}
          />
        </g>
        <path d="M0 800H1600V900H0z" fill="url(#fmFloor)" />
        <path d="M0 800H1600" stroke="#7a0c1e" strokeOpacity=".18" strokeWidth="2" />
        <g className="fm-floor">
          <rect x="-240" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="-120" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="0" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="120" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="240" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="360" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="480" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="600" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="720" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="840" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="960" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="1080" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="1200" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="1320" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="1440" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="1560" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="1680" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
          <rect x="1800" y="846" width="56" height="4" rx="2" fill="#7a0c1e" opacity=".14" />
        </g>
        <g className="fm-sets">
          <g className="fm-set" data-set="c-intro">
            <svg
              className="scn fm-inner"
              x="600"
              y="96"
              width="900"
              height="720"
              viewBox="0 0 400 320"
              overflow="visible"
            >
              <rect
                x="40"
                y="56"
                width="320"
                height="196"
                rx="14"
                fill="#161618"
                stroke="#F5F0EB"
                strokeOpacity=".12"
              />
              <rect x="64" y="80" width="272" height="34" rx="17" fill="#F5F0EB" />
              <circle cx="86" cy="97" r="7" fill="none" stroke="#080808" strokeWidth="2.6" />
              <path d="M91 102l6 6" stroke="#080808" strokeWidth="2.6" strokeLinecap="round" />
              <text
                x="106"
                y="102"
                fontFamily="Inter, Arial, sans-serif"
                fontSize="14"
                fontWeight="600"
                fill="#080808"
              >
                Maya, founder
              </text>
              <rect className="a-blink" x="208" y="89" width="2" height="17" fill="#080808" />
              <text
                x="200"
                y="168"
                textAnchor="middle"
                fontFamily="Inter, Arial, sans-serif"
                fontSize="14"
                fill="#F5F0EB"
                opacity=".7"
              >
                No results found
              </text>
              <rect x="130" y="186" width="140" height="6" rx="3" fill="#8a8178" opacity=".3" />
              <rect x="155" y="200" width="90" height="6" rx="3" fill="#8a8178" opacity=".2" />
              <text
                className="a-float"
                x="20"
                y="44"
                fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                fontSize="40"
                fill="#F5F0EB"
                opacity=".14"
                style={{ animationDelay: '0s' }}
              >
                ?
              </text>
              <text
                className="a-float"
                x="362"
                y="50"
                fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                fontSize="50"
                fill="#F5F0EB"
                opacity=".14"
                style={{ animationDelay: '0.6s' }}
              >
                ?
              </text>
              <text
                className="a-float"
                x="26"
                y="300"
                fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                fontSize="44"
                fill="#F5F0EB"
                opacity=".14"
                style={{ animationDelay: '1.2s' }}
              >
                ?
              </text>
              <text
                className="a-float"
                x="350"
                y="302"
                fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                fontSize="38"
                fill="#F5F0EB"
                opacity=".14"
                style={{ animationDelay: '1.8s' }}
              >
                ?
              </text>
            </svg>
          </g>
          <g className="fm-set" data-set="c-story">
            <svg
              className="scn fm-inner"
              x="600"
              y="96"
              width="900"
              height="720"
              viewBox="0 0 400 320"
              overflow="visible"
            >
              <g transform="rotate(-6 74 80)">
                <rect x="30" y="54" width="88" height="52" rx="4" fill="#ED1734" />
                <text
                  x="74"
                  y="87"
                  textAnchor="middle"
                  fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                  fontSize="21"
                  letterSpacing="1"
                  fill="#F5F0EB"
                >
                  ANGLE
                </text>
              </g>
              <g transform="rotate(4 78 154)">
                <rect x="34" y="128" width="88" height="52" rx="4" fill="#F5F0EB" />
                <text
                  x="78"
                  y="161"
                  textAnchor="middle"
                  fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                  fontSize="21"
                  letterSpacing="1"
                  fill="#080808"
                >
                  PROOF
                </text>
              </g>
              <g transform="rotate(-3 72 230)">
                <rect x="28" y="204" width="88" height="52" rx="4" fill="#F5F0EB" />
                <text
                  x="72"
                  y="237"
                  textAnchor="middle"
                  fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                  fontSize="21"
                  letterSpacing="1"
                  fill="#080808"
                >
                  MESSAGE
                </text>
              </g>
              <g className="a-float">
                <rect x="152" y="40" width="186" height="244" rx="6" fill="#F5F0EB" />
                <rect x="168" y="58" width="154" height="30" fill="#080808" />
                <text
                  x="245"
                  y="80"
                  textAnchor="middle"
                  fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                  fontSize="21"
                  letterSpacing="2"
                  fill="#F5F0EB"
                >
                  HER STORY
                </text>
                <rect className="a-type" x="168" y="104" width="154" height="10" fill="#080808" />
                <rect
                  className="a-type"
                  x="168"
                  y="120"
                  width="110"
                  height="10"
                  fill="#080808"
                  style={{ animationDelay: '.2s' }}
                />
                <rect
                  className="a-type"
                  x="168"
                  y="144"
                  width="120"
                  height="5"
                  rx="2"
                  fill="#8a8178"
                  style={{ animationDelay: '0.40s' }}
                />
                <rect
                  className="a-type"
                  x="168"
                  y="158"
                  width="154"
                  height="5"
                  rx="2"
                  fill="#8a8178"
                  style={{ animationDelay: '0.52s' }}
                />
                <rect
                  className="a-type"
                  x="168"
                  y="172"
                  width="154"
                  height="5"
                  rx="2"
                  fill="#8a8178"
                  style={{ animationDelay: '0.64s' }}
                />
                <rect
                  className="a-type"
                  x="168"
                  y="186"
                  width="120"
                  height="5"
                  rx="2"
                  fill="#8a8178"
                  style={{ animationDelay: '0.76s' }}
                />
                <rect
                  className="a-type"
                  x="168"
                  y="200"
                  width="154"
                  height="5"
                  rx="2"
                  fill="#8a8178"
                  style={{ animationDelay: '0.88s' }}
                />
                <rect
                  className="a-type"
                  x="168"
                  y="214"
                  width="154"
                  height="5"
                  rx="2"
                  fill="#8a8178"
                  style={{ animationDelay: '1.00s' }}
                />
                <rect
                  className="a-type"
                  x="168"
                  y="228"
                  width="120"
                  height="5"
                  rx="2"
                  fill="#8a8178"
                  style={{ animationDelay: '1.12s' }}
                />
                <rect
                  className="a-type"
                  x="168"
                  y="242"
                  width="154"
                  height="5"
                  rx="2"
                  fill="#8a8178"
                  style={{ animationDelay: '1.24s' }}
                />
                <rect className="a-hl" x="166" y="186" width="124" height="9" fill="#ED1734" opacity=".35" />
              </g>
              <g className="a-pulse">
                <circle cx="356" cy="58" r="26" fill="#ED1734" opacity=".25" />
                <path d="M356 38a16 16 0 0 0-10 28v6h20v-6a16 16 0 0 0-10-28z" fill="#ED1734" />
                <rect x="348" y="76" width="16" height="5" rx="2" fill="#F5F0EB" />
              </g>
            </svg>
          </g>
          <g className="fm-set" data-set="c-audience">
            <svg
              className="scn fm-inner"
              x="600"
              y="96"
              width="900"
              height="720"
              viewBox="0 0 400 320"
              overflow="visible"
            >
              <circle
                cx="200"
                cy="168"
                r="42"
                fill="none"
                stroke="#F5F0EB"
                strokeOpacity="0.5"
                strokeWidth="1.5"
              />
              <circle
                cx="200"
                cy="168"
                r="84"
                fill="none"
                stroke="#F5F0EB"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />
              <circle
                cx="200"
                cy="168"
                r="126"
                fill="none"
                stroke="#F5F0EB"
                strokeOpacity="0.16"
                strokeWidth="1.5"
              />
              <g
                className="a-spin"
                style={{ transformBox: 'view-box', transformOrigin: '200px 168px', animationDuration: '5s' }}
              >
                <path d="M200 168L200 42A126 126 0 0 1 309 105Z" fill="#ED1734" opacity=".16" />
                <path d="M200 168L200 42" stroke="#ED1734" strokeWidth="2" opacity=".7" />
              </g>
              <g opacity="1">
                <circle
                  className="a-pulse"
                  cx="150"
                  cy="132"
                  r="24"
                  fill="none"
                  stroke="#ED1734"
                  strokeWidth="2.5"
                  style={{ animationDelay: '0.0s' }}
                />
                <g transform="translate(150 120) scale(.3)">
                  <path d="M-56 130C-56 58 -40 38 0 38S56 58 56 130Z" fill="#ED1734" />
                  <path d="M0 38C40 38 56 58 56 130H18C22 78 14 50 0 38Z" fill="#000" opacity=".18" />
                  <path d="M-14 36L0 60L14 36Z" fill="#F5F0EB" />
                  <rect x="-9" y="20" width="18" height="22" rx="7" fill="#c68b5f" />
                  <path d="M-9 32h18v6c-6 4 -12 4 -18 0z" fill="#000" opacity=".15" />
                  <ellipse cx="-20" cy="8" rx="4" ry="6" fill="#c68b5f" />
                  <ellipse cx="20" cy="8" rx="4" ry="6" fill="#c68b5f" />
                  <ellipse cx="0" cy="6" rx="20" ry="24" fill="#c68b5f" />
                  <path
                    d="M4 -16c14 4 18 18 16 34c-4 6 -10 10 -16 12c8 -14 8 -30 0 -46z"
                    fill="#000"
                    opacity=".08"
                  />
                  <path
                    d="M-21 4c-2 -20 8 -30 21 -30s23 10 21 30c-6 -12 -20 -16 -34 -10c-4 2 -6 6 -8 10z"
                    fill="#1d1512"
                  />
                </g>
              </g>
              <g opacity="1">
                <circle
                  className="a-pulse"
                  cx="252"
                  cy="150"
                  r="24"
                  fill="none"
                  stroke="#ED1734"
                  strokeWidth="2.5"
                  style={{ animationDelay: '0.3s' }}
                />
                <g transform="translate(252 138) scale(.3)">
                  <path d="M-24 2c-4 40 -2 58 -8 70h64c-6 -12 -4 -30 -8 -70z" fill="#3b2418" />
                  <path d="M-56 130C-56 58 -40 38 0 38S56 58 56 130Z" fill="#ED1734" />
                  <path d="M0 38C40 38 56 58 56 130H18C22 78 14 50 0 38Z" fill="#000" opacity=".18" />
                  <path d="M-14 36L0 60L14 36Z" fill="#F5F0EB" />
                  <rect x="-9" y="20" width="18" height="22" rx="7" fill="#8d5a3b" />
                  <path d="M-9 32h18v6c-6 4 -12 4 -18 0z" fill="#000" opacity=".15" />
                  <ellipse cx="-20" cy="8" rx="4" ry="6" fill="#8d5a3b" />
                  <ellipse cx="20" cy="8" rx="4" ry="6" fill="#8d5a3b" />
                  <ellipse cx="0" cy="6" rx="20" ry="24" fill="#8d5a3b" />
                  <path
                    d="M4 -16c14 4 18 18 16 34c-4 6 -10 10 -16 12c8 -14 8 -30 0 -46z"
                    fill="#000"
                    opacity=".08"
                  />
                  <path
                    d="M-22 10c-4 -26 6 -36 22 -36s26 10 22 36c-8 -20 -18 -22 -30 -20c-6 6 -10 12 -14 20z"
                    fill="#3b2418"
                  />
                </g>
              </g>
              <g opacity="1">
                <circle
                  className="a-pulse"
                  cx="208"
                  cy="222"
                  r="24"
                  fill="none"
                  stroke="#ED1734"
                  strokeWidth="2.5"
                  style={{ animationDelay: '0.6s' }}
                />
                <g transform="translate(208 210) scale(.3)">
                  <path d="M-56 130C-56 58 -40 38 0 38S56 58 56 130Z" fill="#ED1734" />
                  <path d="M0 38C40 38 56 58 56 130H18C22 78 14 50 0 38Z" fill="#000" opacity=".18" />
                  <path d="M-14 36L0 60L14 36Z" fill="#F5F0EB" />
                  <rect x="-9" y="20" width="18" height="22" rx="7" fill="#f1cfb0" />
                  <path d="M-9 32h18v6c-6 4 -12 4 -18 0z" fill="#000" opacity=".15" />
                  <ellipse cx="-20" cy="8" rx="4" ry="6" fill="#f1cfb0" />
                  <ellipse cx="20" cy="8" rx="4" ry="6" fill="#f1cfb0" />
                  <ellipse cx="0" cy="6" rx="20" ry="24" fill="#f1cfb0" />
                  <path
                    d="M4 -16c14 4 18 18 16 34c-4 6 -10 10 -16 12c8 -14 8 -30 0 -46z"
                    fill="#000"
                    opacity=".08"
                  />
                  <circle cx="0" cy="-24" r="9" fill="#0f0f10" />
                  <path d="M-21 6c-2 -20 8 -28 21 -28s23 8 21 28c-8 -14 -34 -14 -42 0z" fill="#0f0f10" />
                </g>
              </g>
              <g opacity="0.45">
                <g transform="translate(96 196) scale(.3)">
                  <path d="M-56 130C-56 58 -40 38 0 38S56 58 56 130Z" fill="#3a3a3d" />
                  <path d="M0 38C40 38 56 58 56 130H18C22 78 14 50 0 38Z" fill="#000" opacity=".18" />
                  <path d="M-14 36L0 60L14 36Z" fill="#F5F0EB" />
                  <rect x="-9" y="20" width="18" height="22" rx="7" fill="#e8b98f" />
                  <path d="M-9 32h18v6c-6 4 -12 4 -18 0z" fill="#000" opacity=".15" />
                  <ellipse cx="-20" cy="8" rx="4" ry="6" fill="#e8b98f" />
                  <ellipse cx="20" cy="8" rx="4" ry="6" fill="#e8b98f" />
                  <ellipse cx="0" cy="6" rx="20" ry="24" fill="#e8b98f" />
                  <path
                    d="M4 -16c14 4 18 18 16 34c-4 6 -10 10 -16 12c8 -14 8 -30 0 -46z"
                    fill="#000"
                    opacity=".08"
                  />
                  <path
                    d="M-21 4c-2 -20 8 -30 21 -30s23 10 21 30c-6 -12 -20 -16 -34 -10c-4 2 -6 6 -8 10z"
                    fill="#6b4a2e"
                  />
                </g>
              </g>
              <g opacity="0.45">
                <g transform="translate(318 214) scale(.3)">
                  <path d="M-24 2c-4 40 -2 58 -8 70h64c-6 -12 -4 -30 -8 -70z" fill="#1d1512" />
                  <path d="M-56 130C-56 58 -40 38 0 38S56 58 56 130Z" fill="#3a3a3d" />
                  <path d="M0 38C40 38 56 58 56 130H18C22 78 14 50 0 38Z" fill="#000" opacity=".18" />
                  <path d="M-14 36L0 60L14 36Z" fill="#F5F0EB" />
                  <rect x="-9" y="20" width="18" height="22" rx="7" fill="#c68b5f" />
                  <path d="M-9 32h18v6c-6 4 -12 4 -18 0z" fill="#000" opacity=".15" />
                  <ellipse cx="-20" cy="8" rx="4" ry="6" fill="#c68b5f" />
                  <ellipse cx="20" cy="8" rx="4" ry="6" fill="#c68b5f" />
                  <ellipse cx="0" cy="6" rx="20" ry="24" fill="#c68b5f" />
                  <path
                    d="M4 -16c14 4 18 18 16 34c-4 6 -10 10 -16 12c8 -14 8 -30 0 -46z"
                    fill="#000"
                    opacity=".08"
                  />
                  <path
                    d="M-22 10c-4 -26 6 -36 22 -36s26 10 22 36c-8 -20 -18 -22 -30 -20c-6 6 -10 12 -14 20z"
                    fill="#1d1512"
                  />
                </g>
              </g>
              <g opacity="0.45">
                <g transform="translate(300 70) scale(.3)">
                  <path d="M-56 130C-56 58 -40 38 0 38S56 58 56 130Z" fill="#3a3a3d" />
                  <path d="M0 38C40 38 56 58 56 130H18C22 78 14 50 0 38Z" fill="#000" opacity=".18" />
                  <path d="M-14 36L0 60L14 36Z" fill="#F5F0EB" />
                  <rect x="-9" y="20" width="18" height="22" rx="7" fill="#f1cfb0" />
                  <path d="M-9 32h18v6c-6 4 -12 4 -18 0z" fill="#000" opacity=".15" />
                  <ellipse cx="-20" cy="8" rx="4" ry="6" fill="#f1cfb0" />
                  <ellipse cx="20" cy="8" rx="4" ry="6" fill="#f1cfb0" />
                  <ellipse cx="0" cy="6" rx="20" ry="24" fill="#f1cfb0" />
                  <path
                    d="M4 -16c14 4 18 18 16 34c-4 6 -10 10 -16 12c8 -14 8 -30 0 -46z"
                    fill="#000"
                    opacity=".08"
                  />
                  <circle cx="0" cy="-24" r="9" fill="#3b2418" />
                  <path d="M-21 6c-2 -20 8 -28 21 -28s23 8 21 28c-8 -14 -34 -14 -42 0z" fill="#3b2418" />
                </g>
              </g>
              <g opacity="0.45">
                <g transform="translate(88 86) scale(.3)">
                  <path d="M-56 130C-56 58 -40 38 0 38S56 58 56 130Z" fill="#3a3a3d" />
                  <path d="M0 38C40 38 56 58 56 130H18C22 78 14 50 0 38Z" fill="#000" opacity=".18" />
                  <path d="M-14 36L0 60L14 36Z" fill="#F5F0EB" />
                  <rect x="-9" y="20" width="18" height="22" rx="7" fill="#8d5a3b" />
                  <path d="M-9 32h18v6c-6 4 -12 4 -18 0z" fill="#000" opacity=".15" />
                  <ellipse cx="-20" cy="8" rx="4" ry="6" fill="#8d5a3b" />
                  <ellipse cx="20" cy="8" rx="4" ry="6" fill="#8d5a3b" />
                  <ellipse cx="0" cy="6" rx="20" ry="24" fill="#8d5a3b" />
                  <path
                    d="M4 -16c14 4 18 18 16 34c-4 6 -10 10 -16 12c8 -14 8 -30 0 -46z"
                    fill="#000"
                    opacity=".08"
                  />
                  <path
                    d="M-21 4c-2 -20 8 -30 21 -30s23 10 21 30c-6 -12 -20 -16 -34 -10c-4 2 -6 6 -8 10z"
                    fill="#0f0f10"
                  />
                </g>
              </g>
              <g>
                <rect x="16" y="20" width="84" height="22" rx="11" fill="#F5F0EB" opacity=".92" />
                <text
                  x="58.0"
                  y="35"
                  textAnchor="middle"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#080808"
                >
                  Customers
                </text>
              </g>
              <g>
                <rect x="300" y="20" width="80" height="22" rx="11" fill="#F5F0EB" opacity=".92" />
                <text
                  x="340.0"
                  y="35"
                  textAnchor="middle"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#080808"
                >
                  Partners
                </text>
              </g>
              <g>
                <rect x="16" y="280" width="76" height="22" rx="11" fill="#F5F0EB" opacity=".92" />
                <text
                  x="54.0"
                  y="295"
                  textAnchor="middle"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#080808"
                >
                  Investors
                </text>
              </g>
              <g>
                <rect x="296" y="280" width="88" height="22" rx="11" fill="#F5F0EB" opacity=".92" />
                <text
                  x="340.0"
                  y="295"
                  textAnchor="middle"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#080808"
                >
                  Community
                </text>
              </g>
            </svg>
          </g>
          <g className="fm-set" data-set="c-attention">
            <svg
              className="scn fm-inner"
              x="600"
              y="96"
              width="900"
              height="720"
              viewBox="0 0 400 320"
              overflow="visible"
            >
              <path
                className="a-feed"
                d="M200 160L74 84"
                stroke="#ED1734"
                strokeWidth="2.5"
                strokeDasharray="4 10"
                opacity=".8"
              />
              <path
                className="a-feed"
                d="M200 160L326 84"
                stroke="#ED1734"
                strokeWidth="2.5"
                strokeDasharray="4 10"
                opacity=".8"
              />
              <path
                className="a-feed"
                d="M200 160L80 238"
                stroke="#ED1734"
                strokeWidth="2.5"
                strokeDasharray="4 10"
                opacity=".8"
              />
              <path
                className="a-feed"
                d="M200 160L322 238"
                stroke="#ED1734"
                strokeWidth="2.5"
                strokeDasharray="4 10"
                opacity=".8"
              />
              <circle
                className="a-ring"
                cx="200"
                cy="160"
                r="46"
                fill="none"
                stroke="#ED1734"
                strokeWidth="2"
              />
              <circle
                className="a-ring"
                cx="200"
                cy="160"
                r="46"
                fill="none"
                stroke="#ED1734"
                strokeWidth="2"
                style={{ animationDelay: '1.2s' }}
              />
              <rect x="176" y="128" width="48" height="62" rx="4" fill="#F5F0EB" />
              <rect x="182" y="134" width="36" height="10" fill="#ED1734" />
              <rect x="182" y="150" width="36" height="3.5" rx="1" fill="#8a8178" />
              <rect x="182" y="157" width="26" height="3.5" rx="1" fill="#8a8178" />
              <rect x="182" y="164" width="36" height="3.5" rx="1" fill="#8a8178" />
              <rect x="182" y="171" width="26" height="3.5" rx="1" fill="#8a8178" />
              <rect x="182" y="178" width="36" height="3.5" rx="1" fill="#8a8178" />
              <g className="a-bob" style={{ animationDelay: '0.0s' }}>
                <rect
                  x="54"
                  y="50"
                  width="40"
                  height="68"
                  rx="8"
                  fill="#0d0d0e"
                  stroke="#F5F0EB"
                  strokeOpacity=".5"
                  strokeWidth="2"
                />
                <rect x="60" y="60" width="28" height="30" rx="3" fill="#ED1734" />
                <rect x="60" y="96" width="22" height="4" rx="2" fill="#8a8178" />
              </g>
              <g className="a-bob" style={{ animationDelay: '0.4s' }}>
                <rect
                  x="288"
                  y="56"
                  width="76"
                  height="48"
                  rx="4"
                  fill="#0d0d0e"
                  stroke="#F5F0EB"
                  strokeOpacity=".5"
                  strokeWidth="2"
                />
                <rect x="296" y="64" width="34" height="22" fill="#ED1734" />
                <rect x="334" y="64" width="22" height="4" fill="#8a8178" />
                <rect x="334" y="72" width="18" height="4" fill="#8a8178" />
                <path d="M278 106h96l-6 8h-84z" fill="#9a958f" />
              </g>
              <g className="a-bob" style={{ animationDelay: '0.8s' }}>
                <rect x="48" y="200" width="64" height="76" rx="2" fill="#F5F0EB" />
                <rect x="54" y="206" width="52" height="9" fill="#080808" />
                <rect x="54" y="220" width="26" height="22" fill="#ED1734" />
                <rect x="84" y="220" width="22" height="3" fill="#8a8178" />
                <rect x="84" y="226" width="22" height="3" fill="#8a8178" />
                <rect x="84" y="232" width="22" height="3" fill="#8a8178" />
                <rect x="84" y="238" width="22" height="3" fill="#8a8178" />
                <rect x="54" y="248" width="52" height="3" fill="#8a8178" />
                <rect x="54" y="254" width="52" height="3" fill="#8a8178" />
                <rect x="54" y="260" width="52" height="3" fill="#8a8178" />
                <rect x="54" y="266" width="52" height="3" fill="#8a8178" />
              </g>
              <g className="a-bob" style={{ animationDelay: '1.2000000000000002s' }}>
                <rect
                  x="282"
                  y="208"
                  width="80"
                  height="52"
                  rx="4"
                  fill="#0d0d0e"
                  stroke="#F5F0EB"
                  strokeOpacity=".5"
                  strokeWidth="2"
                />
                <rect x="290" y="216" width="64" height="36" fill="#2a2a2e" />
                <path d="M316 226v16l14-8z" fill="#ED1734" />
                <path d="M310 260l-6 10M334 260l6 10" stroke="#F5F0EB" strokeOpacity=".5" strokeWidth="2" />
              </g>
              <g className="a-pop" style={{ animationDelay: '0.4s' }}>
                <circle cx="104" cy="48" r="12" fill="#F5F0EB" />
                <path d="M97 48q7-7 14 0q-7 7-14 0z" fill="none" stroke="#080808" strokeWidth="1.8" />
                <circle cx="104" cy="48" r="2.2" fill="#080808" />
              </g>
              <g className="a-pop" style={{ animationDelay: '0.9s' }}>
                <circle cx="296" cy="48" r="12" fill="#F5F0EB" />
                <path d="M289 48q7-7 14 0q-7 7-14 0z" fill="none" stroke="#080808" strokeWidth="1.8" />
                <circle cx="296" cy="48" r="2.2" fill="#080808" />
              </g>
              <g className="a-pop" style={{ animationDelay: '1.4s' }}>
                <circle cx="110" cy="202" r="12" fill="#F5F0EB" />
                <path d="M103 202q7-7 14 0q-7 7-14 0z" fill="none" stroke="#080808" strokeWidth="1.8" />
                <circle cx="110" cy="202" r="2.2" fill="#080808" />
              </g>
              <g className="a-pop" style={{ animationDelay: '1.9s' }}>
                <circle cx="292" cy="202" r="12" fill="#F5F0EB" />
                <path d="M285 202q7-7 14 0q-7 7-14 0z" fill="none" stroke="#080808" strokeWidth="1.8" />
                <circle cx="292" cy="202" r="2.2" fill="#080808" />
              </g>
            </svg>
          </g>
          <g className="fm-set" data-set="c-credibility">
            <svg
              className="scn fm-inner"
              x="600"
              y="96"
              width="900"
              height="720"
              viewBox="0 0 400 320"
              overflow="visible"
            >
              <ellipse cx="200" cy="270" rx="90" ry="10" fill="#000" opacity=".4" />
              <g transform="translate(200 120) scale(.95)">
                <path d="M-24 22c-4 40 -2 58 -8 70h64c-6 -12 -4 -30 -8 -70z" fill="#3b2418" />
                <path d="M-56 150C-56 78 -40 58 0 58S56 78 56 150Z" fill="#ED1734" />
                <path d="M0 58C40 58 56 78 56 150H18C22 98 14 70 0 58Z" fill="#000" opacity=".18" />
                <path d="M-14 56L0 80L14 56Z" fill="#F5F0EB" />
                <rect x="-9" y="40" width="18" height="22" rx="7" fill="#e8b98f" />
                <path d="M-9 52h18v6c-6 4 -12 4 -18 0z" fill="#000" opacity=".15" />
                <ellipse cx="-20" cy="28" rx="4" ry="6" fill="#e8b98f" />
                <ellipse cx="20" cy="28" rx="4" ry="6" fill="#e8b98f" />
                <ellipse cx="0" cy="26" rx="20" ry="24" fill="#e8b98f" />
                <path
                  d="M4 4c14 4 18 18 16 34c-4 6 -10 10 -16 12c8 -14 8 -30 0 -46z"
                  fill="#000"
                  opacity=".08"
                />
                <path
                  d="M-22 30c-4 -26 6 -36 22 -36s26 10 22 36c-8 -20 -18 -22 -30 -20c-6 6 -10 12 -14 20z"
                  fill="#3b2418"
                />
              </g>
              <g className="a-pop" style={{ animationDelay: '0s' }}>
                <rect x="18" y="40" width="140" height="58" rx="12" fill="#F5F0EB" />
                <path d="M60 98l6 14 8-14z" fill="#F5F0EB" />
                <text x="30" y="70" fontFamily="Georgia, serif" fontSize="30" fill="#ED1734">
                  “
                </text>
                <rect x="50" y="54" width="94" height="5" rx="2" fill="#080808" opacity=".75" />
                <rect x="50" y="65" width="80" height="5" rx="2" fill="#080808" opacity=".5" />
                <text
                  x="50"
                  y="87"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10"
                  fontWeight="700"
                  fill="#ED1734"
                >
                  An editor
                </text>
              </g>
              <g className="a-pop" style={{ animationDelay: '0.5s' }}>
                <rect x="246" y="30" width="136" height="58" rx="12" fill="#F5F0EB" />
                <path d="M300 88l-6 14 8-14z" fill="#F5F0EB" />
                <text x="258" y="60" fontFamily="Georgia, serif" fontSize="30" fill="#ED1734">
                  “
                </text>
                <rect x="278" y="44" width="90" height="5" rx="2" fill="#080808" opacity=".75" />
                <rect x="278" y="55" width="76" height="5" rx="2" fill="#080808" opacity=".5" />
                <text
                  x="278"
                  y="77"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10"
                  fontWeight="700"
                  fill="#ED1734"
                >
                  An industry expert
                </text>
              </g>
              <g className="a-pop" style={{ animationDelay: '1.0s' }}>
                <rect x="258" y="150" width="128" height="58" rx="12" fill="#F5F0EB" />
                <path d="M290 208l-14 14 8-14z" fill="#F5F0EB" />
                <text x="270" y="180" fontFamily="Georgia, serif" fontSize="30" fill="#ED1734">
                  “
                </text>
                <rect x="290" y="164" width="82" height="5" rx="2" fill="#080808" opacity=".75" />
                <rect x="290" y="175" width="68" height="5" rx="2" fill="#080808" opacity=".5" />
                <text
                  x="290"
                  y="197"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10"
                  fontWeight="700"
                  fill="#ED1734"
                >
                  A customer
                </text>
              </g>
              <path
                className="a-pop"
                d="M160 286l4 9 10 1-7.5 7 2 10-8.5-5-8.5 5 2-10-7.5-7 10-1z"
                fill="#ED1734"
                style={{ animationDelay: '1.6s' }}
              />
              <path
                className="a-pop"
                d="M180 286l4 9 10 1-7.5 7 2 10-8.5-5-8.5 5 2-10-7.5-7 10-1z"
                fill="#ED1734"
                style={{ animationDelay: '1.75s' }}
              />
              <path
                className="a-pop"
                d="M200 286l4 9 10 1-7.5 7 2 10-8.5-5-8.5 5 2-10-7.5-7 10-1z"
                fill="#ED1734"
                style={{ animationDelay: '1.9000000000000001s' }}
              />
              <path
                className="a-pop"
                d="M220 286l4 9 10 1-7.5 7 2 10-8.5-5-8.5 5 2-10-7.5-7 10-1z"
                fill="#ED1734"
                style={{ animationDelay: '2.05s' }}
              />
              <path
                className="a-pop"
                d="M240 286l4 9 10 1-7.5 7 2 10-8.5-5-8.5 5 2-10-7.5-7 10-1z"
                fill="#ED1734"
                style={{ animationDelay: '2.2s' }}
              />
            </svg>
          </g>
          <g className="fm-set" data-set="c-trust">
            <svg
              className="scn fm-inner"
              x="600"
              y="96"
              width="900"
              height="720"
              viewBox="0 0 400 320"
              overflow="visible"
            >
              <g>
                <rect x="46" y="58" width="92" height="132" rx="8" fill="#F5F0EB" />
                <text
                  x="92"
                  y="78"
                  textAnchor="middle"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10"
                  fontWeight="700"
                  fill="#8a8178"
                >
                  Website
                </text>
                <rect x="58" y="88" width="68" height="40" rx="4" fill="#ED1734" />
                <g fill="none" stroke="#F5F0EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="77" y="97" width="30" height="22" rx="2.5" />
                  <path d="M77 103H107" />
                  <path d="M83 109H101M83 114H95" opacity=".8" />
                </g>
                <circle cx="80.5" cy="100" r="1" fill="#F5F0EB" />
                <circle cx="84" cy="100" r="1" fill="#F5F0EB" />
                <rect x="58" y="138" width="68" height="6" rx="2" fill="#080808" />
                <rect x="58" y="150" width="50" height="5" rx="2" fill="#8a8178" />
                <rect x="58" y="161" width="58" height="5" rx="2" fill="#8a8178" />
                <g className="a-pop" style={{ animationDelay: '0.4s' }}>
                  <circle cx="130" cy="62" r="13" fill="#1f9d55" />
                  <path
                    d="M124 62l4.5 4.5 8-9"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </g>
              <g>
                <rect x="156" y="58" width="92" height="132" rx="8" fill="#F5F0EB" />
                <text
                  x="202"
                  y="78"
                  textAnchor="middle"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10"
                  fontWeight="700"
                  fill="#8a8178"
                >
                  Social
                </text>
                <rect x="168" y="88" width="68" height="40" rx="4" fill="#ED1734" />
                <g stroke="#F5F0EB" strokeWidth="2" strokeLinecap="round">
                  <path d="M194 108L210 99M194 108L210 117" />
                </g>
                <g fill="#F5F0EB">
                  <circle cx="194" cy="108" r="4" />
                  <circle cx="210" cy="99" r="4" />
                  <circle cx="210" cy="117" r="4" />
                </g>
                <rect x="168" y="138" width="68" height="6" rx="2" fill="#080808" />
                <rect x="168" y="150" width="50" height="5" rx="2" fill="#8a8178" />
                <rect x="168" y="161" width="58" height="5" rx="2" fill="#8a8178" />
                <g className="a-pop" style={{ animationDelay: '0.8500000000000001s' }}>
                  <circle cx="240" cy="62" r="13" fill="#1f9d55" />
                  <path
                    d="M234 62l4.5 4.5 8-9"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </g>
              <g>
                <rect x="266" y="58" width="92" height="132" rx="8" fill="#F5F0EB" />
                <text
                  x="312"
                  y="78"
                  textAnchor="middle"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10"
                  fontWeight="700"
                  fill="#8a8178"
                >
                  Press
                </text>
                <rect x="278" y="88" width="68" height="40" rx="4" fill="#ED1734" />
                <g fill="none" stroke="#F5F0EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="297" y="97" width="30" height="22" rx="2.5" />
                  <path d="M313 102H322M313 106.5H322M302 113H322" />
                </g>
                <rect x="302" y="101.5" width="8" height="7" rx="1" fill="#F5F0EB" />
                <rect x="278" y="138" width="68" height="6" rx="2" fill="#080808" />
                <rect x="278" y="150" width="50" height="5" rx="2" fill="#8a8178" />
                <rect x="278" y="161" width="58" height="5" rx="2" fill="#8a8178" />
                <g className="a-pop" style={{ animationDelay: '1.3s' }}>
                  <circle cx="350" cy="62" r="13" fill="#1f9d55" />
                  <path
                    d="M344 62l4.5 4.5 8-9"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
              </g>
              <path
                d="M92 124H156M202 124H266"
                stroke="#ED1734"
                strokeWidth="2"
                strokeDasharray="4 5"
                className="a-feed"
              />
              <text
                x="46"
                y="232"
                fontFamily="Inter, Arial, sans-serif"
                fontSize="11"
                fontWeight="800"
                letterSpacing="2"
                fill="#F5F0EB"
                opacity=".8"
              >
                TRUST
              </text>
              <rect x="46" y="242" width="312" height="12" rx="6" fill="#F5F0EB" opacity=".12" />
              <rect className="a-progress" x="46" y="242" width="312" height="12" rx="6" fill="#ED1734" />
            </svg>
          </g>
          <g className="fm-set" data-set="c-growth">
            <svg
              className="scn fm-inner"
              x="600"
              y="96"
              width="900"
              height="720"
              viewBox="0 0 400 320"
              overflow="visible"
            >
              <rect x="28" y="40" width="190" height="236" rx="12" fill="#F5F0EB" />
              <rect x="28" y="40" width="190" height="34" rx="12" fill="#e9e2d9" />
              <rect x="28" y="62" width="190" height="12" fill="#e9e2d9" />
              <text
                x="44"
                y="62"
                fontFamily="Inter, Arial, sans-serif"
                fontSize="12"
                fontWeight="800"
                fill="#080808"
              >
                Inbox
              </text>
              <circle cx="196" cy="57" r="9" fill="#ED1734" />
              <text
                x="196"
                y="61"
                textAnchor="middle"
                fontFamily="Inter, Arial, sans-serif"
                fontSize="10"
                fontWeight="800"
                fill="#F5F0EB"
              >
                3
              </text>
              <g className="a-slidein" style={{ animationDelay: '0.0s' }}>
                <rect x="38" y="86" width="170" height="48" rx="8" fill="#fff" stroke="#e2dad0" />
                <circle cx="58" cy="110" r="11" fill="#1f9d55" />
                <text
                  x="76"
                  y="106"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#080808"
                >
                  New enquiry
                </text>
                <rect x="76" y="113" width="100" height="4" rx="2" fill="#8a8178" opacity=".7" />
              </g>
              <g className="a-slidein" style={{ animationDelay: '0.7s' }}>
                <rect x="38" y="144" width="170" height="48" rx="8" fill="#fff" stroke="#e2dad0" />
                <circle cx="58" cy="168" r="11" fill="#ED1734" />
                <text
                  x="76"
                  y="164"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#080808"
                >
                  Partnership proposal
                </text>
                <rect x="76" y="171" width="100" height="4" rx="2" fill="#8a8178" opacity=".7" />
              </g>
              <g className="a-slidein" style={{ animationDelay: '1.4s' }}>
                <rect x="38" y="202" width="170" height="48" rx="8" fill="#fff" stroke="#e2dad0" />
                <circle cx="58" cy="226" r="11" fill="#c68b5f" />
                <text
                  x="76"
                  y="222"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="#080808"
                >
                  Interview request
                </text>
                <rect x="76" y="229" width="100" height="4" rx="2" fill="#8a8178" opacity=".7" />
              </g>
              <rect
                x="234"
                y="60"
                width="140"
                height="190"
                rx="12"
                fill="#121417"
                stroke="#F5F0EB"
                strokeOpacity=".14"
              />
              <path d="M248 90H362" stroke="#F5F0EB" strokeOpacity=".08" />
              <path d="M248 126H362" stroke="#F5F0EB" strokeOpacity=".08" />
              <path d="M248 162H362" stroke="#F5F0EB" strokeOpacity=".08" />
              <path d="M248 198H362" stroke="#F5F0EB" strokeOpacity=".08" />
              <path d="M248 234H362" stroke="#F5F0EB" strokeOpacity=".08" />
              <path
                className="a-draw"
                pathLength="1"
                d="M250 226L282 204L306 212L334 166L360 116"
                fill="none"
                stroke="#ED1734"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M348 114h14v14"
                fill="none"
                stroke="#ED1734"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x="248"
                y="82"
                fontFamily="Inter, Arial, sans-serif"
                fontSize="10"
                fontWeight="800"
                letterSpacing="1.5"
                fill="#F5F0EB"
                opacity=".7"
              >
                OPPORTUNITIES
              </text>
            </svg>
          </g>
          <g className="fm-set" data-set="c-reputation">
            <svg
              className="scn fm-inner"
              x="600"
              y="96"
              width="900"
              height="720"
              viewBox="0 0 400 320"
              overflow="visible"
            >
              <rect
                x="40"
                y="40"
                width="320"
                height="262"
                rx="14"
                fill="#161618"
                stroke="#F5F0EB"
                strokeOpacity=".14"
              />
              <rect x="64" y="62" width="272" height="34" rx="17" fill="#F5F0EB" />
              <circle cx="86" cy="79" r="7" fill="none" stroke="#080808" strokeWidth="2.6" />
              <path d="M91 84l6 6" stroke="#080808" strokeWidth="2.6" strokeLinecap="round" />
              <text
                x="106"
                y="84"
                fontFamily="Inter, Arial, sans-serif"
                fontSize="14"
                fontWeight="600"
                fill="#080808"
              >
                Maya, founder
              </text>
              <g className="fm-res">
                <rect x="64" y="118" width="272" height="22" rx="6" fill="#F5F0EB" opacity=".06" />
                <g transform="translate(70 119) scale(.83)">
                  <path
                    d="M3 5h14v14H3zM17 9h4v8a2 2 0 0 1-2 2M6 9h8M6 13h8"
                    fill="none"
                    stroke="#ED1734"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <text
                  x="96"
                  y="133"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="#F5F0EB"
                >
                  News coverage
                </text>
                <rect x="230" y="126" width="90" height="5" rx="2" fill="#8a8178" opacity=".7" />
              </g>
              <g className="fm-res">
                <rect x="64" y="146" width="272" height="22" rx="6" fill="#F5F0EB" opacity=".06" />
                <g transform="translate(70 147) scale(.83)">
                  <path
                    d="M4 6h16v10H8l-4 4z"
                    fill="none"
                    stroke="#ED1734"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <text
                  x="96"
                  y="161"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="#F5F0EB"
                >
                  Expert opinion
                </text>
                <rect x="230" y="154" width="74" height="5" rx="2" fill="#8a8178" opacity=".7" />
              </g>
              <g className="fm-res">
                <rect x="64" y="174" width="272" height="22" rx="6" fill="#F5F0EB" opacity=".06" />
                <g transform="translate(70 175) scale(.83)">
                  <path
                    d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 12a6 6 0 0 0 12 0M12 18v3"
                    fill="none"
                    stroke="#ED1734"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <text
                  x="96"
                  y="189"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="#F5F0EB"
                >
                  Interview
                </text>
                <rect x="230" y="182" width="58" height="5" rx="2" fill="#8a8178" opacity=".7" />
              </g>
              <g className="fm-res">
                <rect x="64" y="202" width="272" height="22" rx="6" fill="#F5F0EB" opacity=".06" />
                <g transform="translate(70 203) scale(.83)">
                  <path
                    d="M8 4h8v5a4 4 0 0 1-8 0zM12 13v5M8 21h8"
                    fill="none"
                    stroke="#ED1734"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <text
                  x="96"
                  y="217"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="#F5F0EB"
                >
                  Industry recognition
                </text>
                <rect x="230" y="210" width="90" height="5" rx="2" fill="#8a8178" opacity=".7" />
              </g>
              <g className="fm-res">
                <rect x="64" y="230" width="272" height="22" rx="6" fill="#F5F0EB" opacity=".06" />
                <g transform="translate(70 231) scale(.83)">
                  <path
                    d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"
                    fill="none"
                    stroke="#ED1734"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <text
                  x="96"
                  y="245"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="#F5F0EB"
                >
                  Customer reviews
                </text>
                <rect x="230" y="238" width="74" height="5" rx="2" fill="#8a8178" opacity=".7" />
              </g>
              <g className="fm-res">
                <rect x="64" y="258" width="272" height="22" rx="6" fill="#F5F0EB" opacity=".06" />
                <g transform="translate(70 259) scale(.83)">
                  <path
                    d="M4 20v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"
                    fill="none"
                    stroke="#ED1734"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <text
                  x="96"
                  y="273"
                  fontFamily="Inter, Arial, sans-serif"
                  fontSize="12"
                  fontWeight="600"
                  fill="#F5F0EB"
                >
                  Community voice
                </text>
                <rect x="230" y="266" width="58" height="5" rx="2" fill="#8a8178" opacity=".7" />
              </g>
            </svg>
          </g>
        </g>
        <path className="fm-spot" d="M262 -20H398L590 812H70z" fill="url(#fmSpot)" opacity=".25" />
        <ellipse className="fm-pool" cx="330" cy="808" rx="250" ry="38" fill="url(#fmPool)" opacity=".3" />
        <g transform="translate(330 800)">
          <g className="fm-char">
            <ellipse className="fm-shadow" cx="6" cy="8" rx="96" ry="15" fill="#000" opacity=".5" />
            <g className="fm-body">
              <g transform="translate(0 -494)">
                <g className="fm-hairB">
                  <path
                    d="M-62 40C-66 -14 -34 -38 0 -38C36 -38 66 -14 62 40L72 120C76 134 64 142 50 140C30 132 -30 132 -50 140C-64 142 -74 134 -70 120Z"
                    fill="#2b1912"
                  />
                  <path
                    d="M50 40C56 76 60 100 66 124"
                    fill="none"
                    stroke="#4a2c1f"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity=".6"
                  />
                </g>
              </g>
              <g transform="translate(-70 -376)">
                <g className="fm-armL">
                  <rect
                    x="-15"
                    y="-6"
                    width="30"
                    height="102"
                    rx="15"
                    fill="#ED1734"
                    stroke="#a80d22"
                    strokeWidth="2"
                  />
                  <g transform="translate(0 90)">
                    <g className="fm-foreL">
                      <rect
                        x="-13"
                        y="-8"
                        width="26"
                        height="70"
                        rx="13"
                        fill="#ED1734"
                        stroke="#a80d22"
                        strokeWidth="2"
                      />
                      <rect x="-13" y="54" width="26" height="9" rx="3" fill="#F5F0EB" />
                      <path
                        d="M-12 66c0-5 4-8 12-8s12 3 12 8v16c0 9-5 15-12 15s-12-6-12-15z"
                        fill="#e7b48c"
                      />
                      <ellipse cx="11" cy="76" rx="5" ry="9" transform="rotate(20 11 76)" fill="#e7b48c" />
                      <path
                        d="M-6 88v5M0 89v5M6 88v5"
                        stroke="#c98f68"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        opacity=".6"
                      />
                    </g>
                  </g>
                </g>
              </g>
              <g transform="translate(-22 -212)">
                <g className="fm-legL">
                  <path d="M-18 0h36l-5 188h-26z" fill="#1f2430" />
                  <path d="M-17 4h8l-2 182h-4z" fill="#151821" opacity=".6" />
                  <rect x="-11" y="184" width="22" height="10" fill="#c98f68" />
                  <path d="M-15 192h24c14 0 26 6 28 16v4h-54v-8c0-7 1-12 2-12z" fill="#ffffff" />
                  <path d="M-17 209h55v6h-55z" fill="#d9d2ca" />
                  <path d="M-6 196l10 0M-4 201l10 0" stroke="#d9d2ca" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>
              <g transform="translate(22 -212)">
                <g className="fm-legR">
                  <path d="M-18 0h36l-5 188h-26z" fill="#1f2430" />
                  <path d="M4 4h13l-3 182h-9z" fill="#151821" />
                  <rect x="-11" y="184" width="22" height="10" fill="#c98f68" />
                  <path d="M-15 192h24c14 0 26 6 28 16v4h-54v-8c0-7 1-12 2-12z" fill="#ffffff" />
                  <path d="M-17 209h55v6h-55z" fill="#d9d2ca" />
                  <path d="M-6 196l10 0M-4 201l10 0" stroke="#d9d2ca" strokeWidth="2" strokeLinecap="round" />
                </g>
              </g>
              <path d="M-44 -216H44V-196H-44z" fill="#1f2430" />
              <path
                d="M-50 -394H50Q72 -392 72 -368L60 -282L64 -196H-64L-60 -282L-72 -368Q-72 -392 -50 -394Z"
                fill="#ED1734"
              />
              <path
                d="M30 -394H50Q72 -392 72 -368L60 -282L64 -196H40C46 -260 44 -330 30 -394Z"
                fill="#b70f27"
                opacity=".45"
              />
              <path d="M-26 -392L0 -296L26 -392Z" fill="#F5F0EB" />
              <path d="M-15 -392Q0 -380 15 -392" fill="none" stroke="#d8cfc4" strokeWidth="3" />
              <path d="M-28 -392L0 -296L-12 -296L-40 -352L-24 -360Z" fill="#ff4a61" />
              <path d="M28 -392L0 -296L12 -296L40 -352L24 -360Z" fill="#b70f27" />
              <circle cx="0" cy="-276" r="4.5" fill="#b70f27" />
              <circle cx="0" cy="-246" r="4.5" fill="#b70f27" />
              <path d="M-50 -236h24M26 -236h24" stroke="#b70f27" strokeWidth="3" strokeLinecap="round" />
              <g transform="translate(0 -398)">
                <g className="fm-head">
                  <rect x="-12" y="-14" width="24" height="26" rx="6" fill="#c98f68" />
                  <ellipse cx="-49" cy="-60" rx="9" ry="12" fill="#e7b48c" />
                  <ellipse cx="49" cy="-60" rx="9" ry="12" fill="#e7b48c" />
                  <circle cx="-50" cy="-44" r="4" fill="#e2b04a" />
                  <circle cx="50" cy="-44" r="4" fill="#e2b04a" />
                  <path
                    d="M-47 -66C-47 -102 -26 -120 0 -120S47 -102 47 -66C47 -30 26 -6 0 -6S-47 -30 -47 -66Z"
                    fill="#e7b48c"
                  />
                  <path
                    d="M26 -110C44 -96 50 -70 44 -48C38 -26 22 -12 4 -7C26 -22 36 -60 26 -110Z"
                    fill="#c98f68"
                    opacity=".35"
                  />
                  <circle cx="-29" cy="-44" r="9" fill="#ED1734" opacity=".16" />
                  <circle cx="29" cy="-44" r="9" fill="#ED1734" opacity=".16" />
                  <g className="fm-eyes">
                    <ellipse cx="-18" cy="-60" rx="6.5" ry="8.5" fill="#1a120e" />
                    <ellipse cx="18" cy="-60" rx="6.5" ry="8.5" fill="#1a120e" />
                    <circle cx="-15.5" cy="-63" r="2.4" fill="#fff" />
                    <circle cx="20.5" cy="-63" r="2.4" fill="#fff" />
                    <path
                      d="M-24 -64l-4 -1.5M24 -64l4 -1.5"
                      stroke="#1a120e"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </g>
                  <g transform="translate(-18 -78)">
                    <g className="fm-browL">
                      <path
                        d="M-10 2q10-7 20-2"
                        fill="none"
                        stroke="#2b1912"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                  <g transform="translate(18 -78)">
                    <g className="fm-browR">
                      <path
                        d="M-10 0q10-5 20 2"
                        fill="none"
                        stroke="#2b1912"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                    </g>
                  </g>
                  <path
                    d="M-1 -52q5 7-3 9"
                    fill="none"
                    stroke="#c98f68"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <g className="fm-m-worry" opacity="0">
                    <path
                      d="M-10 -28q10-6 20 0"
                      fill="none"
                      stroke="#1a120e"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </g>
                  <g className="fm-m-smile">
                    <path
                      d="M-14 -33q14 13 28 0"
                      fill="none"
                      stroke="#1a120e"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </g>
                  <g className="fm-m-grin" opacity="0">
                    <path d="M-17 -35h34q-2 20-17 20t-17-20z" fill="#7a1e24" />
                    <path d="M-14 -35h28q-1 5-14 5t-14-5z" fill="#fff" />
                    <path d="M-8 -20q8 -5 16 0" fill="#e0606c" />
                  </g>
                  <path
                    d="M-50 -64C-58 -110 -26 -130 6 -128C40 -126 60 -104 54 -66C48 -88 34 -100 14 -104C2 -88 -24 -74 -50 -64Z"
                    fill="#2b1912"
                  />
                  <path
                    d="M-30 -110C-14 -122 18 -124 38 -108"
                    fill="none"
                    stroke="#4a2c1f"
                    strokeWidth="5"
                    strokeLinecap="round"
                    opacity=".7"
                  />
                </g>
              </g>
              <g transform="translate(70 -376)">
                <g className="fm-armR">
                  <rect
                    x="-15"
                    y="-6"
                    width="30"
                    height="102"
                    rx="15"
                    fill="#ED1734"
                    stroke="#a80d22"
                    strokeWidth="2"
                  />
                  <rect x="1" y="-2" width="14" height="96" rx="7" fill="#b70f27" opacity=".55" />
                  <g transform="translate(0 90)">
                    <g className="fm-foreR">
                      <rect
                        x="-13"
                        y="-8"
                        width="26"
                        height="70"
                        rx="13"
                        fill="#ED1734"
                        stroke="#a80d22"
                        strokeWidth="2"
                      />
                      <rect x="0" y="-6" width="13" height="66" rx="6.5" fill="#b70f27" opacity=".5" />
                      <rect x="-13" y="54" width="26" height="9" rx="3" fill="#F5F0EB" />
                      <path
                        d="M-12 66c0-5 4-8 12-8s12 3 12 8v16c0 9-5 15-12 15s-12-6-12-15z"
                        fill="#e7b48c"
                      />
                      <ellipse cx="-11" cy="76" rx="5" ry="9" transform="rotate(-20 -11 76)" fill="#e7b48c" />
                      <path
                        d="M-6 88v5M0 89v5M6 88v5"
                        stroke="#c98f68"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        opacity=".6"
                      />
                      <g className="fm-phone" opacity="0">
                        <g transform="translate(0 80) rotate(-150)">
                          <rect
                            x="-19"
                            y="-34"
                            width="38"
                            height="66"
                            rx="7"
                            fill="#101114"
                            stroke="#3a3b40"
                            strokeWidth="2"
                          />
                          <rect x="-15" y="-28" width="30" height="52" rx="3" fill="#24262b" />
                          <g className="fm-ph-empty">
                            <rect x="-11" y="-22" width="22" height="6" rx="3" fill="#F5F0EB" />
                            <text
                              x="0"
                              y="6"
                              textAnchor="middle"
                              fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                              fontSize="16"
                              fill="#F5F0EB"
                              opacity=".55"
                            >
                              0
                            </text>
                            <rect x="-8" y="12" width="16" height="3" rx="1.5" fill="#F5F0EB" opacity=".25" />
                          </g>
                          <g className="fm-ph-full" opacity="0">
                            <rect x="-11" y="-22" width="22" height="6" rx="3" fill="#F5F0EB" />
                            <rect x="-11" y="-12" width="22" height="6" rx="2" fill="#ED1734" opacity="1" />
                            <rect x="-11" y="-3" width="22" height="6" rx="2" fill="#F5F0EB" opacity="0.7" />
                            <rect x="-11" y="6" width="22" height="6" rx="2" fill="#F5F0EB" opacity="0.7" />
                            <rect x="-11" y="15" width="22" height="6" rx="2" fill="#F5F0EB" opacity="0.7" />
                          </g>
                          <rect x="-15" y="-28" width="30" height="52" rx="3" fill="url(#fmPhoneGlare)" />
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>
            <g className="fm-bubble" opacity="0">
              <path
                d="M44 -720h156a26 26 0 0 1 26 26v64a26 26 0 0 1-26 26H104l-32 28 6-28H44a26 26 0 0 1-26-26v-64a26 26 0 0 1 26-26z"
                fill="#F5F0EB"
              />
              <g className="fm-bubble-q">
                <text
                  x="122"
                  y="-636"
                  textAnchor="middle"
                  fontFamily="Bebas Neue, Arial Narrow, sans-serif"
                  fontSize="82"
                  fill="#1a120e"
                >
                  ?
                </text>
              </g>
              <g className="fm-bubble-idea" opacity="0">
                <path d="M122 -700a27 27 0 0 0-17 48v10h34v-10a27 27 0 0 0-17-48z" fill="#ED1734" />
                <rect x="107" y="-636" width="30" height="7" rx="3" fill="#1a120e" />
                <path
                  d="M122 -716v-8M92 -704l-6-6M152 -704l6-6"
                  stroke="#ED1734"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </g>
            </g>
          </g>
        </g>
        <g className="fm-card" opacity="0">
          <rect x="-30" y="-38" width="60" height="76" rx="5" fill="#F5F0EB" />
          <rect x="-22" y="-30" width="44" height="12" fill="#ED1734" />
          <rect x="-22" y="-12" width="44" height="4" rx="2" fill="#8a8178" />
          <rect x="-22" y="-3" width="32" height="4" rx="2" fill="#8a8178" />
          <rect x="-22" y="6" width="44" height="4" rx="2" fill="#8a8178" />
          <rect x="-22" y="15" width="32" height="4" rx="2" fill="#8a8178" />
          <rect x="-22" y="24" width="44" height="4" rx="2" fill="#8a8178" />
        </g>
        <g className="fm-confetti">
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ED1734"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#fff"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#d9a441"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ff6b81"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-7.5"
            y="-7.5"
            width="15"
            height="15"
            rx="7.5"
            fill="#F5F0EB"
            opacity="0"
          />
          <rect
            className="fm-conf"
            x="-12.0"
            y="-6.0"
            width="24"
            height="12"
            rx="3"
            fill="#ED1734"
            opacity="0"
          />
        </g>
      </g>
      <g className="fm-meter">
        <text
          x="1196"
          y="70"
          fontFamily="Inter, sans-serif"
          fontSize="20"
          fontWeight="700"
          letterSpacing="2"
          fill="#7a0c1e"
          opacity=".8"
        >
          REPUTATION
        </text>
        <rect x="1196" y="84" width="300" height="10" rx="5" fill="#7a0c1e" opacity=".15" />
        <rect className="fm-meter-fill" x="1196" y="84" width="300" height="10" rx="5" fill="#ED1734" />
      </g>
    </svg>
  );
}

export default memo(FilmScene);
