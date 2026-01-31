import { StrictMode } from 'react'
import {
  type RenderToPipeableStreamOptions,
  renderToPipeableStream,
} from 'react-dom/server'
import App from './App'
import { testCustomEvent } from './custom-event'

export function render(_url: string, options?: RenderToPipeableStreamOptions) {
  testCustomEvent();
  return renderToPipeableStream(
    <StrictMode>
      <App />
    </StrictMode>,
    options,
  )
}
