/* Khung tin mới – Khoa Cơ khí, Trường CĐ Kỹ thuật Cao Thắng. Sinh tự động lúc dựng web (lib/nhung-tin.ts) — không sửa tay.
   Cách nhúng: <div id="ck-tin-moi" data-so-tin="8"></div><script src="<gốc web mới>/nhung/tin-moi.js" defer></script>
   Tuỳ chọn trên thẻ div: data-so-tin (1–30, mặc định 8), data-loai (vd "thong-bao,hoat-dong"), data-anh="1" (hiện ảnh), data-tieu-de (đổi tiêu đề, "" để ẩn). */
(function () {
  "use strict";
  var TIN = [{"s":"tuyen-sinh-2027-chon-dung-nganh-vung-tay-nghe-cung-khoa-co-khi-cao-thang","t":"Tuyển sinh 2027: chọn đúng ngành, vững tay nghề cùng Khoa Cơ khí Cao Thắng","n":"2027-01-01","l":"thong-bao","m":"Thông báo"},{"s":"cong-ty-tnhh-may-thep-viet-tuyen-nhan-vien-lap-rap-co-khi","t":"Công ty TNHH Máy Thép Việt tuyển nhân viên lắp ráp cơ khí","n":"2026-12-30","l":"tuyen-dung","m":"Tuyển dụng","a":"https://fgepglsuwnxeicwiadni.supabase.co/storage/v1/object/public/tep/tin/c52a107b-16c6-4145-8e4a-d7ded61c4199/my9kucds-tuyen-dung-may-thep-viet.webp"},{"s":"thu-tu-bao-ve-do-an-tot-nghiep-du-kien-dot-cd-ck-23","t":"Thứ tự bảo vệ đồ án tốt nghiệp dự kiến đợt CĐ CK 23","n":"2026-12-28","l":"thong-bao","m":"Thông báo"},{"s":"cong-ty-tnhh-co-khi-chinh-xac-viet-phap-tuyen-dung","t":"Công ty TNHH Cơ khí Chính xác Việt Pháp tuyển dụng","n":"2026-12-22","l":"tuyen-dung","m":"Tuyển dụng","a":"https://fgepglsuwnxeicwiadni.supabase.co/storage/v1/object/public/tep/tin/5352ffc0-d014-41d4-a242-2d81511101a9/mxy5cbmm-thong-bao-tuyen-dung-viet-phap.webp"},{"s":"cong-ty-tnhh-co-khi-toan-tam-tuyen-dung","t":"Công ty TNHH Cơ khí Toàn Tâm tuyển dụng","n":"2026-12-11","l":"tuyen-dung","m":"Tuyển dụng"},{"s":"trao-hoc-bong-doanh-nghiep-2026-va-sinh-hoat-thuc-tap-tot-nghiep-khoa-2024","t":"Trao học bổng doanh nghiệp năm 2026 và sinh hoạt thực tập tốt nghiệp khoá 2024","n":"2026-12-10","l":"hoat-dong","m":"Hoạt động","a":"https://fgepglsuwnxeicwiadni.supabase.co/storage/v1/object/public/tep/tin/48b3e05a-7591-463f-b332-b5128470819f/mxh0v07p-trao-hoc-bong-sinh-hoat-thuc-tap-1.webp"},{"s":"ket-qua-xet-hoc-bong-cong-ty-tnhh-tmdv-co-khi-linh-phong-2026","t":"Kết quả xét học bổng – Công ty TNHH TMDV Cơ khí Linh Phong 2026","n":"2026-12-04","l":"hoc-bong","m":"Học bổng"},{"s":"ket-qua-xet-hoc-bong-doanh-nghiep-cong-ty-cp-nhua-tai-che-duy-tan-2026","t":"Kết quả xét học bổng doanh nghiệp – Công ty CP Nhựa tái chế Duy Tân 2026","n":"2026-12-04","l":"hoc-bong","m":"Học bổng"},{"s":"khoa-co-khi-120-nam-dong-hanh-cung-truong-cao-dang-ky-thuat-cao-thang","t":"Khoa Cơ khí – 120 năm đồng hành cùng Trường Cao đẳng Kỹ thuật Cao Thắng","n":"2026-11-21","l":"hoat-dong","m":"Hoạt động","a":"/anh/tin/khoa-co-khi-120-nam-dong-hanh-cung-truong-cao-dang-ky-thuat-cao-thang-1.webp"},{"s":"cao-thang-ngay-tro-ve-cuu-sinh-vien-khoa-co-khi-hoi-ngo-nhan-ky-niem","t":"Cao Thắng Ngày Trở Về: Cựu sinh viên Khoa Cơ khí hội ngộ nhân kỷ niệm 120 năm thành lập Trường (1906–2026)","n":"2026-11-19","l":"hoat-dong","m":"Hoạt động","a":"/anh/tin/cao-thang-ngay-tro-ve-cuu-sinh-vien-khoa-co-khi-hoi-ngo-nhan-ky-niem-1.webp"},{"s":"lich-hoc-ky-phu-dung-sai-hk-ii-nam-hoc-20262027","t":"Lịch học kỳ phụ Dung sai – HK II, năm học 2026–2027","n":"2026-11-19","l":"lich","m":"Lịch học – thực tập"},{"s":"cong-ty-metrimex-tuyen-dung","t":"Công ty Metrimex tuyển dụng","n":"2026-11-06","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-metrimex-tuyen-dung-1.webp"},{"s":"cong-ty-tnhh-sx-tm-co-khi-nam-a-tuyen-dung","t":"Công ty TNHH SX TM Cơ khí Nam Á tuyển dụng","n":"2026-11-06","l":"tuyen-dung","m":"Tuyển dụng"},{"s":"hoc-bong-khoa-co-khi-nam-hoc-2026-nha-tai-tro-cong-ty-tnhh-tmdv-co","t":"Học bổng Khoa Cơ khí năm học 2026 – nhà tài trợ Công ty TNHH TMDV Cơ khí Linh Phong","n":"2026-11-03","l":"hoc-bong","m":"Học bổng"},{"s":"cong-ty-cp-co-khi-chinh-xac-huynh-tuyen-tuyen-dung-2026-10-27","t":"Công ty CP Cơ khí Chính xác Huỳnh Tuyền tuyển dụng","n":"2026-10-27","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-cp-co-khi-chinh-xac-huynh-tuyen-tuyen-dung-2026-10-27-1.webp"},{"s":"cong-ty-amtek-tuyen-dung","t":"Công ty Amtek tuyển dụng","n":"2026-10-14","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-amtek-tuyen-dung-1.webp"},{"s":"cong-ty-tnhh-cong-nghe-va-ky-thuat-han-hai-viet-nam-tuyen-dung","t":"Công ty TNHH Công nghệ và Kỹ thuật Hàn Hải Việt Nam tuyển dụng","n":"2026-10-14","l":"tuyen-dung","m":"Tuyển dụng"},{"s":"cong-ty-asuzac-tuyen-dung","t":"Công ty Asuzac tuyển dụng","n":"2026-10-12","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-asuzac-tuyen-dung-1.webp"},{"s":"cong-ty-avs-lysaght-builder-tuyen-dung","t":"Công ty AVS Lysaght Builder tuyển dụng","n":"2026-10-08","l":"tuyen-dung","m":"Tuyển dụng"},{"s":"khoa-co-khi-chao-don-tan-sinh-vien-khoa-2026","t":"Khoa Cơ khí chào đón tân sinh viên khóa 2026","n":"2026-09-28","l":"thong-bao","m":"Thông báo","a":"/anh/tin/khoa-co-khi-chao-don-tan-sinh-vien-khoa-2026-1.webp"},{"s":"cong-ty-cnc-viet-a-tuyen-dung","t":"Công ty CNC Việt Á tuyển dụng","n":"2026-09-16","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-cnc-viet-a-tuyen-dung-1.webp"},{"s":"cong-ty-co-phan-ky-thuat-co-khi-asean-tuyen-dung","t":"Công ty Cổ phần Kỹ thuật Cơ khí ASEAN tuyển dụng","n":"2026-09-14","l":"tuyen-dung","m":"Tuyển dụng"},{"s":"cong-ty-co-phan-co-khi-xay-dung-thuong-mai-dai-dung-tuyen-dung","t":"Công ty Cổ phần Cơ khí Xây dựng Thương mại Đại Dũng tuyển dụng","n":"2026-09-09","l":"tuyen-dung","m":"Tuyển dụng"},{"s":"khoa-co-khi-khang-dinh-chat-luong-giang-day-qua-hoi-giang-chuyen-mon","t":"Khoa Cơ khí – khẳng định chất lượng giảng dạy qua Hội giảng chuyên môn năm 2026","n":"2026-09-08","l":"hoat-dong","m":"Hoạt động","a":"/anh/tin/khoa-co-khi-khang-dinh-chat-luong-giang-day-qua-hoi-giang-chuyen-mon-1.webp"},{"s":"cong-ty-tnhh-mtv-ky-thuat-va-cong-nghe-tin-nghia-tuyen-dung","t":"Công ty TNHH MTV Kỹ thuật và Công nghệ Tín Nghĩa tuyển dụng","n":"2026-08-14","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-tnhh-mtv-ky-thuat-va-cong-nghe-tin-nghia-tuyen-dung-1.webp"},{"s":"cong-ty-tnhh-ky-thuat-sai-gon-long-an-tuyen-dung","t":"Công ty TNHH Kỹ thuật Sài Gòn – Long An tuyển dụng","n":"2026-08-12","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-tnhh-ky-thuat-sai-gon-long-an-tuyen-dung-1.webp"},{"s":"cong-ty-co-phan-ky-nghe-do-thanh-tuyen-dung","t":"Công ty Cổ phần Kỹ nghệ Đô Thành tuyển dụng","n":"2026-08-04","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-co-phan-ky-nghe-do-thanh-tuyen-dung-1.webp"},{"s":"cong-ty-co-phan-co-khi-viet-san-tuyen-dung","t":"Công ty Cổ phần Cơ khí Việt San tuyển dụng","n":"2026-08-03","l":"tuyen-dung","m":"Tuyển dụng","a":"/anh/tin/cong-ty-co-phan-co-khi-viet-san-tuyen-dung-1.webp"},{"s":"lich-hoc-ky-phu-bo-mon-co-khi-che-tao-hk-i-nam-hoc-20262027","t":"Lịch học kỳ phụ Bộ môn Cơ khí Chế tạo – HK I, năm học 2026–2027","n":"2026-07-31","l":"lich","m":"Lịch học – thực tập"},{"s":"cong-ty-co-phan-trang-tuyen-dung","t":"Công ty Cổ phần Trang tuyển dụng","n":"2026-07-27","l":"tuyen-dung","m":"Tuyển dụng"}];
  var me = document.currentScript;
  var goc = me && me.src ? new URL(me.src).origin : "https://ck.thachlab.id.vn";
  // Màu lấy từ token app/globals.css (--chu, --vien, --chinh, --chinh-dam, --chinh-nhat, --chu-phu); web cũ không có biến CSS này.
  var CSS = ".ckt{font-family:inherit;font-size:15px;line-height:1.45;color:#16233f;background:#fff;border:1px solid #d5dff0;border-radius:8px;overflow:hidden;text-align:left}"
    + ".ckt *{box-sizing:border-box}"
    + ".ckt-h{margin:0;padding:10px 14px;background:#2456d6;color:#fff;font-size:16px;font-weight:700}"
    + ".ckt ul{list-style:none;margin:0;padding:0}"
    + ".ckt li{border-top:1px solid #d5dff0}.ckt li:first-child{border-top:0}"
    + ".ckt li a{display:flex;gap:10px;align-items:flex-start;min-height:44px;padding:10px 14px;color:#1d4094;text-decoration:none}"
    + ".ckt li a:hover,.ckt li a:focus{background:#e6eefc;text-decoration:none}"
    + ".ckt li a:focus-visible{outline:2px solid #2456d6;outline-offset:-2px}"
    + ".ckt img{flex:0 0 auto;width:88px;height:58px;object-fit:cover;border-radius:4px;background:#d5dff0}"
    + ".ckt-t{display:block;font-weight:600}"
    + ".ckt-m{display:block;margin-top:2px;font-size:13px;color:#4a5568}"
    + ".ckt-f{display:block;padding:10px 14px;border-top:1px solid #d5dff0;font-weight:600;color:#1d4094;text-decoration:none;min-height:44px}"
    + ".ckt-f:hover{text-decoration:underline}";
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function ngay(s) {
    var p = String(s).split("-");
    return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : s;
  }
  function anh(a) {
    return /^https:\/\//.test(a) ? a : (a.charAt(0) === "/" ? goc + a : "");
  }
  function ve(hop) {
    if (hop.getAttribute("data-ck-da-ve")) return;
    hop.setAttribute("data-ck-da-ve", "1");
    var so = parseInt(hop.getAttribute("data-so-tin") || "8", 10);
    if (!(so > 0)) so = 8;
    var loc = (hop.getAttribute("data-loai") || "").split(",").map(function (x) { return x.trim(); }).filter(Boolean);
    var coAnh = hop.getAttribute("data-anh") === "1";
    var td = hop.getAttribute("data-tieu-de");
    var ds = TIN.filter(function (x) { return !loc.length || loc.indexOf(x.l) >= 0; }).slice(0, so);
    var khung = el("div", "ckt");
    if (td !== "") khung.appendChild(el("h2", "ckt-h", td || "Tin mới – Khoa Cơ khí"));
    var ul = el("ul");
    ds.forEach(function (x) {
      var li = el("li");
      var a = el("a");
      a.href = goc + "/tin-tuc/" + encodeURIComponent(x.s) + "/";
      a.target = "_blank";
      a.rel = "noopener";
      if (coAnh && x.a && anh(x.a)) {
        var i = el("img");
        i.src = anh(x.a);
        i.alt = "";
        i.loading = "lazy";
        a.appendChild(i);
      }
      var chu = el("span");
      chu.appendChild(el("span", "ckt-t", x.t));
      chu.appendChild(el("span", "ckt-m", ngay(x.n) + " · " + x.m));
      a.appendChild(chu);
      li.appendChild(a);
      ul.appendChild(li);
    });
    if (!ds.length) ul.appendChild(el("li", "ckt-m", "Chưa có tin."));
    khung.appendChild(ul);
    var xem = el("a", "ckt-f", "Xem tất cả tin");
    xem.href = goc + "/tin-tuc/";
    xem.target = "_blank";
    xem.rel = "noopener";
    khung.appendChild(xem);
    hop.innerHTML = "";
    hop.appendChild(khung);
  }
  function chay() {
    if (!document.getElementById("ck-tin-moi-css")) {
      var st = el("style");
      st.id = "ck-tin-moi-css";
      st.textContent = CSS;
      (document.head || document.documentElement).appendChild(st);
    }
    var ds = document.querySelectorAll("#ck-tin-moi,[data-ck-tin-moi]");
    for (var k = 0; k < ds.length; k++) ve(ds[k]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chay);
  else chay();
})();
