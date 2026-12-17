# Task 05 – Linux Server Administration & Nginx Reverse Proxy

## Overview
This project documents a secure Linux server setup and an Nginx reverse proxy configuration for a sample web application.

## Included files
- `nginx/nginx.conf` – Nginx reverse proxy, gzip, caching headers, and rate limiting.
- `docs/linux-server-setup.md` – Linux user, SSH-key, UFW firewall, and TLS setup guide.
- `docs/testing-and-proof.md` – validation commands and evidence checklist.

## Lab assumptions
- Ubuntu Server 22.04/24.04
- Example application listens on `127.0.0.1:3000`
- Example domain: `example.com`
- Replace `example.com` with a domain you control and change the upstream port if your app uses a different port.
- This is a configuration template. It does not claim that a server has been deployed or that a certificate has been issued.

## Quick start
1. Read `docs/linux-server-setup.md` before applying server changes.
2. Update the domain and backend port in `nginx/nginx.conf`.
3. Validate the configuration with `sudo nginx -t`.
4. Reload Nginx only after validation succeeds.
5. Follow the TLS section to issue a certificate for your real domain.

## Security notes
- Keep an existing SSH session open while testing key-based login.
- Confirm a second SSH login using your key before disabling password authentication.
- Do not expose the backend application port publicly; bind it to localhost or restrict it with a firewall.
- Do not use the sample domain or certificate paths as real production values.
