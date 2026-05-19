const slug = "budi-siti";
const url_api = `http://undanganv2-app.test/api/invitations/${slug}`;

async function getDataUndangan(){
    try{
        const response =await fetch(url_api, {
            method: "GET",
            headers: {
                "accept": "application/json",
            },
        });

        const hasil = await response.json();


        if (response.ok) {
            tampilkanData(hasil.data);
        }
        else{
            console.error("Gagal mendapatkan data undangan:", hasil.message);
        }
    }catch (error){
        console.error("terjadi kesalahan saat mengambil data", error);
    }
}
function tampilkanData(data) {
    // ==========================================
    // 1. DATA IDENTITAS & SLUG (TEXT)
    // ==========================================
    document.getElementById("slug").textContent = data.slug;
    document.getElementById("tema").textContent = data.tema;

    // ==========================================
    // 2. DATA MEMPELAI (TEXT)
    // ==========================================
    // Mempelai Pria
    document.getElementById("nama-pria").textContent = data.fullname_pria;
    document.getElementById("panggilan-pria").textContent = data.nickname_pria;
    document.getElementById("ayah-pria").textContent = data.ayah_pria;
    document.getElementById("ibu-pria").textContent = data.ibu_pria;

    // Mempelai Wanita
    document.getElementById("nama-wanita").textContent = data.fullname_wanita;
    document.getElementById("panggilan-wanita").textContent = data.nickname_wanita;
    document.getElementById("ayah-wanita").textContent = data.ayah_wanita;
    document.getElementById("ibu-wanita").textContent = data.ibu_wanita;

    // ==========================================
    // 3. DATA ACARA & LOKASI (TEXT)
    // ==========================================
    document.getElementById("lokasi-akad").textContent = data.lokasi_akad;
    document.getElementById("lokasi-resepsi").textContent = data.lokasi_resepsi;

    // ==========================================
    // 4. DATA TANGGAL & WAKTU (TEXT)
    // ==========================================
    // Tips: Format dari Laravel adalah 'YYYY-MM-DD HH:mm:ss' (misal: 2026-12-12 08:00:00)
    document.getElementById("waktu-akad").textContent = data.waktu_akad;
    document.getElementById("waktu-resepsi").textContent = data.waktu_resepsi;

    // ==========================================
    // 5. DATA LINK MAPS (MENGUBAH ATRIBUT HREF)
    // ==========================================
    // Catatan: Khusus link, kita ubah '.href'-nya agar tombolnya bisa diklik oleh tamu
    document.getElementById("link-map-akad").href = data.link_map_akad;
    document.getElementById("link-map-resepsi").href = data.link_map_resepsi;
}


getDataUndangan();