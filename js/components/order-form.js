const OrderForm = {
    props: ['paketList', 'pengirimanList', 'upbjjList'],
    data() {
        return {
            form: {
                nim: '',
                nama: '',
                ekspedisi: '',
                paket: null,
                tanggalKirim: ''
            }
        };
    },
    template: `
        <div class="max-w-2xl mx-auto">
            <div class="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
                <div class="bg-blue-600 px-6 py-4 border-b border-blue-700">
                    <h2 class="text-xl font-bold text-white flex items-center">
                        <i class="fa-solid fa-file-invoice mr-3"></i>
                        Formulir Pemesanan
                    </h2>
                    <p class="text-blue-100 text-sm mt-1">Buat Delivery Order (DO) baru untuk mahasiswa.</p>
                </div>

                <div class="p-6 space-y-6">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">NIM Mahasiswa</label>
                            <div class="relative rounded-md shadow-sm">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fa-solid fa-id-card text-slate-400 text-sm"></i>
                                </div>
                                <input v-model="form.nim" type="number" class="block w-full pl-10 rounded-lg border-slate-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="123456789">
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-slate-700 mb-1">Nama Lengkap</label>
                            <div class="relative rounded-md shadow-sm">
                                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <i class="fa-solid fa-user text-slate-400 text-sm"></i>
                                </div>
                                <input v-model="form.nama" class="block w-full pl-10 rounded-lg border-slate-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm" placeholder="Nama Mahasiswa">
                            </div>
                        </div>
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1">Ekspedisi Pengiriman</label>
                        <select v-model="form.ekspedisi" class="block w-full rounded-lg border-slate-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                            <option value="">Pilih Ekspedisi</option>
                            <option v-for="p in pengirimanList" :value="p.nama">{{ p.nama }}</option>
                        </select>
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1">Pilih Paket Bahan Ajar</label>
                        <select v-model="form.paket" class="block w-full rounded-lg border-slate-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                            <option :value="null">Pilih Paket</option>
                            <option v-for="p in paketList" :value="p">{{ p.kode }} - {{ p.nama }}</option>
                        </select>
                    </div>

                    <!-- Paket Detail Preview -->
                    <div v-if="form.paket" class="bg-blue-50 rounded-xl p-4 border border-blue-100 animate-fade-in-down">
                        <div class="flex items-start">
                            <div class="flex-shrink-0">
                                <i class="fa-solid fa-box-open text-blue-600 mt-0.5"></i>
                            </div>
                            <div class="ml-3 w-full">
                                <h4 class="text-sm font-medium text-blue-900">Detail Isi Paket</h4>
                                <div class="mt-2 text-sm text-blue-700">
                                    <ul class="list-disc pl-5 space-y-1">
                                        <li v-for="mk in form.paket.isi">{{ mk }}</li>
                                    </ul>
                                </div>
                                <div class="mt-3 flex justify-between items-center border-t border-blue-200 pt-2">
                                    <span class="text-xs text-blue-600 font-medium uppercase">Total Harga</span>
                                    <span class="text-lg font-bold text-blue-800">{{ formatCurrency(form.paket.harga) }}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label class="block text-sm font-medium text-slate-700 mb-1">Tanggal Kirim</label>
                        <div class="flex gap-2">
                            <input type="date" v-model="form.tanggalKirim" class="block w-full rounded-lg border-slate-300 focus:ring-blue-500 focus:border-blue-500 sm:text-sm">
                            <button @click="setToday" class="inline-flex items-center px-3 py-2 border border-slate-300 shadow-sm text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                Hari Ini
                            </button>
                        </div>
                        <p v-if="form.tanggalKirim" class="mt-1 text-xs text-slate-500">
                            Terformat: {{ formattedDate }}
                        </p>
                    </div>
                </div>

                <div class="bg-slate-50 px-6 py-4 border-t border-slate-200 flex justify-end">
                    <button @click="submitOrder" :disabled="!isValid" :class="['w-full sm:w-auto inline-flex justify-center items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-base font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all', isValid ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/30' : 'bg-slate-300 cursor-not-allowed']">
                        <i class="fa-solid fa-paper-plane mr-2"></i>
                        Buat Pesanan
                    </button>
                </div>
            </div>
        </div>
    `,
    computed: {
        isValid() {
            return this.form.nim && this.form.nama && this.form.ekspedisi && this.form.paket && this.form.tanggalKirim;
        },
        formattedDate() {
            if (!this.form.tanggalKirim) return '';
            const date = new Date(this.form.tanggalKirim);
            return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
        }
    },
    mounted() {
        window.addEventListener('keyup', this.handleGlobalEnter);
    },
    beforeUnmount() {
        window.removeEventListener('keyup', this.handleGlobalEnter);
    },
    methods: {
        formatCurrency(value) {
            return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(value);
        },
        setToday() {
            const now = new Date();
            this.form.tanggalKirim = now.toISOString().split('T')[0];
        },
        handleGlobalEnter(e) {
            if (e.key === 'Enter' && this.isValid && this.$el.offsetParent !== null) {
                this.submitOrder();
            }
        },
        generateDONumber() {
            const year = new Date().getFullYear();
            const seq = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
            return `DO${year}-${seq}`;
        },
        submitOrder() {
            if (!this.isValid) return;

            const doNumber = this.generateDONumber();

            this.$emit('create-order', {
                doNumber: doNumber,
                nim: this.form.nim,
                nama: this.form.nama,
                ekspedisi: this.form.ekspedisi,
                paket: this.form.paket,
                tanggalKirim: this.formattedDate,
                total: this.form.paket.harga
            });

            this.form = {
                nim: '',
                nama: '',
                ekspedisi: '',
                paket: null,
                tanggalKirim: ''
            };
        }
    }
};
