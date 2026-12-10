/**
 * Main colors from the theme (Designsystemet `ColorDefinitions`).
 */
export type HviMainColor = 'accent' | 'brand1' | 'brand2' | 'brand3' | 'neutral';

/**
 * Severity colors (Designsystemet `SeverityColorDefinitions`).
 */
export type HviSeverityColor = 'info' | 'success' | 'warning' | 'danger';

/**
 * All colors: main colors and severity colors.
 *
 * @example
 * ```ts
 * tagColor: HviColor = this.hasError ? 'danger' : 'success';
 * ```
 */
export type HviColor = HviMainColor | HviSeverityColor;
