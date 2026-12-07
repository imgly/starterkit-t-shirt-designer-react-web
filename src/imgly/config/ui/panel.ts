/**
 * Panel Configuration - Panel Positions and Behavior
 *
 * Configure panel positions and floating/docking behavior.
 *
 * ## Panel IDs
 *
 * - `'ly.img.panel.inspector'` - Right-side property inspector
 * - `'ly.img.panel.assetLibrary'` - Left-side asset library
 * - `'ly.img.panel.settings'` - Settings panel
 *
 * ## Panel Positions
 *
 * - `'left'` - Dock to left side
 * - `'right'` - Dock to right side
 *
 * ## Floating Mode
 *
 * - `true` - Panel floats over canvas
 * - `false` - Panel docked to side
 *
 * @see https://img.ly/docs/cesdk/js/user-interface/ui-extensions/create-custom-panel-d87b83/
 */

import type CreativeEditorSDK from '@cesdk/cesdk-js';

/**
 * Configure panel positions and behavior.
 *
 * @param cesdk - The CreativeEditorSDK instance to configure
 */
export function setupPanels(cesdk: CreativeEditorSDK): void {
  // ============================================================================
  // PANEL POSITIONS
  // Configure where panels are docked
  // ============================================================================

  // #region Panel Positions
  // Inspector panel on the right
  cesdk.panels.configure('ly.img.panel.inspector', {
    // A function picks the slot per layout; 'compact' is a phone-sized editor
    slot: ({ layout }) =>
      layout === 'compact' ? 'ly.img.panels.bottom' : 'ly.img.panels.end'
  });

  // Asset library panel on the left
  cesdk.panels.configure('ly.img.panel.assetLibrary', {
    // A function picks the slot per layout; 'compact' is a phone-sized editor
    slot: ({ layout }) =>
      layout === 'compact' ? 'ly.img.panels.bottom' : 'ly.img.panels.start'
  });
  // #endregion

  // ============================================================================
  // PANEL FLOATING
  // Configure whether panels float or are docked
  // ============================================================================

  // #region Panel Floating
  // Panels are docked by default (not floating)
  cesdk.panels.configure('ly.img.panel.inspector', { floating: false });
  cesdk.panels.configure('ly.img.panel.assetLibrary', {
    floating: false
  });

  // Pinned: editing panels open over the library and close when it is opened
  // again; only closing the library itself closes it.
  cesdk.panels.configure('ly.img.panel.assetLibrary', { pinned: true });
  // #endregion
}
