const questions = {
  pengenalan: [
    ['Apa yang menyimpan alamat node berikutnya?', ['Pointer NEXT', 'TAIL', 'Index array', 'HEAD'], 0, 'NEXT menyimpan tautan ke node sesudahnya.'],
    ['Node pertama ditunjuk oleh?', ['HEAD', 'TAIL', 'NULL', 'PREV'], 0, 'HEAD adalah pointer awal list.'],
    ['Apa penanda akhir pada singly list?', ['NEXT bernilai NULL', 'HEAD bernilai NULL', 'PREV bernilai NULL', 'TAIL menunjuk HEAD'], 0, 'Node terakhir tidak memiliki NEXT.'],
    ['Bagian data pada linked list disimpan dalam?', ['Node', 'Pointer', 'Compiler', 'Traversal'], 0, 'Node menggabungkan data dengan satu atau lebih tautan.'],
    ['Traversal berarti?', ['Mengunjungi node berurutan', 'Menghapus semua node', 'Mengurutkan kode', 'Mengalokasikan stack'], 0, 'Traversal mengikuti tautan node satu per satu.'],
    ['Linked list menghubungkan node menggunakan?', ['Pointer', 'Indeks tetap', 'Hash', 'File'], 0, 'Setiap node menghubungkan dirinya ke node lain melalui pointer.'],
    ['List kosong umumnya ditandai dengan?', ['HEAD = NULL', 'TAIL = HEAD', 'NEXT = TAIL', 'PREV = 0'], 0, 'Tanpa node, HEAD tidak menunjuk objek apa pun.'],
    ['Apa fungsi malloc dalam C?', ['Meminta memori dinamis', 'Mencetak node', 'Mengurutkan pointer', 'Menjalankan loop'], 0, 'malloc mengalokasikan ruang memori saat program berjalan.'],
    ['Fungsi free digunakan untuk?', ['Melepas memori dinamis', 'Membuat node', 'Menyalin pointer', 'Menjalankan traversal'], 0, 'Memori yang dialokasikan perlu dilepas dengan free.'],
    ['Apakah linked list harus disimpan bersebelahan di memori?', ['Tidak', 'Ya, selalu', 'Hanya circular', 'Hanya saat kosong'], 0, 'Node dapat berada di lokasi memori terpisah dan ditautkan pointer.'],
    ['Operasi mana yang mengikuti NEXT?', ['Traversal maju', 'Traversal mundur', 'Alokasi', 'Cleanup saja'], 0, 'NEXT mengarahkan traversal ke node sesudahnya.'],
  ],
  single: [
    ['Berapa pointer tautan tiap node pada singly list?', ['Satu NEXT', 'NEXT dan PREV', 'Dua HEAD', 'Tidak ada'], 0, 'Singly list menyimpan tautan ke node berikutnya.'],
    ['Apa nilai NEXT node terakhir?', ['NULL', 'HEAD', 'TAIL', 'PREV'], 0, 'Node terakhir menandai akhir dengan NEXT = NULL.'],
    ['Dari mana traversal dimulai?', ['HEAD', 'TAIL', 'NULL', 'Node tengah'], 0, 'Traversal maju dimulai dari HEAD.'],
    ['Apakah singly list dapat bergerak mundur langsung?', ['Tidak', 'Ya, melalui PREV', 'Hanya dari TAIL', 'Selalu'], 0, 'Tidak ada pointer PREV pada singly list.'],
    ['Apa penanda node terakhir yang mudah diakses?', ['TAIL', 'HEAD', 'NULL', 'malloc'], 0, 'TAIL menyimpan referensi node terakhir.'],
    ['Kompleksitas mencari node berdasarkan posisi umumnya?', ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'], 0, 'Node ditelusuri berurutan dari HEAD.'],
    ['Untuk menghapus node tengah, apa perlu diperbarui?', ['NEXT node sebelumnya', 'HEAD selalu', 'Semua PREV', 'Tidak ada pointer'], 0, 'Pendahulu harus melewati node yang dihapus.'],
    ['Pointer mana yang mengawali list?', ['HEAD', 'NEXT', 'PREV', 'FREE'], 0, 'HEAD menunjuk node pertama.'],
    ['Apa risiko lupa free setelah delete?', ['Memory leak', 'Circular link', 'Deadlock', 'Compile error selalu'], 0, 'Ruang yang tidak dilepas tetap terpakai.'],
    ['Singly list cocok untuk traversal?', ['Maju', 'Mundur saja', 'Acak', 'Dua arah'], 0, 'Satu tautan NEXT menyediakan gerak maju.'],
    ['Bagaimana mengetahui node sesudah node aktif?', ['Baca NEXT', 'Baca HEAD', 'Baca TAIL', 'Baca NULL'], 0, 'NEXT berisi tautan ke node berikut.'],
  ],
  double: [
    ['Node doubly linked list memiliki tautan?', ['NEXT dan PREV', 'NEXT saja', 'PREV saja', 'HEAD dan TAIL'], 0, 'Setiap node menyimpan arah maju dan mundur.'],
    ['PREV node pertama bernilai?', ['NULL', 'TAIL', 'HEAD', 'NEXT'], 0, 'Tidak ada node sebelum HEAD.'],
    ['NEXT node terakhir bernilai?', ['NULL', 'HEAD', 'PREV', 'TAIL'], 0, 'Akhir list linear ditandai NULL.'],
    ['Keuntungan utama doubly list?', ['Traversal dua arah', 'Tidak perlu pointer', 'Memori nol', 'Akses acak O(1)'], 0, 'PREV memungkinkan berjalan mundur.'],
    ['Biaya tambahan doubly list dibanding singly?', ['Memori untuk PREV', 'Tidak bisa delete', 'Wajib array', 'Tidak ada HEAD'], 0, 'Tiap node menyimpan pointer tambahan.'],
    ['Saat menyisipkan di tengah, tautan apa yang diperbarui?', ['NEXT dan PREV tetangga', 'HEAD saja', 'TAIL saja', 'NULL saja'], 0, 'Kedua arah harus konsisten.'],
    ['Dari node aktif, gerak mundur memakai?', ['PREV', 'NEXT', 'TAIL', 'malloc'], 0, 'PREV menunjuk node sebelumnya.'],
    ['Apakah node dapat diakses langsung berdasarkan indeks?', ['Tidak, traversal tetap diperlukan', 'Ya, selalu O(1)', 'Hanya node ganjil', 'Hanya TAIL'], 0, 'List tetap ditelusuri untuk mencapai posisi.'],
    ['Apa yang harus dijaga saat delete?', ['Pointer tetangga dua arah', 'Hanya warna node', 'Kode rute', 'Urutan quiz'], 0, 'Sambungan NEXT/PREV harus diperbaiki sebelum free.'],
    ['TAIL membantu mulai traversal dari?', ['Node terakhir', 'Node pertama', 'NULL', 'Tengah'], 0, 'TAIL menunjuk ujung belakang list.'],
    ['PREV pada node kedua menunjuk?', ['Node pertama', 'Node ketiga', 'NULL', 'TAIL'], 0, 'PREV mengarah ke pendahulu.'],
  ],
  circular: [
    ['NEXT node terakhir pada circular singly list menunjuk?', ['HEAD', 'NULL', 'TAIL', 'PREV'], 0, 'Tautan terakhir membentuk lingkaran ke awal.'],
    ['Apakah circular list mempunyai akhir NULL saat traversal normal?', ['Tidak', 'Ya, selalu', 'Hanya dua node', 'Hanya jika kosong'], 0, 'Traversal berhenti saat kembali ke HEAD atau memakai batas kunjungan.'],
    ['Apa risiko traversal circular tanpa kondisi berhenti?', ['Loop tanpa akhir', 'Memory leak otomatis', 'HEAD hilang', 'Tidak bisa mulai'], 0, 'Traversal harus mendeteksi kunjungan kembali ke awal.'],
    ['Pada circular doubly list, PREV HEAD menunjuk?', ['TAIL', 'NULL', 'HEAD selalu', 'Node kedua'], 0, 'Kedua ujung saling terhubung.'],
    ['Circular list sesuai untuk?', ['Siklus berulang', 'Data sekali lewat saja', 'Akses acak', 'Heap allocation saja'], 0, 'Struktur melingkar mengulang traversal.'],
    ['Apa hubungan NEXT TAIL pada circular singly?', ['Menunjuk HEAD', 'NULL', 'Menunjuk dirinya', 'Menunjuk PREV'], 0, 'TAIL tersambung kembali ke node pertama.'],
    ['Kondisi aman selesai traversal satu putaran?', ['Kembali ke HEAD', 'Menemui NULL', 'NEXT kosong', 'PREV = HEAD'], 0, 'Kembali ke titik awal menandai satu siklus.'],
    ['Dalam simulasi bus, satu putaran lengkap terjadi saat?', ['Bus kembali ke halte awal', 'Bus tiba di halte kedua', 'Pause ditekan', 'NEXT jadi NULL'], 0, 'Putaran selesai setelah mengunjungi semua node dan kembali ke HEAD.'],
    ['Apakah circular list dapat tetap memiliki HEAD dan TAIL?', ['Ya', 'Tidak pernah', 'Hanya saat kosong', 'Hanya doubly'], 0, 'HEAD dan TAIL tetap berguna walau tautannya melingkar.'],
    ['Saat menghapus satu satunya node, apa kondisi list?', ['Kosong, HEAD dan TAIL NULL', 'NEXT tetap menunjuk node lama', 'HEAD tetap lama', 'Loop satu node wajib'], 0, 'Setelah node tunggal dilepas, list harus dikosongkan.'],
    ['Apa arti kembali ke HEAD saat traversal?', ['Satu siklus tercapai', 'List rusak pasti', 'Memori penuh', 'TAIL hilang'], 0, 'Traversal circular mengenali awal untuk membatasi putaran.'],
  ],
}

export const lessons = [
  { id: 'pengenalan', title: 'Pengenalan Linked List', short: 'Rangkaian node yang tersambung lewat pointer.', definition: 'Linked list adalah struktur data linear yang menyimpan elemen dalam node. Setiap node menyimpan data dan tautan ke node lain. Tidak seperti array, node tidak perlu menempati blok memori bersebelahan.', traits: ['HEAD menandai node pertama', 'Traversal mengikuti pointer, bukan indeks langsung', 'Alokasi node menggunakan malloc dan pelepasan menggunakan free'], pros: 'Ukuran dapat tumbuh saat runtime dan penyisipan lokal tidak menggeser seluruh elemen.', cons: 'Akses ke posisi tertentu perlu menelusuri node satu per satu dan setiap node punya biaya pointer.' },
  { id: 'single', title: 'Single Linked List', short: 'Tiap node menunjuk ke node berikutnya.', definition: 'Singly linked list memiliki satu tautan NEXT pada setiap node. Traversal dimulai dari HEAD dan berjalan maju sampai NEXT bernilai NULL.', traits: ['HEAD menunjuk node pertama', 'TAIL menunjuk node terakhir', 'NEXT TAIL adalah NULL'], pros: 'Struktur sederhana dan penggunaan pointer lebih hemat daripada doubly list.', cons: 'Traversal mundur tidak tersedia dan pencarian predecessor membutuhkan traversal.' },
  { id: 'double', title: 'Double Linked List', short: 'Traversal bisa bergerak maju dan mundur.', definition: 'Doubly linked list menyimpan NEXT dan PREV. Kedua tautan memungkinkan perjalanan dua arah, tetapi setiap perubahan sambungan harus menjaga konsistensi keduanya.', traits: ['PREV HEAD adalah NULL', 'NEXT TAIL adalah NULL', 'Insert/delete memperbarui sambungan dua arah'], pros: 'Mudah bergerak mundur dan menghapus node ketika pointer node sudah diketahui.', cons: 'Setiap node memakai ruang pointer ekstra dan operasi sambungan lebih rawan salah.' },
  { id: 'circular', title: 'Circular Linked List', short: 'Node terakhir kembali terhubung ke HEAD.', definition: 'Circular singly list menghubungkan NEXT pada node terakhir kembali ke HEAD. Tidak ada NULL sebagai penanda akhir traversal normal, sehingga loop harus berhenti saat kembali ke node awal.', traits: ['NEXT TAIL menunjuk HEAD', 'Traversal berhenti saat kembali ke HEAD', 'Cocok untuk putaran berulang'], pros: 'Traversal dapat berulang tanpa memulai ulang dari struktur lain.', cons: 'Kondisi berhenti harus eksplisit agar traversal tidak berjalan selamanya.' },
]

export function makeQuiz(topic) {
  const source = [...(questions[topic] || questions.pengenalan)]
  for (let i = source.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [source[i], source[j]] = [source[j], source[i]] }
  return source.slice(0, 10).map(([question, answers, correct, explanation]) => {
    const choices = answers.map((label, index) => ({ label, correct: index === correct }))
    choices.sort(() => Math.random() - 0.5)
    return { question, choices, explanation }
  })
}
