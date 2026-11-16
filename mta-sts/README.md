# MTA-STS policy Worker

Cloudflare Workers Builds deploys this directory from the `main` branch
of `sites/digifender-website` to `digifender-mta-sts` in Digifender LLC.

This Worker publishes the existing testing policy for Cloudflare's MX hosts.
After verifying inbound routing and reviewing TLS reports, update the policy
and its DNS policy ID together if switching to enforcement.
