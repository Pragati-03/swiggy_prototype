# Privacy & Data Manager (DPDP Compliant Profile & Account Center)

A high-fidelity, interactive account and privacy management application designed in compliance with the **Digital Personal Data Protection Act, 2023 (DPDP Act, India)**. This application serves as a benchmark prototype for consumer data rights, allowing users to transparently manage consents, audit sessions, tokenized payment methods, and exercise their legal data rights.

---

## 🎨 Design Concept & Visuals
The user interface is crafted with a focus on maximum legibility, high color contrast, and intuitive user paths, embodying the principles of **Notice and Consent** under modern privacy frameworks:
- **Clean Display Typography**: Utilizes responsive display headings paired with monospaced accents for technical data elements (e.g., masked card tokens, device IP logs).
- **Responsive Navigation**: Smooth sub-screen transitions powered by elegant layout animations using `motion`.
- **Systematic Content Rhythm**: Grouped panels separating everyday account details (Orders, Addresses, Payments) from legislative settings (Consent Center, Data Exports, Account Erasure).

---

## ⚡ Key Capabilities & DPDP Alignment

### 1. Active Consent Management (Notice & Consent)
* **Granular Toggles**: Selectively grant or withdraw permissions for precise location tracking, advertising beacons, and contact tracing.
* **Notification Preferences**: Opt-in or opt-out from SMS, Push, Email, and WhatsApp updates dynamically. 

### 2. Right to Data Portability (Download Data)
* **Custom Data Exports**: Pack and generate a downloadable JSON payload containing user-authored data, including order histories, saved addresses, tokenized cards, and consent states.
* **Dynamic Generation Progress**: Shows an interactive preparing/compiling status with high-fidelity telemetry tracking.

### 3. Right to Erasure (Delete Account / "Right to be Forgotten")
* **Account Scrubbing**: Submit deletion requests to instantly wipe cached sessions, address histories, and personal credentials.
* **Consent Withdrawal**: Automatically flushes device-level storage upon execution.

### 4. Payments & Refunds (Zero-Persistence Tokenization)
* **Tokenized Credit Instruments**: Save, view, and delete credit cards, UPI handles, and mobile wallets.
* **Legislative Security**: Complies with payment industry guidelines by hiding raw numbers and never storing CVV credentials.

### 5. Secure Session Auditing
* **Active Devices**: See a live dashboard of authorized devices currently connected to your profile, complete with IP addresses, locations, and device types.
* **Instantly Revoke Access**: Remotely terminate active browser or app sessions.

### 6. Data Protection Officer (DPO) Notice
* **Contact Information**: Direct access to Swiggy's appointed Data Protection Officer (DPO), Ms. Pragati Agarwal, in compliance with Chapter VI of the DPDP Act.

---

## 🛠️ Technology Stack
- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/) (`motion/react`)
- **Iconography**: [Lucide React](https://lucide.dev/)

---

## ⚙️ Running Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation & Run
1. Install project dependencies:
   ```bash
   npm install
   ```
2. Launch the local development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

### Verification & Testing
- Run the TypeScript compiler to check for static typing issues:
  ```bash
  npm run lint
  ```
- Build the production bundle:
  ```bash
  npm run build
  ```

---

## 📝 License
This system-representative prototype is developed for demonstration and compliance audit exercises. Under India's DPDP regulations, personal credentials are mock records and stored temporarily inside the client state for optimal session privacy.
