// The iso projection of the applications' stack (stack-drawing.ts, the index's slabs): orthographic, rotateZ(-38°),
// then rotateX(58°), as the applications index's CSS stack. World units: x to the right and back, y to the left and
// front, z up; the result is in drawing units with y down, ready for an SVG path. The module has no imports, so Node
// loads it as it is.
const RZ = (-38 * Math.PI) / 180;
const RX = (58 * Math.PI) / 180;

/** a point of the world in the drawing's plane */
export const project = (x: number, y: number, z: number): [number, number] => {
  const xr = x * Math.cos(RZ) - y * Math.sin(RZ);
  const yr = x * Math.sin(RZ) + y * Math.cos(RZ);
  return [xr, yr * Math.cos(RX) - z * Math.sin(RX)];
};
