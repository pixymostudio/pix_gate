# Pix Gate 🚪

Pix Gate is a complete Gate Management System for ERPNext.

## Features

- Barcode scanning via Raspberry Pi
- Multi-gate tracking (up to 8 gates)
- Configurable gate names
- Barcode prefix control
- Live dashboard
- Date-wise reporting

## Installation

```bash
bench get-app https://github.com/YOUR_USERNAME/pix_gate.git
bench --site yoursite install-app pix_gate
bench migrate
bench restart