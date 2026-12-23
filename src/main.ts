import './styles/global.css'
import '@/config/env'
import { component } from 'riot'
import App from './app.riot'

const rootElement = document.getElementById('app')

if (!rootElement) {
  throw new Error('Root mount element #app was not found in index.html')
}

component(App)(rootElement)
