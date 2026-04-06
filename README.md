# SAP Trimming for Production Booking — Prototype

A web-based prototype of the SAP "Trimming for Production Booking" screen.

## How to Run

### Step 1: Clone the repository

```bash
git clone https://github.com/Dhruv-9927/SAP.git
cd SAP
```

### Step 2: Start a local server

**Mac / Linux (Python — pre-installed):**
```bash
python3 -m http.server 3000
```

**Windows (Python):**
```bash
python -m http.server 3000
```

**Any OS (Node.js — if installed):**
```bash
npx serve . -l 3000
```

### Step 3: Open in browser

Go to: **http://localhost:3000**

---

## Features

- **Header**: Plant, Date, Shift, Total Quantity (auto-calculated), Total Waste
- **Lines Tab**: 19 columns including Size (AA/AC dropdown), auto-filled Size Description, Thickness, Family (14 options), Finishing (27 options), Grade, Breakdown popup
- **Manpower Tab**: Machine, Employee ID, Name, Working Hours, Remarks
- **Breakdown Popup**: Time In/Out pickers, auto-calculated working hours, Remark field
- **Interactive**: Add/Remove rows, select-all, row highlighting, SAP-style toolbar

## Tech Stack

- HTML + CSS + JavaScript (no frameworks, no build step)
- Google Fonts (Inter)
- Material Icons
