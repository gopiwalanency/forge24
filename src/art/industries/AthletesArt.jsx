export default function AthletesArt() {
  return (
    <svg
      viewBox="0 0 400 320"
      className="scn"
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      <path
        className="a-lane"
        d="M-40 250C120 190 280 190 440 250"
        fill="none"
        stroke="#F5F0EB"
        strokeOpacity=".25"
        strokeWidth="2"
        strokeDasharray="18 14"
        style={{ animationDelay: '0.0s' }}
      />
      <path
        className="a-lane"
        d="M-40 272C120 212 280 212 440 272"
        fill="none"
        stroke="#F5F0EB"
        strokeOpacity=".25"
        strokeWidth="2"
        strokeDasharray="18 14"
        style={{ animationDelay: '0.1s' }}
      />
      <path
        className="a-lane"
        d="M-40 294C120 234 280 234 440 294"
        fill="none"
        stroke="#F5F0EB"
        strokeOpacity=".25"
        strokeWidth="2"
        strokeDasharray="18 14"
        style={{ animationDelay: '0.2s' }}
      />
      <circle cx="316" cy="86" r="34" fill="none" stroke="#F5F0EB" strokeWidth="4" />
      <path d="M308 46h16M316 46v6" stroke="#F5F0EB" strokeWidth="4" />
      <path
        className="a-spin"
        d="M316 86V62"
        stroke="#ED1734"
        strokeWidth="4"
        strokeLinecap="round"
        style={{ transformBox: 'view-box', transformOrigin: '316px 86px' }}
      />
      <circle cx="316" cy="86" r="4" fill="#ED1734" />
      <path
        d="M170.192 141.624c-4 49.68 -2.484 72.036 -9.936 86.94h79.488c-7.452 -14.904 -4.968 -37.26 -9.936 -86.94z"
        fill="#3b2418"
      />
      <path
        d="M130.448 300.6C130.448 211.17600000000002 150.32 186.336 200 186.336S269.552 211.17600000000002 269.552 300.6Z"
        fill="#ED1734"
      />
      <path
        d="M200 186.336C249.68 186.336 269.552 211.17600000000002 269.552 300.6H222.356C227.324 236.01600000000002 217.388 201.24 200 186.336Z"
        fill="#000"
        opacity=".18"
      />
      <rect
        x="188.822"
        y="163.98"
        width="22.356"
        height="27.323999999999998"
        rx="8.693999999999999"
        fill="#f1cfb0"
      />
      <path
        d="M188.822 178.884h22.356v7.452c-7.452 4.968 -14.904 4.968 -22.356 0z"
        fill="#000"
        opacity=".15"
      />
      <ellipse cx="175.16" cy="149.076" rx="4.968" ry="7.452" fill="#f1cfb0" />
      <ellipse cx="224.84" cy="149.076" rx="4.968" ry="7.452" fill="#f1cfb0" />
      <ellipse cx="200" cy="146.59199999999998" rx="24.84" ry="29.808" fill="#f1cfb0" />
      <path
        d="M204.968 119.26799999999999c17.387999999999998 4.968 22.356 22.356 19.872 42.228c-4.968 7.452 -12.42 12.42 -19.872 14.904c9.936 -17.387999999999998 9.936 -37.26 0 -57.132z"
        fill="#000"
        opacity=".08"
      />
      <path
        d="M172.676 151.55999999999997c-4.968 -32.292 7.452 -44.712 27.323999999999998 -44.712s32.292 12.42 27.323999999999998 44.712c-9.936 -24.84 -22.356 -27.323999999999998 -37.26 -24.84c-7.452 7.452 -12.42 14.904 -17.387999999999998 24.84z"
        fill="#3b2418"
      />
      <path d="M172 128h56" stroke="#ED1734" strokeWidth="9" />
      <g className="a-swing" style={{ transformBox: 'view-box', transformOrigin: '96px 70px' }}>
        <path d="M84 70l12 40 12-40" fill="none" stroke="#ED1734" strokeWidth="6" />
        <circle cx="96" cy="124" r="18" fill="#F5F0EB" />
        <circle cx="96" cy="124" r="10" fill="#ED1734" />
      </g>
    </svg>
  );
}
