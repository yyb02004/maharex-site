const drawings = {
  reaction: (
    <>
      <path d="M28 13V5h8v8M26 13h12v4H26zM25 18c-7 1-11 4-11 9v17c0 7 7 10 18 10s18-3 18-10V27c0-5-4-8-11-9M11 28h42M11 31h42M14 43h36M18 49v10h4v-7m20 0v7h4V49M32 54v5m-4 0h8M19 20l-3-6m-3 2 6-3m26 7 3-6m-3-1 6 3" />
      <path className="process-accent" d="M32 21v19m-9-4v3l9 2 9-2v-3m-13-13h8" />
    </>
  ),
  drying: (
    <>
      <path d="M7 13h49v39H7zM12 18h31v29H12zM48 19h4v5h-4zm-1 10h1m3 0h1M47 39h5m-5 4h5M11 52v5h6v-5m29 0v5h6v-5M16 13V8h6v5M13 8h12M34 13V6h5v7M9 23H6m3 18H6" />
      <path className="process-accent" d="M17 23v2h21v-2m-21 6v2h21v-2m-21 6v2h21v-2m-21 6v2h21v-2" />
    </>
  ),
  filtration: (
    <>
      <path d="M30 14V7h-5m14 0h-5v7M15 23c0-5 8-9 17-9s17 4 17 9v19c0 5-8 8-17 8s-17-3-17-8zM11 23h42M11 26h42M12 43h40M28 50v7h8v-7m-11 7h14M19 46v11h-4m30-11v11h4M15 30H8v5h7m34 0h7v-5h-7M22 15l-3-5m-3 2 6-4" />
      <path className="process-accent" d="M13 37h38m-38 3h38m-31-8h1m5 1h1m4-3h1m5 3h1m5-2h1" />
    </>
  ),
  milling: (
    <>
      <path d="M13 7h33l-10 13v4H23v-4zM11 7h37M16 11h27M23 20h13M17 25h25v25H17zM17 30h-6v15h6m25-15h10v15H42m4-11h6m-6 4h6m-6 4h6M17 50l-4 6m29-6 4 6M7 56h50v3H7zM42 48h9l4 4" />
      <g className="process-accent"><circle cx="29.5" cy="37.5" r="8.5" /><circle cx="29.5" cy="37.5" r="2.5" /><path d="M29.5 35v-6m0 11v6m-2.5-8.5h-6m11 0h6m-3-6-3.8 4.2m-3.4 3.6L23.5 44m0-12.5 4.2 4.2m3.6 3.6 4.2 4.2" /></g>
    </>
  )
};

export function ProcessIllustration({ name }: { name: keyof typeof drawings }) {
  return <svg viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">{drawings[name]}</svg>;
}
