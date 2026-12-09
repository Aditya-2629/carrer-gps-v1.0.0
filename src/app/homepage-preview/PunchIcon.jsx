const paths={
  up:'M5 15 15 5M7 5h8v8', down:'M10 4v12m-5-5 5 5 5-5', right:'M3 10h13m-5-5 5 5-5 5',
  play:'M7 4.5 15 10l-8 5.5z', resume:'M5 3h7l3 3v11H5zM8 9h4m-4 3h4',
  find:'M14 9a5 5 0 1 1-10 0 5 5 0 0 1 10 0zm-1.5 4 4 4',
  target:'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-4 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0z',
  connect:'M8 3h4m-2 0v4M4 16h4m-2 0v-4m6 4h4m-2 0v-4m-8 0V9h8v3',
  prep:'M4 5h12v8H8l-4 3zM7 8h6m-6 2h4', clock:'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0zm-6-3v4l2 1',
  grid:'M4 4h4v4H4zm8 0h4v4h-4zM4 12h4v4H4zm8 0h4v4h-4z',
  spark:'M10 3c.9 4.2 2.8 6.1 7 7-4.2.9-6.1 2.8-7 7-.9-4.2-2.8-6.1-7-7 4.2-.9 6.1-2.8 7-7z'
};
export default function Icon({type}){return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round"><path d={paths[type]??paths.right}/></svg>;}
