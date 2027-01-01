# Aset dan lisensi

Semua berkas ada di `public/assets`. Model lingkungan punya cadangan jsDelivr yang dikunci ke commit di `src/assets/catalog.js`. Jalankan `npm run verify:assets` untuk memeriksanya.

| Sumber | Pembuat | Lisensi | Dipakai untuk |
|---|---|---|---|
| [VRoid Studio CC0 models](https://github.com/madjin/vrm-samples/tree/master/vroid/beta) | pixiv / VRoid Project | CC0 (tercatat di metadata setiap VRM) | Tujuh pelari: Vivi, Vita, Victoria Rubin, Darkness Shibu, Sakurada Fumiriya, HairSample Female, HairSample Male |
| [Universal Animation Library, Standard](https://github.com/J-Ponzo/gltf-universal-animation-library) | Quaternius | CC0 1.0 | Gerakan lari, lompat, mendarat, dan emote |
| [KayKit Halloween Bits 1.0](https://github.com/KayKit-Game-Assets/KayKit-Halloween-Bits-1.0) | Kay Lousberg | CC0 1.0 | Pohon pinus emas dan pohon kering |
| [KayKit Medieval Hexagon Pack 1.0](https://github.com/KayKit-Game-Assets/KayKit-Medieval-Hexagon-Pack-1.0) | Kay Lousberg | CC0 1.0 | Pohon, gunung, dan bangunan di Hutan Lentera |
| [Starter Kit 3D Platformer](https://github.com/KenneyNL/Starter-Kit-3D-Platformer) | Kenney | Aset CC0 1.0 | Semak, debu, efek suara |

Pelari diolah oleh `tools/build_heroes.py`: proporsi dibuat chibi, tekstur digabung, warna sebagian kostum diubah, celana pendek ditambahkan di balik rok, dan gerakan Quaternius dipindahkan ke kerangkanya. Pose meluncur dibuat di `src/character/Avatar.js`.

Arena, rintangan, tekstur, lambang bintang, dan musik dibuat khusus untuk proyek ini lewat kode. Tidak ada aset Tales Runner atau Tales Hero yang dipakai.

Pustaka: three.js 0.180.0 (MIT) dan Rapier 0.21.0 (Apache-2.0). Huruf Titan One dan Nunito (SIL OFL 1.1) dari Google Fonts.

Gambar arena di `public/assets/maps` adalah tangkapan layar dari gim ini sendiri, bukan unduhan.
