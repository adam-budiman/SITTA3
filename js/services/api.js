const ApiService = {
    DATA_KEY: 'sitta_data_v1',

    async init() {
        if (!localStorage.getItem(this.DATA_KEY)) {
            try {
                const response = await fetch('data/dataBahanAjar.json');
                const data = await response.json();
                this.saveData(data);
                return data;
            } catch (error) {
                console.error('Error loading initial data:', error);
                return null;
            }
        }
        return this.getData();
    },

    getData() {
        return JSON.parse(localStorage.getItem(this.DATA_KEY));
    },

    saveData(data) {
        localStorage.setItem(this.DATA_KEY, JSON.stringify(data));
    },

    // Stock Operations
    updateStock(updatedItem) {
        const data = this.getData();
        const index = data.stok.findIndex(item => item.kode === updatedItem.kode);
        if (index !== -1) {
            data.stok.splice(index, 1, updatedItem);
            this.saveData(data);
        }
        return data.stok;
    },

    deleteStock(kode) {
        const data = this.getData();
        data.stok = data.stok.filter(item => item.kode !== kode);
        this.saveData(data);
        return data.stok;
    },

    addStock(newItem) {
        const data = this.getData();
        data.stok.push(newItem);
        this.saveData(data);
        return data.stok;
    },

    // Tracking Operations
    addTracking(newDO) {
        const data = this.getData();
        // Ensure tracking array exists
        if (!data.tracking) data.tracking = [];
        
        // Structure matches the weird format in JSON: array of objects with DO number as key
        // But for easier usage, let's try to keep it consistent or adapt.
        // The provided JSON has structure: [ { "DO2025-0001": { ... } } ]
        // We will follow this pattern to match existing data.
        
        const doKey = Object.keys(newDO)[0];
        data.tracking.push(newDO);
        this.saveData(data);
        return data.tracking;
    },

    updateTrackingStatus(doNumber, newHistoryItem) {
        const data = this.getData();
        const trackItem = data.tracking.find(item => item[doNumber]);
        
        if (trackItem) {
            trackItem[doNumber].perjalanan.unshift(newHistoryItem);
            // Update status to the latest description if needed, or just keep "Dalam Perjalanan"
            // Let's update the main status to the latest description for visibility
            // trackItem[doNumber].status = newHistoryItem.keterangan; 
            this.saveData(data);
        }
        return data.tracking;
    }
};
