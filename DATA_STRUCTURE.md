# Data Structure

## Single Linked List

Node menyimpan ID sesi, ID halte, NEXT, dan status kunjungan. HEAD menunjuk awal, TAIL ujung, dan NEXT TAIL bernilai NULL. Traversal maju O(n), insert tail O(1) dengan TAIL, pencarian posisi O(n).

## Double Linked List

Node juga memiliki PREV. PREV HEAD dan NEXT TAIL bernilai NULL. Traversal dua arah tersedia. Pengubahan sambungan harus memperbarui sisi NEXT dan PREV.

## Circular Linked List

NEXT TAIL menunjuk HEAD. Traversal satu putaran berhenti saat kembali ke HEAD, bukan saat menemukan NULL. Counter putaran naik pada transisi tail menuju head.

## Pengelolaan node

`engine/include/list.h` mendefinisikan API. `engine/src/list.c` mengalokasikan node dengan `malloc`, menginisialisasi field secara eksplisit, dan menghapus node memakai `free`. `ll_validate` memeriksa head/tail, ukuran, posisi, sambungan, serta aturan NULL/circular. Snapshot tidak membocorkan alamat memori; pointer ditampilkan sebagai ID node atau NULL.

## Kompleksitas saat ini

| Operasi | Single | Double | Circular |
|---|---:|---:|---:|
| Insert tail | O(1) | O(1) | O(1) |
| Cari berdasarkan posisi | O(n) | O(n) | O(n) |
| Delete berdasarkan posisi | O(n) | O(n) | O(n) |
| Traversal | O(n) | O(n) | O(n) per putaran |
