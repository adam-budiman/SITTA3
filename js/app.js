const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            currentTab: 'stok',
            stockData: [],
            trackingData: [],
            paketList: [],
            upbjjList: [],
            kategoriList: [],
            pengirimanList: [],
            loading: true
        };
    },
    async created() {
        await this.loadData();
    },
    methods: {
        async loadData() {
            this.loading = true;
            const data = await ApiService.init();
            if (data) {
                this.stockData = data.stok || [];
                this.trackingData = data.tracking || [];
                this.paketList = data.paket || [];
                this.upbjjList = data.upbjjList || [];
                this.kategoriList = data.kategoriList || [];
                this.pengirimanList = data.pengirimanList || [];
            }
            this.loading = false;
        },

        // Stock Handlers
        handleUpdateStock(updatedItem) {
            this.stockData = ApiService.updateStock(updatedItem);
            this.showNotification('Stok berhasil diperbarui', 'success');
        },
        handleDeleteStock(kode) {
            this.stockData = ApiService.deleteStock(kode);
            this.showNotification('Data bahan ajar dihapus', 'warning');
        },
        handleAddStock(newItem) {
            this.stockData = ApiService.addStock(newItem);
            this.showNotification('Bahan ajar baru ditambahkan', 'success');
        },

        // Order & Tracking Handlers
        handleCreateOrder(orderData) {
            const doNumber = orderData.doNumber;
            const newTrackingEntry = {
                [doNumber]: {
                    nim: orderData.nim,
                    nama: orderData.nama,
                    status: 'Input Data (Manifested)',
                    ekspedisi: orderData.ekspedisi,
                    tanggalKirim: orderData.tanggalKirim,
                    paket: orderData.paket.kode,
                    total: orderData.total,
                    perjalanan: [
                        {
                            waktu: new Date().toLocaleString('id-ID'),
                            keterangan: 'Order dibuat dan siap dikirim'
                        }
                    ]
                }
            };

            this.trackingData = ApiService.addTracking(newTrackingEntry);
            this.showNotification(`Order ${doNumber} berhasil dibuat!`, 'success');
            this.currentTab = 'tracking';
        },

        handleAddTrackingStatus({ doNumber, status, waktu }) {
            const newHistory = {
                waktu: waktu,
                keterangan: status
            };
            this.trackingData = ApiService.updateTrackingStatus(doNumber, newHistory);
            this.showNotification('Status tracking diperbarui', 'success');
        },

        showNotification(message, type = 'info') {
            alert(message);
        }
    }
});

// Register Components
app.component('status-badge', StatusBadge);
app.component('app-modal', AppModal);
app.component('ba-stock-table', StockTable);
app.component('do-tracking', DoTracking);
app.component('order-form', OrderForm);

app.mount('#app');
