<?php
/**
 * Bộ đếm lượt truy cập cho BẢN THỬ (hosting tĩnh LiteSpeed). scripts/deploy-ban-thu.sh chép file này vào out/dem.php.
 *
 *   GET /dem.php          → chỉ đọc số liệu (và đánh dấu "đang xem")
 *   GET /dem.php?moi=1    → tính thêm 1 lượt (trình duyệt gửi 1 lần mỗi phiên, xem components/DemLuotTruyCap.tsx)
 *   GET /dem.php?chuoi=1  → thêm "ngay": {"YYYY-MM-DD": số lượt} của 30 ngày gần nhất (trang /quan-tri/so-lieu);
 *                           không tính lượt, không đánh dấu "đang xem". Chỉ là số đếm tổng hợp, không có dữ liệu cá nhân.
 * Trả JSON: {"tong":…, "homNay":…, "dangXem":…[, "ngay":{…}]}
 *
 * Dữ liệu nằm NGOÀI thư mục web (…/domains/<tên miền>/dem-luot/), vì cron deploy chạy `git clean -fdx`
 * trong public_html sẽ xoá mọi file lạ. Không lưu IP: chỉ băm IP+trình duyệt+ngày để đếm "đang xem" trong 5 phút.
 *
 * Chống bơm số và làm phình tệp (ai cũng gọi được địa chỉ này):
 * - một IP tối đa GIOI_HAN_IP lượt mới mỗi ngày (đặt rộng vì cả trường ra mạng chung vài IP);
 * - danh sách "đang xem" và danh sách IP trong ngày giữ tối đa GIOI_HAN_KHACH mục — đầy thì lượt mới không được ghi nhận.
 * Không chống đếm trùng theo IP+trình duyệt: điện thoại cùng đời trong mạng trường trùng nhau, sẽ đếm thiếu
 * (trình duyệt đã tự chỉ gửi ?moi=1 một lần mỗi phiên).
 */
const GIOI_HAN_KHACH = 5000;
const GIOI_HAN_IP = 2000;
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');

date_default_timezone_set('Asia/Ho_Chi_Minh');
$thuMuc = dirname(__DIR__) . '/dem-luot';
if (!is_dir($thuMuc) && !@mkdir($thuMuc, 0700, true)) { http_response_code(500); echo '{"loi":"khong-tao-duoc-thu-muc"}'; exit; }

$tep = $thuMuc . '/so-lieu.json';
$f = @fopen($tep, 'c+');
if (!$f) { http_response_code(500); echo '{"loi":"khong-mo-duoc-tep"}'; exit; }
flock($f, LOCK_EX);
$d = json_decode(stream_get_contents($f) ?: '', true);
if (!is_array($d)) $d = ['tong' => 0, 'ngay' => [], 'dangXem' => []];

$homNay = date('Y-m-d');
$bayGio = time();
$ua = $_SERVER['HTTP_USER_AGENT'] ?? '';
$laBot = $ua === '' || preg_match('/bot|crawl|spider|slurp|facebookexternalhit|preview|curl|wget|python|headless/i', $ua);

// "Đang xem": khách có lượt gọi trong 5 phút gần nhất.
$dangXem = array_filter(is_array($d['dangXem'] ?? null) ? $d['dangXem'] : [], fn($t) => $bayGio - $t < 300);
// Số lượt mới theo IP (băm kèm ngày, qua ngày là bỏ).
$theoIp = ($d['ipNgay'] ?? '') === $homNay && is_array($d['theoIp'] ?? null) ? $d['theoIp'] : [];
$xemChuoi = isset($_GET['chuoi']);
if (!$laBot && !$xemChuoi) {
  $ip = $_SERVER['REMOTE_ADDR'] ?? '';
  $khach = substr(hash('sha256', $ip . '|' . $ua . '|' . $homNay), 0, 16);
  $khoaIp = substr(hash('sha256', $ip . '|' . $homNay), 0, 16);
  if (isset($dangXem[$khach]) || count($dangXem) < GIOI_HAN_KHACH) $dangXem[$khach] = $bayGio;
  if (isset($_GET['moi']) && (int)($theoIp[$khoaIp] ?? 0) < GIOI_HAN_IP && (isset($theoIp[$khoaIp]) || count($theoIp) < GIOI_HAN_KHACH)) {
    $theoIp[$khoaIp] = (int)($theoIp[$khoaIp] ?? 0) + 1;
    $d['tong'] = (int)($d['tong'] ?? 0) + 1;
    $d['ngay'][$homNay] = (int)($d['ngay'][$homNay] ?? 0) + 1;
  }
}
$d['theoIp'] = $theoIp;
$d['ipNgay'] = $homNay;
$d['dangXem'] = $dangXem;
// Giữ số theo ngày 400 ngày gần nhất (đủ xem lại cả năm học).
if (count($d['ngay'] ?? []) > 400) { ksort($d['ngay']); $d['ngay'] = array_slice($d['ngay'], -400, null, true); }

ftruncate($f, 0); rewind($f);
fwrite($f, json_encode($d));
fflush($f); flock($f, LOCK_UN); fclose($f);

$traVe = ['tong' => $d['tong'], 'homNay' => (int)($d['ngay'][$homNay] ?? 0), 'dangXem' => max($xemChuoi ? 0 : 1, count($dangXem))];
if ($xemChuoi) {
  // Chỉ trả các ngày từ khi bộ đếm bắt đầu có số (ngày trước đó không có dữ liệu, không phải 0 lượt).
  $cacNgay = array_keys($d['ngay'] ?? []);
  $dauTien = $cacNgay ? min($cacNgay) : $homNay;
  $chuoi = [];
  for ($i = 29; $i >= 0; $i--) {
    $n = date('Y-m-d', strtotime("-$i day", $bayGio));
    if ($n >= $dauTien) $chuoi[$n] = (int)($d['ngay'][$n] ?? 0);
  }
  $traVe['ngay'] = $chuoi;
}
echo json_encode($traVe);
