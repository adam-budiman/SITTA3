const StockTable = {
    props: ['items', 'upbjjList', 'kategoriList'],
    data() {
        return {
            filters: {
                upbjj: '',
                kategori: '',
                stockWarning: false
            },
            sortBy: 'judul',
            sortDesc: false,
            editMode: null,
            editForm: {},
            isAdding: false,
            newForm: {
                kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: ''
            }
        };
    },
    template: `
        <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <!-- Header -->
            <div class="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
                <div>
                    <h2 class="text-lg font-bold text-slate-800">Daftar Stok Bahan Ajar</h2>
                    <p class="text-sm text-slate-500">Kelola inventaris bahan ajar UT</p>
                </div>
                <button @click="toggleAdd" class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors">
                    <i :class="['fa-solid mr-2', isAdding ? 'fa-xmark' : 'fa-plus']"></i>
                    {{ isAdding ? 'Batal' : 'Tambah Baru' }}
                </button>
            </div>

            <!-- Add Form -->
            <div v-if="isAdding" class="bg-blue-50/50 border-b border-blue-100 p-6 animate-fade-in-down">
                <h4 class="text-sm font-semibold text-blue-900 uppercase tracking-wider mb-4">Tambah Bahan Ajar Baru</h4>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <input v-model="newForm.kode" placeholder="Kode MK" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                    <input v-model="newForm.judul" placeholder="Judul MK" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                    <select v-model="newForm.kategori" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                        <option value="">Pilih Kategori</option>
                        <option v-for="k in kategoriList" :value="k">{{ k }}</option>
                    </select>
                    <select v-model="newForm.upbjj" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                        <option value="">Pilih UPBJJ</option>
                        <option v-for="u in upbjjList" :value="u">{{ u }}</option>
                    </select>
                    <input v-model="newForm.lokasiRak" placeholder="Rak" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                    <input type="number" v-model.number="newForm.harga" placeholder="Harga" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                    <div class="grid grid-cols-2 gap-2">
                        <input type="number" v-model.number="newForm.qty" placeholder="Stok" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                        <input type="number" v-model.number="newForm.safety" placeholder="Safety" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                    </div>
                    <div class="lg:col-span-4 flex gap-2">
                        <input v-model="newForm.catatanHTML" placeholder="Catatan (HTML allowed)" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" @keyup.enter="saveNew">
                        <button @click="saveNew" class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">Simpan</button>
                    </div>
                </div>
            </div>

            <!-- Filters -->
            <div class="p-4 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
                <div class="flex flex-wrap gap-3 w-full lg:w-auto">
                    <div class="w-full sm:w-auto">
                        <select v-model="filters.upbjj" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                            <option value="">Semua UPBJJ</option>
                            <option v-for="u in upbjjList" :value="u">{{ u }}</option>
                        </select>
                    </div>
                    
                    <div class="w-full sm:w-auto" v-if="filters.upbjj">
                        <select v-model="filters.kategori" class="block w-full rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                            <option value="">Semua Kategori</option>
                            <option v-for="k in kategoriList" :value="k">{{ k }}</option>
                        </select>
                    </div>

                    <div class="flex items-center h-9">
                        <input id="stockWarning" type="checkbox" v-model="filters.stockWarning" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded">
                        <label for="stockWarning" class="ml-2 block text-sm text-slate-700">
                            Perlu Re-order
                        </label>
                    </div>
                </div>

                <div class="flex gap-3 w-full lg:w-auto">
                    <select v-model="sortBy" class="block w-full lg:w-40 rounded-lg border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                        <option value="judul">Urut: Judul</option>
                        <option value="qty">Urut: Stok</option>
                        <option value="harga">Urut: Harga</option>
                    </select>
                    <button @click="resetFilters" class="inline-flex items-center px-3 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Reset
                    </button>
                </div>
            </div>

            <!-- Table -->
            <div class="overflow-x-auto">
                <table class="min-w-full divide-y divide-slate-200">
                    <thead class="bg-slate-50">
                        <tr>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Kode / Judul</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Kategori</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">UPBJJ</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Rak</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Harga</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Stok</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Safety</th>
                            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                            <th scope="col" class="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Aksi</th>
                        </tr>
                    </thead>
                    <tbody class="bg-white divide-y divide-slate-200">
                        <tr v-for="item in filteredItems" :key="item.kode" class="hover:bg-slate-50 transition-colors">
                            <td class="px-6 py-4 whitespace-nowrap">
                                <div v-if="editMode !== item.kode">
                                    <div class="text-sm font-medium text-slate-900">{{ item.kode }}</div>
                                    <div class="text-sm text-slate-500 truncate max-w-xs">{{ item.judul }}</div>
                                </div>
                                <div v-else class="space-y-2">
                                    <input v-model="editForm.kode" disabled class="block w-full rounded-md border-slate-300 bg-slate-100 text-xs">
                                    <input v-model="editForm.judul" class="block w-full rounded-md border-slate-300 text-xs">
                                </div>
                            </td>

                            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                <span v-if="editMode !== item.kode">{{ item.kategori }}</span>
                                <select v-else v-model="editForm.kategori" class="block w-full rounded-md border-slate-300 text-xs">
                                    <option v-for="k in kategoriList" :value="k">{{ k }}</option>
                                </select>
                            </td>

                            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                <span v-if="editMode !== item.kode">{{ item.upbjj }}</span>
                                <select v-else v-model="editForm.upbjj" class="block w-full rounded-md border-slate-300 text-xs">
                                    <option v-for="u in upbjjList" :value="u">{{ u }}</option>
                                </select>
                            </td>

                            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                <span v-if="editMode !== item.kode">{{ item.lokasiRak }}</span>
                                <input v-else v-model="editForm.lokasiRak" class="block w-full rounded-md border-slate-300 text-xs">
                            </td>

                            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                <span v-if="editMode !== item.kode">{{ formatCurrency(item.harga) }}</span>
                                <input v-else type="number" v-model.number="editForm.harga" class="block w-full rounded-md border-slate-300 text-xs">
                            </td>

                            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500 font-medium">
                                <span v-if="editMode !== item.kode">{{ item.qty }}</span>
                                <input v-else type="number" v-model.number="editForm.qty" class="block w-full rounded-md border-slate-300 text-xs">
                            </td>

                            <td class="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                <span v-if="editMode !== item.kode">{{ item.safety }}</span>
                                <input v-else type="number" v-model.number="editForm.safety" class="block w-full rounded-md border-slate-300 text-xs">
                            </td>

                            <td class="px-6 py-4 whitespace-nowrap">
                                <div class="group relative flex items-center">
                                    <status-badge :status="getStockStatus(item)" type="stock"></status-badge>
                                    <!-- Tooltip -->
                                    <div v-if="item.catatanHTML" class="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                                        <div class="bg-slate-800 text-white text-xs rounded py-1 px-2 whitespace-nowrap shadow-lg" v-html="item.catatanHTML"></div>
                                        <div class="w-2 h-2 bg-slate-800 transform rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-1"></div>
                                    </div>
                                </div>
                            </td>
                            
                            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <div v-if="editMode !== item.kode" class="flex justify-end gap-2">
                                    <button @click="startEdit(item)" class="text-blue-600 hover:text-blue-900 bg-blue-50 p-1.5 rounded-md transition-colors"><i class="fa-solid fa-pen-to-square"></i></button>
                                    <button @click="confirmDelete(item)" class="text-red-600 hover:text-red-900 bg-red-50 p-1.5 rounded-md transition-colors"><i class="fa-solid fa-trash-can"></i></button>
                                </div>
                                <div v-else class="flex flex-col gap-2">
                                    <button @click="saveEdit" class="text-green-600 hover:text-green-900 text-xs uppercase font-bold">Simpan</button>
                                    <button @click="cancelEdit" class="text-slate-400 hover:text-slate-600 text-xs uppercase">Batal</button>
                                </div>
                            </td>
                        </tr>
                        <tr v-if="filteredItems.length === 0">
                            <td colspan="9" class="px-6 py-10 text-center text-slate-500">
                                <i class="fa-regular fa-folder-open text-4xl mb-3 text-slate-300 block"></i>
                                Tidak ada data bahan ajar yang ditemukan.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    `,
    computed: {
        filteredItems() {
            let result = this.items.slice();
            if (this.filters.upbjj) result = result.filter(i => i.upbjj === this.filters.upbjj);
            if (this.filters.upbjj && this.filters.kategori) result = result.filter(i => i.kategori === this.filters.kategori);
            if (this.filters.stockWarning) result = result.filter(i => i.qty < i.safety || i.qty === 0);
            result.sort((a, b) => {
                let valA = a[this.sortBy];
                let valB = b[this.sortBy];
                if (typeof valA === 'string') valA = valA.toLowerCase();
                if (typeof valB === 'string') valB = valB.toLowerCase();
                if (valA < valB) return this.sortDesc ? 1 : -1;
                if (valA > valB) return this.sortDesc ? -1 : 1;
                return 0;
            });
            return result;
        }
    },
    methods: {
        formatCurrency(value) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
        },
        getStockStatus(item) {
            if (item.qty === 0) return 'kosong';
            if (item.qty < item.safety) return 'menipis';
            return 'aman';
        },
        resetFilters() {
            this.filters.upbjj = '';
            this.filters.kategori = '';
            this.filters.stockWarning = false;
            this.sortBy = 'judul';
        },
        toggleAdd() {
            this.isAdding = !this.isAdding;
            if (!this.isAdding) this.newForm = { kode: '', judul: '', kategori: '', upbjj: '', lokasiRak: '', harga: 0, qty: 0, safety: 0, catatanHTML: '' };
        },
        saveNew() {
            if (!this.newForm.kode || !this.newForm.judul) {
                alert('Kode dan Judul harus diisi!');
                return;
            }
            this.$emit('add-stock', { ...this.newForm });
            this.toggleAdd();
        },
        startEdit(item) {
            this.editMode = item.kode;
            this.editForm = JSON.parse(JSON.stringify(item));
        },
        cancelEdit() {
            this.editMode = null;
            this.editForm = {};
        },
        saveEdit() {
            this.$emit('update-stock', this.editForm);
            this.editMode = null;
        },
        confirmDelete(item) {
            this.$root.$refs.modal.open({
                title: 'Hapus Bahan Ajar',
                message: `Apakah Anda yakin ingin menghapus ${item.judul}?`,
                onConfirm: () => {
                    this.$emit('delete-stock', item.kode);
                }
            });
        }
    }
};
