/*
  Communication layer with the C# WPF host (Microsoft WebView2).
  Host side: CoreWebView2.WebMessageReceived reads { type, payload } JSON,
  and replies through CoreWebView2.PostWebMessageAsJson.
*/

export type HostMessageType =
  | 'window:minimize'
  | 'window:maximize'
  | 'window:drag'
  | 'window:close'
  | 'support:open'
  | 'game:launch'
  | 'game:verify'
  | 'game:install'
  | 'game:open-folder'
  | 'tool:toggle'
  | 'account:link'
  | 'account:logout'
  | 'data:export'
  | 'data:clear-cache'
  | 'settings:update'

export interface HostMessage {
  type: HostMessageType
  payload?: unknown
}

interface WebView2 {
  postMessage: (message: unknown) => void
  addEventListener: (type: 'message', listener: (event: { data: unknown }) => void) => void
  removeEventListener: (type: 'message', listener: (event: { data: unknown }) => void) => void
}

declare global {
  interface Window {
    chrome?: { webview?: WebView2 }
  }
}

function getWebView(): WebView2 | undefined {
  if (typeof window === 'undefined') return undefined
  return window.chrome?.webview
}

export function isHostAvailable() {
  return Boolean(getWebView())
}

/** Returns true when the message was delivered to the C# host. */
export function sendToHost(type: HostMessageType, payload?: unknown): boolean {
  const webview = getWebView()
  const message: HostMessage = { type, payload }
  if (!webview) {
    console.info('[HELPER PLAYER bridge] host unavailable, message not delivered:', message)
    return false
  }
  webview.postMessage(message)
  return true
}

export function onHostMessage(handler: (message: unknown) => void) {
  const webview = getWebView()
  if (!webview) return () => {}
  const listener = (event: { data: unknown }) => handler(event.data)
  webview.addEventListener('message', listener)
  return () => webview.removeEventListener('message', listener)
}
