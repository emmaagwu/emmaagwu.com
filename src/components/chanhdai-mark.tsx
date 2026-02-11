// export function ChanhDaiMark(props: React.ComponentProps<"svg">) {
//   return (
//     <svg
//       xmlns="http://www.w3.org/2000/svg"
//       fill="none"
//       viewBox="0 0 512 256"
//       {...props}
//     >
//       <path
//         fill="currentColor"
//         d="M192 256H64v-64h128v64ZM448 64H320v128h128v64H256V0h192v64ZM64 192H0V64h64v128ZM512 192h-64V64h64v128ZM192 64H64V0h128v64Z"
//       />
//     </svg>
//   );
// }

// export function getMarkSVG(color: string) {
//   return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 256 128"><path fill="${color}" d="M96 128H32V96h64v32ZM224 32h-64v64h64v32h-96V0h96v32ZM32 96H0V32h32v64ZM256 96h-32V32h32v64ZM96 32H32V0h64v32Z"/></svg>`;
// }

export function ChanhDaiMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 100"
      fill="currentColor"
      {...props}
    >
      {/* E shape */}
      <path d="M10 10 H60 V20 H30 V40 H55 V50 H30 V70 H60 V80 H10 Z" />
      {/* A shape */}
      <path d="M80 80 L100 10 L120 80 H110 L100 40 L90 80 Z M95 50 H105 L100 25 Z" />
    </svg>
  );
}

export function getMarkSVG(color: string) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100" fill="${color}">
    <path d="M10 10 H60 V20 H30 V40 H55 V50 H30 V70 H60 V80 H10 Z"/>
    <path d="M80 80 L100 10 L120 80 H110 L100 40 L90 80 Z M95 50 H105 L100 25 Z"/>
  </svg>`;
}
