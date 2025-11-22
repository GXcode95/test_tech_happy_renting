import { createRoot } from 'react-dom/client'
import { Projects } from '@pages'

const domNode = document.getElementById('reactProjects')
const root = createRoot(domNode)

root.render(<Projects />)
