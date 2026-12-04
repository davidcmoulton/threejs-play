# Workshop answers

For the facilitator. Not in the handout.

## Which way a triangle faces

- The order of a triangle's three vertices decides which side is the front. This is its **winding order**.
- Anticlockwise, as seen by the camera, means the camera is looking at the front.
- By default (`side: THREE.FrontSide`) the GPU skips triangles whose back faces the camera. This is **back-face culling**. It roughly halves the work for closed shapes, because their inside faces can never be seen.
- Swapping any two rows of a triangle reverses its winding. The front now points away from the camera, so the triangle vanishes. Orbit behind it and it reappears.
- The on-screen counter still shows 1 triangle, because three.js still sends it. The GPU drops it later, so three.js never knows.
- `side: THREE.DoubleSide` on the material turns culling off, so both sides are drawn. `THREE.BackSide` draws only the backs, which is useful for being inside a shape, such as a sky dome.
- Behind the scenes, the GPU works out which way a triangle faces from the sign of its area on screen. three.js sets the WebGL defaults to treat anticlockwise as front and to cull backs.

## Square

Two triangles that share the diagonal from (-1, -1) to (1, 1), both anticlockwise as seen from the camera at +z:

```js
// prettier-ignore
const positions = new Float32Array([
  -1, -1, 0,
   1, -1, 0,
   1,  1, 0,

  -1, -1, 0,
   1,  1, 0,
  -1,  1, 0,
]);
```

The counter should read 6 vertices and 2 triangles.

A common mistake is listing the second triangle clockwise, for example `-1,-1` → `-1,1` → `1,1`. Half the square then vanishes, and the counter still shows 2 triangles. That is the swapped-rows problem again.

Two vertices are repeated. `geometry.setIndex([0, 1, 2, 0, 2, 3])` with only the four distinct corners in `positions` draws the same square from 4 vertices. This is how three.js's built-in shapes avoid storing shared corners twice.

## Pyramid

Tip at the top. Base is a 2 × 2 square at y = -1.

| Name | x   | y   | z   |
| ---- | --- | --- | --- |
| A    | 0   | 1   | 0   |
| B1   | -1  | -1  | 1   |
| B2   | 1   | -1  | 1   |
| B3   | 1   | -1  | -1  |
| B4   | -1  | -1  | -1  |

Each triangle is listed anticlockwise as seen from outside the pyramid:

| Face  | Seen from | Vertices   |
| ----- | --------- | ---------- |
| Front | +z        | B1, B2, A  |
| Right | +x        | B2, B3, A  |
| Back  | -z        | B3, B4, A  |
| Left  | -x        | B4, B1, A  |
| Base  | below     | B1, B4, B3 |
| Base  | below     | B1, B3, B2 |

```js
// prettier-ignore
const positions = new Float32Array([
  -1, -1,  1,   1, -1,  1,   0,  1,  0,
   1, -1,  1,   1, -1, -1,   0,  1,  0,
   1, -1, -1,  -1, -1, -1,   0,  1,  0,
  -1, -1, -1,  -1, -1,  1,   0,  1,  0,
  -1, -1,  1,  -1, -1, -1,   1, -1, -1,
  -1, -1,  1,   1, -1, -1,   1, -1,  1,
]);
```

The counter should read 18 vertices and 6 triangles. Every face should stay visible as you orbit all the way round, including from underneath.

The base triangles look clockwise from above. That is correct: their front faces down, so they must be anticlockwise when seen from below.

To check a face: put the triangle's normal through the right-hand rule. For corners P, Q, R, the normal is (Q − P) × (R − P). It should point away from the pyramid's centre. For example, the first base triangle gives (0, 0, -2) × (2, 0, -2) = (0, -4, 0), which points down.
