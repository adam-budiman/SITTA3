const DoTracking = {
    props: ['trackingData'],
    data() {
        return {
            searchQuery: '',
            searchResult: null,
            newStatus: '',
            searchedDO: null
        };
    },
    template: `
        <div class="max-w-3xl mx-auto">
            <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center mb-8">
                <h2 class="text-2xl font-bold text-slate-800 mb-2">Lacak Pengiriman</h2>
                <p class="text-slate-500 mb-6">Masukkan Nomor DO atau NIM mahasiswa untuk melacak status pengiriman.</p>
                
                <div class="relative max-w-md mx-auto">
                    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <i class="fa-solid fa-magnifying-glass text-slate-400"></i>
                    </div>
                    <input 
                        v-model="searchQuery" 
                        @keyup.enter="performSearch" 
                        @keyup.esc="clearSearch"
                        class="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm shadow-sm transition-all"
                        placeholder="Contoh: DO2025-001 atau NIM"
                    >
                    <div class="absolute inset-y-0 right-0 pr-3 flex items-center">
                        <span class="text-xs text-slate-400 border border-slate-200 rounded px-1.5 py-0.5">Enter</span>
                    </div>
                </div>
            </div>

            <div v-if="searchResult" class="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden animate-fade-in-up">
                <div class="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
                    <div>
                        <div class="text-xs font-semibold text-slate-500 uppercase tracking-wider">Nomor DO</div>
                        <div class="text-xl font-bold text-blue-600">{{ searchedDO }}</div>
                    </div>
                    <status-badge :status="searchResult.status" type="tracking"></status-badge>
                </div>

                <div class="p-6">
                    <div class="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                        <div>
                            <div class="text-xs text-slate-500 mb-1">Penerima</div>
                            <div class="font-medium text-slate-900">{{ searchResult.nama }}</div>
                            <div class="text-xs text-slate-400">{{ searchResult.nim }}</div>
                        </div>
                        <div>
                            <div class="text-xs text-slate-500 mb-1">Ekspedisi</div>
                            <div class="font-medium text-slate-900">{{ searchResult.ekspedisi }}</div>
                            <div class="text-xs text-slate-400">{{ searchResult.tanggalKirim }}</div>
                        </div>
                        <div>
                            <div class="text-xs text-slate-500 mb-1">Paket</div>
                            <div class="font-medium text-slate-900">{{ searchResult.paket }}</div>
                            <div class="text-xs font-semibold text-green-600">{{ formatCurrency(searchResult.total) }}</div>
                        </div>
                    </div>

                    <div class="border-t border-slate-100 pt-6">
                        <h4 class="text-sm font-bold text-slate-900 mb-4 flex items-center">
                            <i class="fa-solid fa-clock-rotate-left mr-2 text-blue-500"></i> Riwayat Perjalanan
                        </h4>
                        
                        <!-- Add Status -->
                        <div class="flex gap-2 mb-6">
                            <input v-model="newStatus" placeholder="Update lokasi terkini..." class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                            <button @click="addStatus" class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                Update
                            </button>
                        </div>

                        <div class="relative pl-4 border-l-2 border-slate-200 space-y-6">
                            <div v-for="(log, index) in searchResult.perjalanan" :key="index" class="relative">
                                <div class="absolute -left-[21px] top-1.5 h-3 w-3 rounded-full border-2 border-white ring-2 ring-blue-500 bg-blue-500"></div>
                                <div>
                                    <div class="text-sm font-medium text-slate-900">{{ log.keterangan }}</div>
                                    <div class="text-xs text-slate-500">{{ log.waktu }}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div v-else-if="searchQuery && !searchResult" class="text-center py-12">
                <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
                    <i class="fa-solid fa-magnifying-glass text-2xl text-slate-400"></i>
                </div>
                <h3 class="text-lg font-medium text-slate-900">Data tidak ditemukan</h3>
                <p class="text-slate-500">Tidak ada data pengiriman untuk "{{ searchQuery }}"</p>
            </div>
        </div>
    `,
    methods: {
        formatCurrency(value) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
        },
        performSearch() {
            if (!this.searchQuery) return;

            const query = this.searchQuery.toLowerCase();

            const foundEntry = this.trackingData.find(entry => {
                const key = Object.keys(entry)[0];
                const data = entry[key];
                return key.toLowerCase().includes(query) || data.nim.includes(query);
            });

            if (foundEntry) {
                const key = Object.keys(foundEntry)[0];
                this.searchedDO = key;
                this.searchResult = foundEntry[key];
            } else {
                this.searchResult = null;
                this.searchedDO = null;
            }
        },
        clearSearch() {
            this.searchQuery = '';
            this.searchResult = null;
            this.searchedDO = null;
        },
        addStatus() {
            if (!this.newStatus) return;

            const now = new Date();
            const timeString = now.getFullYear() + '-' +
                String(now.getMonth() + 1).padStart(2, '0') + '-' +
                String(now.getDate()).padStart(2, '0') + ' ' +
                String(now.getHours()).padStart(2, '0') + ':' +
                String(now.getMinutes()).padStart(2, '0') + ':' +
                String(now.getSeconds()).padStart(2, '0');

            this.$emit('add-tracking-status', {
                doNumber: this.searchedDO,
                status: this.newStatus,
                waktu: timeString
            });

            this.newStatus = '';
        }
    }
};
