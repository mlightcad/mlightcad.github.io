import {
  AcApDocManager,
  type AcApSimpleUiChrome,
  type AcUiSimpleUiOptions,
} from '@mlightcad/cad-simple-viewer'

/**
 * Built-in simple-UI options for the marketing embed (formerly
 * `@mlightcad/cad-simple-ui-plugin`).
 *
 * @param host - Element that hosts toolbar / dock chrome.
 * @returns Options passed to {@link AcApDocManager.createInstance} `simpleUi`.
 */
export function createSimpleUiOptions(host: HTMLElement): AcUiSimpleUiOptions {
  return {
    host,
    dockPanel: {
      defaultOpen: false,
      defaultSide: 'left',
      defaultHeight: 240,
      defaultWidth: 280,
    },
    toolbar: {
      placement: 'right',
      items: 'default',
      collapsible: true,
      // Embedded preview starts chrome-free; fullscreen reveals tools.
      defaultCollapsed: true,
    },
  }
}

/** Toolbar controls exposed by built-in simple UI chrome. */
export type SimpleUiChrome = Pick<
  AcApSimpleUiChrome,
  'setToolbarVisible' | 'setToolbarCollapsed'
>

export function getSimpleUiPlugin(): SimpleUiChrome | undefined {
  return AcApDocManager.instance.simpleUi
}

/**
 * Wait until built-in simple UI chrome has finished loading (if enabled).
 */
export async function awaitSimpleUi(): Promise<void> {
  await AcApDocManager.instance.simpleUiReady
}
