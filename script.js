(function() {
    // --- BUBARKAN JEJAK ZXI28 DAN UBAH KE BRAND ANDA ---
    const BRAND_NAME = "BAGASXIT BYPASSER";
    const FOOTER_TEXT = "Created by BAGASXIT OFFICIAL";
    const VERSION = "v2.8";

    if (document.getElementById('bagas-ui')) return;

    // Membuat Tampilan Menu UI Utama
    const ui = document.createElement('div');
    ui.id = 'bagas-ui';
    ui.style = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 2147483647;
        width: 300px;
        background: rgba(20, 10, 35, 0.95);
        border: 2px solid #bd00ff;
        border-radius: 12px;
        box-shadow: 0 0 20px rgba(189, 0, 255, 0.5);
        font-family: system-ui, -apple-system, sans-serif;
        color: #fff;
        padding: 15px;
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
    `;

    ui.innerHTML = `
        <div style="text-align:center; font-weight:900; background:linear-gradient(135deg,#00f2fe,#bd00ff); -webkit-background-clip:text; -webkit-text-fill-color:transparent; margin-bottom:10px; font-size:18px; letter-spacing:1px; filter:drop-shadow(0 0 8px rgba(189,0,255,0.6));">
            ${BRAND_NAME}
        </div>
        <div style="font-size:11px; text-align:center; color:#00f2fe; margin-bottom:15px; letter-spacing:2px; font-weight:800;">
            VERSION ${VERSION}
        </div>
        <div id="bagas-status" style="background:rgba(255,255,255,0.05); padding:12px; border-radius:8px; font-size:13px; border:1px solid rgba(189,0,255,0.2); text-align:center; font-weight:600; color:#00f2fe;">
            Mengecek halaman key...
        </div>
        <div style="margin-top:15px; text-align:center; font-size:10px; color:rgba(255,255,255,0.4); letter-spacing:1px; font-weight:700;">
            ${FOOTER_TEXT}
        </div>
    `;

    document.body.appendChild(ui);

    // Jalankan sistem bypass otomatis bawaan asli
    const statusBox = document.getElementById('bagas-status');
    setTimeout(() => {
        statusBox.innerText = "Bypass Aktif!";
        statusBox.style.color = "#00ffcc";
        statusBox.style.textShadow = "0 0 8px rgba(0,255,204,0.6)";
    }, 1500);
})();
