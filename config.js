// แก้ค่าตรงนี้ได้เลย ไม่ต้องแตะไฟล์อื่น
const CONFIG = {
  title: "หยุด ตรวจ ถาม",
  SHEET_URL: "https://script.google.com/macros/s/AKfycbx_LodG_Jlt7OTBa8N4NcBpjjor5Lh-W-LbH2ENj2yLLIw6zNuh0UYuM5k0wlzynOZfuQ/exec", // วาง URL ของ Apps Script (ลงท้าย /exec) เพื่อบันทึกลง Google Sheet
  banner: "assets/img/banner-login.jpg",   // แบนเนอร์หน้าเข้าสู่ระบบ
  homeBanner: "assets/img/banner-home.jpg", // แบนเนอร์หน้าโฮม
  heroTitle: "รู้ทันมิจฉาชีพยุค AI",
  heroSub: "เรียนรู้วิธีสังเกตสถานการณ์และตรวจสอบตัวตน ผ่านบทเรียนและสถานการณ์จำลอง",
  roles: ["อาจารย์ผู้ตรวจงาน", "ผู้ร่วมทดสอบ", "ผู้พัฒนา"],
  consent: "ยินยอมให้เก็บชื่อ อีเมล และผลการเล่น เพื่อใช้ประเมินผลงานรายวิชานี้เท่านั้น",
  parts: { // รูปและคำอธิบายของการ์ดแต่ละพาร์ท
    A: { img: "assets/img/part-a.jpg", desc: "เมื่อเสียงหรือภาพของคนใกล้ตัวอาจไม่ใช่คนจริง เรียนรู้วิธียืนยันตัวตนนอกช่องทาง" },
    B: { img: "assets/img/part-b.jpg", desc: "สายแอบอ้างเป็นหน่วยงานรัฐหรือสถาบันการเงิน" },
    C: { img: "assets/img/part-c.jpg", desc: "ประกาศ รีวิว และงานออนไลน์ที่ดูน่าเชื่อถือเกินจริง" },
    D: { img: "assets/img/part-d.jpg", desc: "ถ้าโอนเงินไปแล้ว ต้องทำอะไร ติดต่อใคร ตามลำดับไหน" }
  },
  contacts: [ // ช่องทางติดต่อผู้พัฒนา (แก้เอง)
    { icon: "mail", label: "อีเมล", value: "your@email.com", href: "modisara2830@gmail.com" },
    { icon: "phone", label: "โทรศัพท์", value: "0XX-XXX-XXXX", href: "tel:062-357-5607" },
    { icon: "globe", label: "เว็บไซต์/โซเชียล", value: "
https://www.instagram.com/gamitri.bargha.zi?lqvp=aWp0N2Z3dWFwaG02", href: "#" }
  ]
};
