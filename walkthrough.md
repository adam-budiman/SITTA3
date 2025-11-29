# SITTA Application Walkthrough

I have successfully built and deployed the SITTA (Sistem Informasi Bahan Ajar UT) application.

## Features Implemented

### 1. Stock Management (Stok Bahan Ajar)
- **List View**: Displays all materials with columns for Code, Title, Category, UPBJJ, Rack, Price, Stock, Safety Stock, and Status.
- **Status Indicators**:
  - **Aman**: Green badge (Stock >= Safety)
  - **Menipis**: Warning badge (Stock < Safety)
  - **Kosong**: Danger badge (Stock = 0)
- **Filtering**:
  - Filter by UPBJJ (Region)
  - Filter by Category (Dependent on UPBJJ selection)
  - Filter by "Perlu Re-order" (Stock < Safety)
- **Sorting**: Sort by Title, Stock, or Price.
- **CRUD Operations**:
  - **Add**: Form to add new materials.
  - **Edit**: Inline editing of material details.
  - **Delete**: Remove materials with confirmation.

### 2. Delivery Tracking (Tracking DO)
- **Search**: Find delivery orders by DO Number or NIM.
- **History**: View the timeline of the delivery status.
- **Update**: Add new status updates to the tracking history.

### 3. Order Creation (Pemesanan Baru)
- **Form**: Create new delivery orders.
- **Auto-Numbering**: Generates DO numbers (e.g., DO2025-XXX).
- **Package Selection**: Select from available packages with price calculation.
- **Validation**: Ensures all fields are filled before submission.

## Verification

I have verified the application by running a local server and testing the navigation and features.

### Initial View
![Initial View](/initial_view_1763859724905.png)

## How to Run

The application is currently running at:
**[http://localhost:8080](http://localhost:8080)**

To run it manually in the future:
1. Open a terminal in the project folder.
2. Run `node server.js` (or use any static server like Live Server).
3. Open the browser to the displayed URL.
