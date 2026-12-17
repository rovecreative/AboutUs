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
    const nama = clean_(d.nama, 80), wa = clean_(d.wa, 25);
    if (!nama || !wa) return out_({ ok: false });
    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const ss = SpreadsheetApp.openById(PropertiesService.getScriptProperties().getProperty('SHEET_ID'));
      ss.getSheetByName(TAB).appendRow([
        new Date(), nama, "'" + wa.replace(/^'/, ''), clean_(d.email, 120), clean_(d.produk, 120), clean_(d.halaman, 40),
        clean_(d.harga, 60), clean_(d.tujuan, 30), 'Klik beli', ''
      ]);
    } finally { lock.releaseLock(); }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false });
  }
}

function doGet() { return out_({ ok: true, app: 'Rove Creative — Dapur' }); }

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
