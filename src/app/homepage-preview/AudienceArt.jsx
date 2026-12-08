// DOM text supplies the meaning; these drawings are intentionally decorative.
export default function AudienceArt({variant}){
  const palette={paper:'#fffef9',ink:'#254b3d',light:'#d7e7d9',green:'#15803d',edge:'#aec8b3'};
  return <svg viewBox="0 0 144 100" aria-hidden="true" focusable="false">
    <g stroke={palette.edge} strokeWidth="1.2">
      <path d="M16 82h111M28 89h83" strokeDasharray="2 5" fill="none"/>
      <rect x="52" y="16" width="65" height="65" rx="8" transform="rotate(9 84 48)" fill={palette.light}/>
      <rect x="28" y="11" width="76" height="71" rx="8" fill={palette.paper}/>
    </g>
    {variant===0&&<>
      <path d="m43 36 14-8 14 8-14 8-14-8Zm3 4v9c6 5 15 5 22 0v-9" fill="none" stroke={palette.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M77 33h13m-13 7h9M43 62h43M43 70h34" stroke={palette.edge} strokeWidth="2.3" strokeLinecap="round"/>
    </>}
    {variant===1&&<>
      <rect x="42" y="30" width="28" height="20" rx="3" fill={palette.light} stroke={palette.green} strokeWidth="1.6"/>
      <path d="M51 30v-4h10v4M43 38h26m-16 0v3h6v-3" stroke={palette.green} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>
      <path d="M78 34h12m-12 7h8M43 62h43M43 70h29" stroke={palette.edge} strokeWidth="2.3" strokeLinecap="round"/>
    </>}
    {variant===2&&<>
      <path d="M44 48V30m0 18h27" stroke={palette.edge} strokeWidth="1.4" fill="none"/>
      <path d="m47 43 7-6 7 3 8-11" fill="none" stroke={palette.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M78 34h12m-12 7h8M43 62h43M43 70h38" stroke={palette.edge} strokeWidth="2.3" strokeLinecap="round"/>
    </>}
    <circle cx="102" cy="70" r="12" fill={palette.green}/>
    <path d="m97 70 3 3 6-6" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>;
}
