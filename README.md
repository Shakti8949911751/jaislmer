# Golden Sands — Jaisalmer Car Rental

A frontend-only React/Vite demo for a Jaisalmer car-rental service. It includes a responsive landing page, demo fleet, Excel fleet import, booking estimate, and WhatsApp click-to-chat.

## Run locally

1. Install Node.js (18 or newer).
2. Run `npm install`.
3. Run `npm run dev`, then open the local URL printed by Vite.
4. Run `npm run build` to create a production build in `dist`.

## Configure the business

- Change the business name and contact details in `index.html`, `src/App.jsx`, and `src/data.js`.
- Change `WHATSAPP_NUMBER` in `src/data.js`. WhatsApp expects digits only in international format (country code followed by number, without `+` or spaces); verify the supplied number before publishing.
- Replace the illustrative fleet in `src/data.js` with real vehicles, prices, driver details, and image URLs before launch. Current car, driver, registration and availability information is demo data.
- Replace the Unsplash image URLs in `src/data.js`, `src/App.jsx`, and `src/styles.css` with licensed images you intend to use.

## Excel fleet upload

Use “Fleet owner? Upload Excel” on the car section to select an `.xlsx` file. The first worksheet should have a header row. Required columns: `Car Name` (or `Car Model`), `Vehicle Number`, `Driver Name`, and `Hourly Rent`. Optional columns:

`Car Model`, `Driver Phone`, `Car Image URL`, `Seating Capacity`, `AC Status`, `Per KM Rent`, `Minimum Hours`, `Availability`, and `Vehicle Type`.

Use “Download sample Excel template” for a starter CSV file that opens in Excel and can be saved as `.xlsx`. Excel parsing happens in the browser; imported data is not uploaded or persisted, so it resets when the page reloads.

## Booking and frontend-only limitations

The booking form validates details and calculates an estimate from hourly rate × rental hours. It prepares a WhatsApp click-to-chat message with the customer’s booking details. The customer must press **Send** in WhatsApp; opening the link does not deliver, confirm, or store a booking. Availability and final charges must be confirmed by the rental team.

This app has no backend, database, secure admin login, live availability, or server-side booking records. The fleet upload button is only a convenience and is not an access-controlled owner feature. Avoid publishing private driver/customer information in a public frontend.
