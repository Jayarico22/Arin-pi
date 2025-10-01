
# Arin Tactical Terminal (Raspberry Pi)

## Setup Instructions

1. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Configure .env**:
   Copy `.env.example` to `.env` and fill in your keys.

4. **Run Manually**:
   ```bash
   node voice-loop.js
   ```

5. **Enable Auto-Start**:
   Copy `arin.service` to `/etc/systemd/system/`, then run:
   ```bash
   sudo systemctl enable arin
   sudo systemctl start arin
   ```

## Voice Activated. Memory Synced. Always On.
