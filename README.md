Admin login: techmayank75@gmail.com / Admin@@##012522

# TechSpiderHunter

This is a [Next.js](https://nextjs.org) `16.2.11` project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started


pm2 delete techspiderhunter-next
npm run build
PORT=5002 pm2 start npm --name "techspiderhunter-next" -- start
pm2 save

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

You can start editing the page by modifying `src/app/page.tsx`. The page auto-updates as you edit the file.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
```

## Stack

- Next.js `16.2.11`
- React `19.2.4`
- TypeScript
- Tailwind CSS
- ESLint with `eslint-config-next`
- System font stack for network-independent builds



npm install --legacy-peer-deps

export NODE_OPTIONS=--openssl-legacy-provider
rm -rf .next
npm run build

pm2 start npm --name anmay-next -- run start -- --port 8888

pm2 save

pm2 startup

pm2 delete anmay-next || true
pm2 start npm --name anmay-next -- run start -- --port 8888
pm2 save

# Verify local HTML output
curl http://127.0.0.1:8888

/usr/local/lsws/bin/lswsctrl restart



