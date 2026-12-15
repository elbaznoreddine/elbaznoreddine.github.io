import { copyFile } from 'node:fs/promises'

const assets = ['favicon.svg', 'social-card.png', 'Noreddine_EL_BAZ_PFE.pdf']
await Promise.all(assets.map(asset => copyFile(asset, 'dist/' + asset)))

