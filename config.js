// แก้ค่าตรงนี้ได้เลย ไม่ต้องแตะไฟล์อื่น
const CONFIG = {
  title: "หยุด ตรวจ ถาม",
  SHEET_URL: "https://script.google.com/macros/s/AKfycbx_LodG_Jlt7OTBa8N4NcBpjjor5Lh-W-LbH2ENj2yLLIw6zNuh0UYuM5k0wlzynOZfuQ/exec", // วาง URL ของ Apps Script (ลงท้าย /exec) เพื่อบันทึกลง Google Sheet
  banner: "https://drive.google.com/file/d/18oOaIqvZbyAO3aycrZt_SLYonnUNmKWJ/view?usp=drive_link",   // แบนเนอร์หน้าเข้าสู่ระบบ
  homeBanner: "https://drive.google.com/thumbnail?id=18oOaIqvZbyAO3aycrZt_SLYonnUNmKWJ&sz=w2000",
  heroTitle: "รู้ทันมิจฉาชีพยุค AI",
  heroSub: "เรียนรู้วิธีสังเกตสถานการณ์และตรวจสอบตัวตน ผ่านบทเรียนและสถานการณ์จำลอง",
  roles: ["อาจารย์ผู้ตรวจงาน", "ผู้ใช้งาน", "ผู้พัฒนา"],
  consent: "ยินยอมให้เก็บชื่อ อีเมล และผลการเล่น เพื่อใช้ประเมินผลงานรายวิชานี้เท่านั้น",
  parts: { // รูปและคำอธิบายของการ์ดแต่ละพาร์ท
    A: { img: "https://drive.google.com/file/d/1s5Ixvn4v5fb4aaQIuIM3s8PCUpBkVZqY/view?usp=sharing", desc: "เมื่อเสียงหรือภาพของคนใกล้ตัวอาจไม่ใช่คนจริง เรียนรู้วิธียืนยันตัวตนนอกช่องทาง" },
    B: { img: "assets/img/part-b.jpg", desc: "สายแอบอ้างเป็นหน่วยงานรัฐหรือสถาบันการเงิน" },
    C: { img: "assets/img/part-c.jpg", desc: "ประกาศ รีวิว และงานออนไลน์ที่ดูน่าเชื่อถือเกินจริง" },
    D: { img: "assets/img/part-d.jpg", desc: "ถ้าโอนเงินไปแล้ว ต้องทำอะไร ติดต่อใคร ตามลำดับไหน" }
  },
  contacts: [ // ช่องทางติดต่อผู้พัฒนา (แก้เอง)
    { icon: "mail", label: "อีเมล", value: "modisara2830@gmail.com", href: "mailto:modisara2830@gmail.com" },
    { icon: "phone", label: "โทรศัพท์", value: "062-357-5607", href: "tel:0623575607" },
    { icon: "globe", label: "Instagram", value: "gamitri.bargha.zi", href: "https://www.instagram.com/gamitri.bargha.zi" }
  ]
};
