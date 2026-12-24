export const RULES = {
  RCV: { count: 30, durationSeconds: 15 * 60, perQuestionSeconds: 30, pass: 0 },
  LLCT: { count: 35, durationSeconds: 20 * 60, perQuestionSeconds: null, pass: 25 },
};
export const SCHOOLS = [
  "Trường Đại học Công nghệ Giao thông vận tải",
  "Đại học Phenikaa",
  "Trường Đại học Đại Nam",
  "Trường Đại học Kiến trúc Hà Nội",
  "Trường Đại học Lâm nghiệp",
  "Trường Đại học Sư phạm Nghệ thuật Trung ương",
  "Trường Đại học Sư phạm Thể dục thể thao Hà Nội",
  "Học viện Báo chí và Tuyên truyền",
  "Học viện Chính sách và Phát triển",
  "Học viện Công nghệ Bưu chính Viễn thông",
  "Học viện Phụ nữ Việt Nam",
  "Học viện Kỹ thuật Mật mã",
  "Học viện Tòa án",
  "Đại học CMC",
  "Đại học Công nghệ Đông Á",
  "Đại học Kiểm sát Hà Nội",
  "Đại học Khoa học và Công nghệ Hà Nội",
  "Đại học Kinh tế – Kỹ thuật Công nghiệp",
  "Đại học Nguyễn Trãi",
  "Đại học Bách khoa Hà Nội",
  "Đại học Công nghiệp Hà Nội",
  "Đại học Kinh tế quốc dân",
  "Đại học Quốc gia Hà Nội",
  "Học viện Âm nhạc Quốc gia Việt Nam",
  "Học viện Hành chính và Quản trị công",
  "Học viện Ngân hàng",
  "Học viện Ngoại giao",
  "Học viện Nông nghiệp Việt Nam",
  "Học viện Quản lý giáo dục",
  "Học viện Tài chính",
  "Học viện Y Dược học cổ truyền Việt Nam",
  "Hội Sinh viên thành phố Hà Nội",
  "Trường Cao đẳng Cộng đồng Hà Tây",
  "Trường Cao đẳng Công nghệ cao Hà Nội",
  "Trường Cao đẳng Điện tử - Điện lạnh Hà Nội",
  "Trường Cao đẳng Kinh tế - Kỹ thuật Thương mại",
  "Trường Cao đẳng Nghệ thuật Hà Nội",
  "Trường Cao đẳng Sư phạm Trung ương",
  "Trường Cao đẳng Xây dựng Công trình Đô thị",
  "Trường Cao đẳng Xây dựng số 1",
  "Trường Cao đẳng Y tế Hà Đông",
  "Trường Cao đẳng Y tế Hà Nội",
  "Trường Đại học Công đoàn",
  "Trường Đại học Công nghệ, ĐHQGHN",
  "Trường Đại học Công nghiệp Việt - Hung",
  "Trường Đại học Dược Hà Nội",
  "Trường Đại học Luật, ĐHQGHN",
  "Trường Đại học Điện lực",
  "Trường Đại học Đông Đô",
  "Trường Đại học FPT",
  "Trường Đại học Giáo dục, ĐHQGHN",
  "Trường Đại học Giao thông vận tải",
  "Trường Đại học Hà Nội",
  "Trường Đại học Hòa Bình",
  "Trường Đại học Khoa học Tự nhiên, ĐHQGHN",
  "Trường Đại học Khoa học Xã hội và Nhân văn, ĐHQGHN",
  "Trường Đại học Kinh doanh và Công nghệ",
  "Trường Đại học Kinh tế, ĐHQGHN",
  "Trường Đại học Lao động xã hội",
  "Trường Đại học Luật Hà Nội",
  "Trường Đại học Mỏ - Địa chất",
  "Trường Đại học Mở Hà Nội",
  "Trường Đại học Mỹ thuật Công nghiệp",
  "Trường Đại học Mỹ thuật Việt Nam",
  "Trường Đại học Ngoại ngữ, ĐHQGHN",
  "Trường Đại học Ngoại thương",
  "Trường Đại học Phương Đông",
  "Trường Đại học Sân khấu điện ảnh Hà Nội",
  "Trường Đại học Sư phạm Hà Nội",
  "Trường Đại học Sư phạm Hà Nội 2",
  "Trường Đại học Tài chính - Ngân hàng Hà Nội",
  "Trường Đại học Tài nguyên và Môi trường Hà Nội",
  "Trường Đại học Thành Đô",
  "Trường Đại học Thăng Long",
  "Trường Đại học Thủ đô Hà Nội",
  "Trường Đại học Thủy lợi",
  "Trường Đại học Thương mại",
  "Trường Đại học Văn hóa Hà Nội",
  "Trường Đại học Văn hóa Nghệ thuật Quân đội",
  "Trường Đại học Việt Nhật, ĐHQGHN",
  "Trường Đại học VinUni",
  "Trường Đại học Xây dựng Hà Nội",
  "Trường Đại học Y Dược, ĐHQGHN",
  "Trường Đại học Y Hà Nội",
  "Trường Đại học Y tế công cộng",
  "Trường Khoa học liên ngành và Nghệ thuật, ĐHQGHN",
  "Trường Quản trị và Kinh doanh, ĐHQGHN",
  "Trường Quốc tế, ĐHQGHN",
];
const SCHOOL_ALIASES = new Map([
  ["Trường Đại học Bách Khoa Hà Nội", "Đại học Bách khoa Hà Nội"],
  ["Trường Đại học Nghệ thuật Sư phạm Trung ương", "Trường Đại học Sư phạm Nghệ thuật Trung ương"],
  ["Trường Đại học Sư phạm Thể dục Thể thao", "Trường Đại học Sư phạm Thể dục thể thao Hà Nội"],
  ["Trường Đại học Đại học Luật, ĐHQGHN", "Trường Đại học Luật, ĐHQGHN"],
  ["Đại học Tài nguyên Môi trường", "Trường Đại học Tài nguyên và Môi trường Hà Nội"],
]);
export function canonicalSchoolName(name) {
  const school = SCHOOL_ALIASES.get(name) ?? name;
  return SCHOOLS.includes(school) ? school : undefined;
}
export function indexQuestions(rows) {
  const byId=new Map();
  for(const q of rows){
    if(q.trangThai==='ACTIVE' && q.id && q.noiDung && q.A && q.B && q.C && q.D && /^[ABCD]$/.test(q.dapAn))
      byId.set(q.id,q);
  }
  return {byId,ids:[...byId.keys()]};
}
export function chooseQuestions(rows, contest, random=Math.random) {
  const rule=RULES[contest]; if(!rule) throw new Error('Cuộc thi không hợp lệ');
  const {byId,ids}=Array.isArray(rows)?indexQuestions(rows):rows;
  if(ids.length<rule.count) throw new Error('Ngân hàng '+contest+' chưa đủ '+rule.count+' câu hợp lệ');
  // Partial Fisher-Yates. Only store the swapped indices for this exam.
  const swaps=new Map(), selected=[];
  for(let i=0;i<rule.count;i++){
    const j=i+Math.floor(random()*(ids.length-i));
    selected.push(byId.get(ids[swaps.get(j)??j]));
    swaps.set(j,swaps.get(i)??i);
  }
  return selected;
}
export function grade(questions, answerRows) {
  const answers=new Map();
  for(const row of answerRows) answers.set(row.questionId,row.answer);
  let correct=0,wrong=0,blank=0;
  for(const q of questions){const a=answers.get(q.id);if(!a)blank++;else if(a===q.dapAn)correct++;else wrong++;}
  return {correct,wrong,blank,score:correct,total:questions.length};
}
export function publicQuestion(q) { return {id:q.id,noiDung:q.noiDung,A:q.A,B:q.B,C:q.C,D:q.D}; }
export function resultStatus(contest,score,reason,violations=0) {
  // Browser visibility events are evidence for organizer review, never an automatic verdict.
  if(reason==='BAN_TO_CHUC_XAC_MINH_VI_PHAM')return 'BI_LOAI';
  if(contest==='LLCT')return score>=RULES.LLCT.pass?'DAT':'KHONG_DAT';
  return reason==='HET_GIO'?'HOAN_THANH':'HOAN_THANH';
}
