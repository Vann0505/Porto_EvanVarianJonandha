import { useTheme } from "../context/ThemeContext";

interface ThemeToggleProps {
  compact?: boolean;
}

export default function ThemeToggle({ compact = false }: ThemeToggleProps) {
  const { isNight, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      id={compact ? "theme-toggle-compact" : "theme-toggle-main"}
      aria-label={
        isNight
          ? "Switch to Countryside Day Mode"
          : "Switch to Cozy Midnight Village Night Mode"
      }
      aria-pressed={isNight}
      className={`group relative box-border inline-flex shrink-0 items-center justify-center rounded-full border border-valley-border bg-valley-surface/90 text-xs font-medium leading-none text-valley-ink shadow-sm backdrop-blur-md transition-[background-color,border-color,color,box-shadow] duration-300 hover:border-valley-strong hover:bg-valley-elevated ${
        compact ? "h-9 w-9 p-0" : "h-8 gap-2 px-3.5"
      }`}
    >
      {/* Pixel Sun / Moon Emblem — Fixed 16x16 Box */}
      <span
        className="relative flex h-4 w-4 shrink-0 items-center justify-center"
        aria-hidden="true"
      >
        {isNight ? (
          <svg
            viewBox="0 0 12 12"
            className="block h-4 w-4 shrink-0 pixel-art"
            shapeRendering="crispEdges"
          >
            <rect x="4" y="1" width="4" height="1" fill="#E8C987" />
            <rect x="2" y="2" width="4" height="1" fill="#E8C987" />
            <rect x="2" y="3" width="3" height="2" fill="#E8C987" />
            <rect x="1" y="5" width="4" height="2" fill="#E8C987" />
            <rect x="2" y="7" width="4" height="2" fill="#E8C987" />
            <rect x="3" y="9" width="5" height="1" fill="#E8C987" />
            <rect x="5" y="10" width="4" height="1" fill="#D9B26A" />
            <rect x="8" y="8" width="2" height="1" fill="#E8C987" />
            <rect x="9" y="3" width="1" height="1" fill="#F3EBDD" />
            <rect x="7" y="5" width="1" height="1" fill="#F3EBDD" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 12 12"
            className="block h-4 w-4 shrink-0 pixel-art"
            shapeRendering="crispEdges"
          >
            <rect x="5" y="0" width="2" height="2" fill="#E5A93B" />
            <rect x="5" y="10" width="2" height="2" fill="#E5A93B" />
            <rect x="0" y="5" width="2" height="2" fill="#E5A93B" />
            <rect x="10" y="5" width="2" height="2" fill="#E5A93B" />
            <rect x="2" y="2" width="1" height="1" fill="#E5A93B" />
            <rect x="9" y="2" width="1" height="1" fill="#E5A93B" />
            <rect x="2" y="9" width="1" height="1" fill="#E5A93B" />
            <rect x="9" y="9" width="1" height="1" fill="#E5A93B" />
            <rect x="4" y="3" width="4" height="6" fill="#F3D58A" />
            <rect x="3" y="4" width="6" height="4" fill="#F3D58A" />
            <rect x="4" y="4" width="4" height="4" fill="#FFF5DF" />
          </svg>
        )}
      </span>

      {/* Stacked Single-Cell Grid locks identical sub-pixel width & height in Day & Night themes */}
      {!compact && (
        <span className="inline-grid items-center justify-items-center font-mono text-[11px] font-medium leading-none tracking-tight text-valley-muted transition-colors group-hover:text-valley-ink">
          <span
            className={`col-start-1 row-start-1 whitespace-nowrap ${
              isNight ? "visible" : "invisible"
            }`}
          >
            Night • Village
          </span>
          <span
            className={`col-start-1 row-start-1 whitespace-nowrap ${
              !isNight ? "visible" : "invisible"
            }`}
          >
            Day • Valley
          </span>
        </span>
      )}
    </button>
  );
}
