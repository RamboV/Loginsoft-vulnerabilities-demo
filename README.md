# Semgrep Sample Vulnerable Project

Intentionally insecure sample project for testing Semgrep coverage across:

- **SAST** — `app/app.py`, `frontend/script.js`
- **SCA** — `requirements.txt`, `frontend/package.json` (pinned to old, CVE-affected versions)
- **AI-SAST** — `app/ai_service.py` (LLM-specific issues: prompt injection, unsafe eval of model output, SSRF via LLM-supplied URL)
- **Secrets** — `app/config.py`, `.env`
- **Misconfigurations** — `Dockerfile`, `docker-compose.yml`, `terraform/main.tf` (IaC)

## Suggested scan commands

```bash
# Everything
semgrep scan --config auto .

# SCA (dependency) scanning — requires Semgrep Supply Chain / semgrep sca
semgrep sca scan .

# Secrets only
semgrep scan --config "p/secrets" .

# Docker / IaC misconfig only
semgrep scan --config "p/dockerfile" --config "p/terraform" .
```

> ⚠️ Everything in this repo is deliberately vulnerable. Do not deploy, do not reuse the code or the "secrets" (they're fake but formatted like the real thing to trigger secret-detection rules).
