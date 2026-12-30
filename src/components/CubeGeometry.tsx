import { forwardRef } from "react";

export type CubeLayerVariant = "outer" | "middle" | "inner";

interface CubeGeometryProps {
  /** Edge dimension in pixels (e.g. 224, 144, 74) */
  size: number;
  variant: CubeLayerVariant;
  initialTransform?: string;
}

const FACE_TRANSFORMS = (half: number) => [
  { name: "front", transform: `rotateY(0deg) translateZ(${half}px)` },
  { name: "back", transform: `rotateY(180deg) translateZ(${half}px)` },
  { name: "right", transform: `rotateY(90deg) translateZ(${half}px)` },
  { name: "left", transform: `rotateY(-90deg) translateZ(${half}px)` },
  { name: "top", transform: `rotateX(90deg) translateZ(${half}px)` },
  { name: "bottom", transform: `rotateX(-90deg) translateZ(${half}px)` },
];

const CubeGeometry = forwardRef<HTMLDivElement, CubeGeometryProps>(
  ({ size, variant, initialTransform }, ref) => {
    const half = size / 2;
    const faces = FACE_TRANSFORMS(half);
    const faceClass =
      variant === "outer"
        ? "cube-face cube-face-outer"
        : variant === "middle"
          ? "cube-face cube-face-middle"
          : "cube-face cube-face-inner";

    return (
      <div
        ref={ref}
        data-cube-layer={variant}
        style={{
          width: `${size}px`,
          height: `${size}px`,
          marginLeft: `${-half}px`,
          marginTop: `${-half}px`,
          transform:
            initialTransform ??
            "rotateX(-22deg) rotateY(34deg) rotateZ(0deg)",
        }}
        className="cube-3d-layer pointer-events-none"
      >
        {faces.map((face) => (
          <div
            key={face.name}
            data-face={face.name}
            style={{ transform: face.transform }}
            className={faceClass}
          />
        ))}
      </div>
    );
  }
);

CubeGeometry.displayName = "CubeGeometry";

export default CubeGeometry;
