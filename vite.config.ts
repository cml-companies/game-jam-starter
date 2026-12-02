import os from 'node:os';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

function getLanIp(): string {
  const nets = os.networkInterfaces();
  const virtualPattern =
    /vethernet|wsl|hyper-v|docker|vmware|virtualbox|vbox|tailscale|zerotier|hamachi|loopback|utun|awdl|llw/i;

  const candidates: { name: string; address: string; priority: number }[] = [];

  for (const name of Object.keys(nets)) {
    const isVirtual = virtualPattern.test(name);
    for (const net of nets[name] ?? []) {
      if (net.family !== 'IPv4' || net.internal) continue;
      let priority = 3;
      if (!isVirtual && /^192\.168\./.test(net.address)) priority = 0;
      else if (!isVirtual && /^10\./.test(net.address)) priority = 1;
      else if (!isVirtual) priority = 2;
      candidates.push({ name, address: net.address, priority });
    }
  }

  candidates.sort((a, b) => a.priority - b.priority);
  return candidates[0]?.address ?? 'localhost';
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      devOptions: {
        // Keep SW disabled in dev so phone refreshes always show the latest build
        enabled: false,
      },
      includeAssets: ['icon.svg'],
      manifest: {
        name: 'Weekend Game Jam',
        short_name: 'GameJam',
        description: 'Built in a weekend.',
        theme_color: '#0f172a',
        background_color: '#0f172a',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: '/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable',
          },
        ],
      },
    }),
  ],
  define: {
    __LAN_IP__: JSON.stringify(getLanIp()),
  },
  server: {
    host: true,
    port: 5173,
  },
});
