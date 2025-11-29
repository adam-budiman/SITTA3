const AppModal = {
    data() {
        return {
            isVisible: false,
            title: '',
            message: '',
            onConfirm: null,
            showCancel: true
        };
    },
    template: `
        <div v-if="isVisible" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true">
            <!-- Backdrop -->
            <div class="fixed inset-0 bg-slate-900/50 backdrop-blur-sm transition-opacity" @click="close"></div>

            <!-- Modal Panel -->
            <div class="relative bg-white rounded-2xl shadow-xl max-w-sm w-full overflow-hidden transform transition-all scale-100">
                <div class="p-6">
                    <div class="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4" v-if="showCancel">
                        <i class="fa-solid fa-triangle-exclamation text-red-600 text-xl"></i>
                    </div>
                    <div class="text-center">
                        <h3 class="text-lg font-semibold text-slate-900" id="modal-title">{{ title }}</h3>
                        <div class="mt-2">
                            <p class="text-sm text-slate-500">{{ message }}</p>
                        </div>
                    </div>
                </div>
                <div class="bg-slate-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse gap-2">
                    <button @click="confirm" type="button" class="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-red-600 text-base font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 sm:ml-3 sm:w-auto sm:text-sm transition-colors">
                        Konfirmasi
                    </button>
                    <button v-if="showCancel" @click="close" type="button" class="mt-3 w-full inline-flex justify-center rounded-lg border border-slate-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-colors">
                        Batal
                    </button>
                </div>
            </div>
        </div>
    `,
    methods: {
        open(options) {
            this.title = options.title || 'Konfirmasi';
            this.message = options.message || 'Apakah Anda yakin?';
            this.onConfirm = options.onConfirm;
            this.showCancel = options.showCancel !== false;
            this.isVisible = true;
        },
        close() {
            this.isVisible = false;
        },
        confirm() {
            if (this.onConfirm) this.onConfirm();
            this.close();
        }
    }
};
