/** Rounded speech bubble path with a tail at the bottom, pointing at `tailX`. */
export function bubble(x: number, y: number, w: number, tailX: number, h = 38, r = 10): string {
  return [
    `M${x + r} ${y}`,
    `H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r}`,
    `V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h}`,
    `H${tailX + 7} L${tailX} ${y + h + 9} L${tailX - 7} ${y + h}`,
    `H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r}`,
    `V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`,
  ].join(' ');
}
