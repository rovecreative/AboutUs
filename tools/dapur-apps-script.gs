/**
 * Rove Creative — Dapur
 * Menerima data "klik Beli" dari rovecreative.id dan menyimpannya ke Google Sheets.
 * Jalankan fungsi setup() sekali, lalu Deploy sebagai Web app (Execute as: Me, Who has access: Anyone).
 */
const TAB = 'Pesanan';
const HEAD = ['Waktu', 'Nama', 'WhatsApp', 'Email', 'Produk', 'Halaman', 'Harga', 'Lanjut ke', 'Status', 'Catatan'];

function setup() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('SHEET_ID');
  let ss = id ? SpreadsheetApp.openById(id) : null;
  if (!ss) {
    ss = SpreadsheetApp.create('Rove Creative — Dapur');
    props.setProperty('SHEET_ID', ss.getId());
  }
  let sh = ss.getSheetByName(TAB) || ss.getSheets()[0];
  sh.setName(TAB);
  sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight('bold').setBackground('#FFCD2E');
  sh.setFrozenRows(1);
  sh.setColumnWidths(1, HEAD.length, 150);
  sh.getRange('A:A').setNumberFormat('dd/MM/yyyy HH:mm');
  sh.getRange('C:C').setNumberFormat('@');
  const rule = SpreadsheetApp.newDataValidation()
    .requireValueInList(['Klik beli', 'Sudah dihubungi', 'Sudah bayar', 'Batal'], true).build();
  sh.getRange(2, 9, 1000, 1).setDataValidation(rule);

  let rs = ss.getSheetByName('Ringkasan') || ss.insertSheet('Ringkasan', 0);
  rs.clear();
  rs.getRange('A1').setValue('Ringkasan Dapur Rove Creative').setFontWeight('bold').setFontSize(14);
  rs.getRange('A3:D3').setValues([['Produk', 'Klik beli', 'Sudah bayar', 'Konversi']]).setFontWeight('bold').setBackground('#FFCD2E');
  rs.getRange('A4').setFormula('=IFERROR(SORT(UNIQUE(FILTER(Pesanan!E2:E, Pesanan!E2:E<>""))), "Belum ada data")');
  for (let r = 4; r <= 30; r++) {
    rs.getRange('B' + r).setFormula('=IF(A' + r + '="","",COUNTIF(Pesanan!E:E,A' + r + '))');
    rs.getRange('C' + r).setFormula('=IF(A' + r + '="","",COUNTIFS(Pesanan!E:E,A' + r + ',Pesanan!I:I,"Sudah bayar"))');
    rs.getRange('D' + r).setFormula('=IF(OR(A' + r + '="",B' + r + '=0),"",C' + r + '/B' + r + ')');
  }
  rs.getRange('D4:D30').setNumberFormat('0%');
  rs.getRange('F3:G3').setValues([['Periode', 'Klik beli']]).setFontWeight('bold').setBackground('#FFCD2E');
  rs.getRange('F4:G6').setValues([
    ['Hari ini', '=COUNTIFS(Pesanan!A:A,">="&TODAY())'],
    ['7 hari terakhir', '=COUNTIFS(Pesanan!A:A,">="&TODAY()-6)'],
    ['Semua', '=COUNTA(Pesanan!B2:B)']
  ]);
  rs.setColumnWidth(1, 220);
  rs.setColumnWidth(6, 140);
  return ss.getUrl();
}

function clean_(v, max) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max || 200);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.web) return out_({ ok: true });            // honeypot: bot
    const nama = clean_(d.nama, 80), wa = clean_(d.wa, 25), email = String(d.email || '').trim().slice(0, 120);
    if (!nama || !wa || !EMAIL_RE.test(email)) return out_({ ok: false });
    let row = 0;
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
      const sh = ss.getSheetByName(TAB);
      sh.appendRow([
        new Date(), nama, "'" + wa.replace(/^'/, ''), clean_(email, 120), clean_(d.produk, 120), clean_(d.halaman, 40),
        clean_(d.harga, 60), clean_(d.tujuan, 30), 'Klik beli', ''
      ]);
      row = sh.getLastRow();
    } finally { lock.releaseLock(); }
    let note = 'Email konfirmasi terkirim';
    try { kirimKonfirmasi_(email, nama, String(d.produk || '').slice(0, 120)); }
    catch (err) { note = 'Email konfirmasi gagal: ' + String(err).slice(0, 80); }
    try {
      SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'))
        .getSheetByName(TAB).getRange(row, 10).setValue(note);
    } catch (err) {}
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false });
  }
}

const EMAIL_RE = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']{2,}$/;
const WA_ROVE = '6285111356135';

function esc_(v) {
  return String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function kirimKonfirmasi_(email, nama, produk) {
  const wa = 'https://wa.me/' + WA_ROVE + '?text=' + encodeURIComponent('Halo Rove Creative! Saya ' + nama + ', tadi sudah mengisi formulir untuk ' + produk + '.');
  const html =
    '<div style="font-family:Arial,Helvetica,sans-serif;max-width:560px;margin:0 auto;color:#111">' +
    '<div style="background:#000;padding:22px 28px;border-radius:14px 14px 0 0">' +
    '<span style="color:#FFCD2E;font-size:20px;font-weight:bold">Rove Creative</span></div>' +
    '<div style="border:1px solid #eee;border-top:0;padding:28px;border-radius:0 0 14px 14px">' +
    '<p style="font-size:16px;margin:0 0 14px">Halo ' + esc_(nama) + ',</p>' +
    '<p style="font-size:15px;line-height:1.6;margin:0 0 14px">Terima kasih sudah tertarik dengan <b>' + esc_(produk) + '</b>. ' +
    'Data kamu sudah kami terima, dan tim Rove Creative akan menghubungi kamu lewat WhatsApp untuk membahas jadwal, detail, dan pembayarannya.</p>' +
    '<p style="font-size:15px;line-height:1.6;margin:0 0 22px">Kalau ingin ngobrol lebih cepat, langsung chat kami:</p>' +
    '<a href="' + wa + '" style="display:inline-block;background:#FFCD2E;color:#000;text-decoration:none;font-weight:bold;padding:13px 24px;border-radius:999px">Chat Rove Creative di WhatsApp</a>' +
    '<p style="font-size:13px;color:#666;line-height:1.6;margin:26px 0 0">Capture. Create. Empower.<br>Rove Creative · Jakarta · <a href="https://rovecreative.id" style="color:#666">rovecreative.id</a></p>' +
    '<p style="font-size:12px;color:#999;line-height:1.5;margin:14px 0 0">Kamu menerima email ini karena mengisi formulir pesanan di rovecreative.id. Kalau bukan kamu, abaikan saja email ini.</p>' +
    '</div></div>';
  MailApp.sendEmail({
    to: email,
    subject: 'Terima kasih, ' + nama + '! Pesanan ' + produk + ' sudah kami terima',
    htmlBody: html,
    body: 'Halo ' + nama + ',\n\nTerima kasih sudah tertarik dengan ' + produk + '. Data kamu sudah kami terima, dan tim Rove Creative akan menghubungi kamu lewat WhatsApp.\n\nChat kami: ' + wa + '\n\nRove Creative - rovecreative.id',
    name: 'Rove Creative',
    replyTo: 'studiosrove@gmail.com'
  });
}

/** Jalankan sekali dari editor untuk memberi izin kirim email. */
function cekIzinEmail() {
  return MailApp.getRemainingDailyQuota();
}

function doGet() { return out_({ ok: true, app: 'Rove Creative — Dapur' }); }

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
