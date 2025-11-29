const StatusBadge = {
    props: ['status', 'type'],
    template: `
        <span :class="badgeClass">
            <i v-if="icon" :class="icon" class="mr-1.5 text-[10px]"></i>
            {{ label }}
        </span>
    `,
    computed: {
        badgeClass() {
            const base = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border";
            if (this.type === 'stock') {
                if (this.status === 'aman') return `${base} bg-green-50 text-green-700 border-green-200`;
                if (this.status === 'menipis') return `${base} bg-amber-50 text-amber-700 border-amber-200`;
                return `${base} bg-red-50 text-red-700 border-red-200`;
            } else {
                // Tracking status
                if (this.status === 'Selesai' || this.status.includes('Diterima')) return `${base} bg-blue-50 text-blue-700 border-blue-200`;
                return `${base} bg-slate-100 text-slate-700 border-slate-200`;
            }
        },
        label() {
            if (this.type === 'stock') {
                if (this.status === 'aman') return 'Aman';
                if (this.status === 'menipis') return 'Menipis';
                return 'Kosong';
            }
            return this.status;
        },
        icon() {
            if (this.type === 'stock') {
                if (this.status === 'aman') return 'fa-solid fa-check';
                if (this.status === 'menipis') return 'fa-solid fa-triangle-exclamation';
                return 'fa-solid fa-xmark';
            }
            return 'fa-solid fa-location-dot';
        }
    }
};
