const paths = [
  "M22 62V47a38 38 0 0176 0v15 M21 49h14v32H23q-9 0-9-10V59q0-10 7-10 M99 49H85v32h12q9 0 9-10V59q0-10-7-10 M28 41a32 32 0 0164 0",
  "M21 89h55 M42 89L24 43l42-25 8 8 M52 49l15-21q8-10 18-2l17 16z M75 46a8 8 0 0016-2 M84 65v10 M65 61l-7 8 M102 58l7 7",
  "M34 11h57v78H34q-8 0-8-8V19q0-8 8-8 M39 11v78 M28 81q0-6 8-6h55 M51 30h26 M51 38h18 M71 75v18l7-6 7 6V75",
  "M27 13h66q9 0 9 9v56q0 9-9 9H27q-9 0-9-9V22q0-9 9-9 M28 25h9 M45 25h1 M54 25h1 M90 25h1 M60 37a20 20 0 100 40 20 20 0 100-40 M60 50a7 7 0 100 14 7 7 0 100-14",
  "M30 12h60q9 0 9 9v58q0 9-9 9H30q-9 0-9-9V21q0-9 9-9 M60 20a30 30 0 100 60 30 30 0 100-60 M60 32v18l14 8",
  "M22 88l7-22 55-55 15 15-55 55z M29 66l15 15 M73 22l15 15 M35 72l43-43 M22 88h76",
];
export function Illustration({ id }: { id: number }) {
  return (
    <div className={"art a" + id} aria-hidden="true">
      <svg
        viewBox="0 0 120 100"
        width="144"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d={
            paths[id - 1] ??
            "M20 30l40-20 40 20v40L60 90 20 70z M20 30l40 20 40-20 M60 50v40"
          }
        />
      </svg>
    </div>
  );
}
