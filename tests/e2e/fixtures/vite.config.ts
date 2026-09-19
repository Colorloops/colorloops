import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'

const config = { plugins: [react(), tsconfigPaths()] }

export default config
