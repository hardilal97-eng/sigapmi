// Menyusun pesan WhatsApp dari pilihan pengunjung. Tidak ada data yang disimpan.
'use strict';
{
  const $ = (id) => document.getElementById(id);
  const form = $('form'), kirim = $('kirim'), nomor = kirim.href.split('?')[0], awal = $('teks').textContent;

  const susun = () => {
    const isi = new FormData(form);
    const nama = isi.get('nama').trim(), jenis = isi.get('jenis'), kendala = isi.get('kendala').trim(), fitur = isi.getAll('fitur');
    let p = awal;
    if (nama || jenis || kendala || fitur.length) {
      p = 'Halo SigapMi' + (nama ? `, saya ${nama}.` : '.');
      if (jenis) p += `\nJenis usaha: ${jenis}`;
      if (fitur.length) p += '\n\nFitur yang saya butuhkan:\n' + fitur.map((f) => `- ${f}`).join('\n');
      if (kendala) p += `\n\nKendala atau kebutuhan lain: ${kendala}`;
      p += '\n\nBoleh minta rincian harganya?';
    }
    $('teks').textContent = p;
    kirim.href = `${nomor}?text=${encodeURIComponent(p)}`;
  };
  form.addEventListener('input', susun);
  form.addEventListener('submit', (e) => { e.preventDefault(); kirim.focus(); });

  // Tombol di contoh aplikasi langsung mengisi jenis usaha dan fiturnya.
  for (const a of document.querySelectorAll('[data-fitur]')) a.addEventListener('click', () => {
    const pilih = a.dataset.fitur.split(',');
    $('jenis').value = a.dataset.usaha;
    for (const c of form.querySelectorAll('[name=fitur]')) c.checked = pilih.includes(c.value);
    susun();
  });
  susun();
}
