/**
 * =====================================================================
 *  QUESTION BANK — DÀNH RIÊNG CHO ADMIN
 * =====================================================================
 *  Đây là "cơ sở dữ liệu" câu hỏi của toàn bộ hệ thống thi thử.
 *  Admin có thể thêm bao nhiêu câu hỏi tùy ý vào mảng `questionBank`
 *  bên dưới — hệ thống sẽ TỰ ĐỘNG random 30 câu cho mỗi lượt thi,
 *  không cần đụng vào bất kỳ file logic (script.js) nào khác.
 *
 *  CẤU TRÚC 1 CÂU HỎI (copy khối bên dưới để thêm câu mới):
 *  {
 *    id: <number>,                 // mã câu hỏi, PHẢI DUY NHẤT
 *    question: "<string>",         // nội dung câu hỏi, dùng "_____" cho chỗ trống
 *    options: {                    // 4 đáp án
 *      A: "<string>",
 *      B: "<string>",
 *      C: "<string>",
 *      D: "<string>"
 *    },
 *    correctAnswer: "A" | "B" | "C" | "D",
 *    explanation: "<string>",      // giải thích ngữ pháp / lý do chọn đáp án
 *    translation: "<string>",      // dịch nghĩa cả câu (đáp án đúng)
 *    vocabulary: [                 // từ vựng đáng chú ý trong câu
 *      { term: "<string>", meaning: "<string>" }
 *    ]
 *  }
 * =====================================================================
 */

const questionBank = [
  {
    id: 1,
    question: "Ms. Suto claims that important market trends become _____ with the use of data analysis.",
    options: { A: "predict", B: "prediction", C: "predictable", D: "predictably" },
    correctAnswer: "C",
    explanation: "Sau động từ liên kết \"become\" cần một tính từ (adjective) để bổ nghĩa cho chủ ngữ \"market trends\". \"Predictable\" (có thể dự đoán được) là tính từ phù hợp duy nhất.",
    translation: "Bà Suto cho rằng các xu hướng thị trường quan trọng trở nên có thể dự đoán được nhờ việc sử dụng phân tích dữ liệu.",
    vocabulary: [
      { term: "predictable (adj)", meaning: "có thể dự đoán được" },
      { term: "market trend (n)", meaning: "xu hướng thị trường" },
      { term: "data analysis (n)", meaning: "phân tích dữ liệu" }
    ]
  },
  {
    id: 2,
    question: "The marketing team's proposal was ________ by the board of directors ahead of the product launch.",
    options: { A: "approve", B: "approval", C: "approved", D: "approving" },
    correctAnswer: "C",
    explanation: "Câu ở thể bị động: \"be + V3/ed\". Sau \"was\" cần một quá khứ phân từ (past participle) → \"approved\".",
    translation: "Đề xuất của đội marketing đã được ban giám đốc phê duyệt trước ngày ra mắt sản phẩm.",
    vocabulary: [
      { term: "approve (v)", meaning: "phê duyệt" },
      { term: "board of directors (n)", meaning: "ban giám đốc" },
      { term: "product launch (n)", meaning: "buổi ra mắt sản phẩm" }
    ]
  },
  {
    id: 3,
    question: "All employees must submit their expense reports _____ the end of each month.",
    options: { A: "by", B: "until", C: "since", D: "for" },
    correctAnswer: "A",
    explanation: "\"By\" dùng để chỉ hạn chót (deadline) — \"phải hoàn thành trước hoặc vào thời điểm đó\". \"Until\" chỉ sự tiếp diễn đến một mốc, không phù hợp với hành động \"nộp báo cáo\" mang tính một lần.",
    translation: "Tất cả nhân viên phải nộp báo cáo chi phí trước cuối mỗi tháng.",
    vocabulary: [
      { term: "submit (v)", meaning: "nộp, đệ trình" },
      { term: "expense report (n)", meaning: "báo cáo chi phí" }
    ]
  },
  {
    id: 4,
    question: "The new software update will significantly improve the _____ of our customer service team.",
    options: { A: "efficient", B: "efficiently", C: "efficiency", D: "efficacious" },
    correctAnswer: "C",
    explanation: "Sau mạo từ \"the\" và đứng vai trò tân ngữ của động từ \"improve\", ta cần một danh từ (noun) → \"efficiency\" (hiệu suất).",
    translation: "Bản cập nhật phần mềm mới sẽ cải thiện đáng kể hiệu suất của đội ngũ chăm sóc khách hàng.",
    vocabulary: [
      { term: "efficiency (n)", meaning: "hiệu suất, hiệu quả" },
      { term: "significantly (adv)", meaning: "đáng kể" }
    ]
  },
  {
    id: 5,
    question: "Despite the heavy rain, the outdoor conference proceeded _____ scheduled.",
    options: { A: "as", B: "like", C: "such", D: "so" },
    correctAnswer: "A",
    explanation: "Cụm \"as scheduled\" (đúng như đã lên lịch) là cụm cố định thường gặp trong văn phong công sở.",
    translation: "Mặc dù trời mưa to, hội nghị ngoài trời vẫn diễn ra đúng như lịch trình.",
    vocabulary: [
      { term: "proceed (v)", meaning: "tiếp tục diễn ra" },
      { term: "as scheduled", meaning: "đúng như lịch trình" }
    ]
  },
  {
    id: 6,
    question: "Mr. Kim has been working _____ the finance department for over ten years.",
    options: { A: "in", B: "on", C: "at", D: "to" },
    correctAnswer: "A",
    explanation: "Giới từ \"in\" dùng khi nói ai đó làm việc trong một phòng ban/bộ phận (\"work in a department\").",
    translation: "Ông Kim đã làm việc trong phòng tài chính hơn mười năm.",
    vocabulary: [
      { term: "finance department (n)", meaning: "phòng tài chính" }
    ]
  },
  {
    id: 7,
    question: "The committee will _____ review all applications before making a final decision.",
    options: { A: "careful", B: "care", C: "carefully", D: "carefulness" },
    correctAnswer: "C",
    explanation: "Trạng từ (adverb) bổ nghĩa cho động từ \"review\". \"Carefully\" (một cách cẩn thận) là lựa chọn đúng.",
    translation: "Ủy ban sẽ xem xét cẩn thận tất cả các hồ sơ trước khi đưa ra quyết định cuối cùng.",
    vocabulary: [
      { term: "committee (n)", meaning: "ủy ban" },
      { term: "application (n)", meaning: "hồ sơ, đơn đăng ký" }
    ]
  },
  {
    id: 8,
    question: "Employees who arrive late to the seminar will not be _____ to enter the hall.",
    options: { A: "permit", B: "permission", C: "permitted", D: "permitting" },
    correctAnswer: "C",
    explanation: "Cấu trúc bị động \"be + permitted to do something\" (được phép làm gì).",
    translation: "Những nhân viên đến muộn buổi hội thảo sẽ không được phép vào hội trường.",
    vocabulary: [
      { term: "permitted (adj)", meaning: "được phép" },
      { term: "seminar (n)", meaning: "buổi hội thảo" }
    ]
  },
  {
    id: 9,
    question: "The company's revenue has grown _____ over the past three years.",
    options: { A: "steady", B: "steadily", C: "steadiness", D: "steadier" },
    correctAnswer: "B",
    explanation: "Trạng từ bổ nghĩa cho động từ \"has grown\". \"Steadily\" (một cách ổn định) phù hợp về mặt ngữ pháp và ngữ nghĩa.",
    translation: "Doanh thu của công ty đã tăng trưởng ổn định trong ba năm qua.",
    vocabulary: [
      { term: "revenue (n)", meaning: "doanh thu" },
      { term: "steadily (adv)", meaning: "một cách ổn định" }
    ]
  },
  {
    id: 10,
    question: "It is essential that all staff members _____ the safety guidelines before operating the machinery.",
    options: { A: "review", B: "reviews", C: "reviewed", D: "reviewing" },
    correctAnswer: "A",
    explanation: "Sau các tính từ chỉ sự cần thiết như \"essential\" trong mệnh đề \"that\", động từ chia ở dạng nguyên mẫu không \"to\" (subjunctive mood).",
    translation: "Điều cần thiết là tất cả nhân viên phải xem lại các hướng dẫn an toàn trước khi vận hành máy móc.",
    vocabulary: [
      { term: "guideline (n)", meaning: "hướng dẫn, quy định" },
      { term: "machinery (n)", meaning: "máy móc" }
    ]
  },
  {
    id: 11,
    question: "The new branch manager is responsible _____ overseeing daily operations.",
    options: { A: "for", B: "of", C: "with", D: "to" },
    correctAnswer: "A",
    explanation: "Cụm cố định \"be responsible for + V-ing/N\" nghĩa là \"chịu trách nhiệm về việc gì\".",
    translation: "Trưởng chi nhánh mới chịu trách nhiệm giám sát hoạt động hằng ngày.",
    vocabulary: [
      { term: "oversee (v)", meaning: "giám sát" },
      { term: "daily operations (n)", meaning: "hoạt động hằng ngày" }
    ]
  },
  {
    id: 12,
    question: "Customer satisfaction surveys indicate that response time is a key _____ of service quality.",
    options: { A: "indicate", B: "indication", C: "indicator", D: "indicative" },
    correctAnswer: "C",
    explanation: "Cần một danh từ chỉ người/vật đứng sau tính từ \"key\" và trước giới từ \"of\". \"Indicator\" (chỉ số, thước đo) phù hợp về nghĩa.",
    translation: "Các khảo sát về sự hài lòng của khách hàng cho thấy thời gian phản hồi là một chỉ số quan trọng của chất lượng dịch vụ.",
    vocabulary: [
      { term: "indicator (n)", meaning: "chỉ số, thước đo" },
      { term: "satisfaction survey (n)", meaning: "khảo sát mức độ hài lòng" }
    ]
  },
  {
    id: 13,
    question: "The workshop has been rescheduled _____ next Friday due to a conflict.",
    options: { A: "to", B: "on", C: "at", D: "in" },
    correctAnswer: "A",
    explanation: "Cụm động từ \"reschedule something to + thời gian\" nghĩa là \"dời lịch sang thời điểm nào đó\".",
    translation: "Buổi hội thảo đã được dời sang thứ Sáu tuần sau do trùng lịch.",
    vocabulary: [
      { term: "reschedule (v)", meaning: "dời lịch, sắp xếp lại lịch" },
      { term: "conflict (n)", meaning: "sự trùng lặp, xung đột (lịch trình)" }
    ]
  },
  {
    id: 14,
    question: "Sales figures for the third quarter were _____ higher than analysts had predicted.",
    options: { A: "considerable", B: "considerably", C: "consideration", D: "considering" },
    correctAnswer: "B",
    explanation: "Trạng từ bổ nghĩa cho tính từ so sánh hơn \"higher\". \"Considerably\" (đáng kể) là lựa chọn đúng.",
    translation: "Doanh số quý ba cao hơn đáng kể so với dự đoán của các nhà phân tích.",
    vocabulary: [
      { term: "considerably (adv)", meaning: "đáng kể" },
      { term: "analyst (n)", meaning: "nhà phân tích" }
    ]
  },
  {
    id: 15,
    question: "Applicants must have at least three years of _____ experience in project management.",
    options: { A: "relevance", B: "relevant", C: "relevantly", D: "relevancy" },
    correctAnswer: "B",
    explanation: "Cần tính từ (adjective) đứng trước danh từ \"experience\" để bổ nghĩa cho nó. \"Relevant\" (liên quan) là đáp án đúng.",
    translation: "Ứng viên phải có ít nhất ba năm kinh nghiệm liên quan trong lĩnh vực quản lý dự án.",
    vocabulary: [
      { term: "relevant (adj)", meaning: "liên quan, thích hợp" },
      { term: "applicant (n)", meaning: "ứng viên" }
    ]
  },
  {
    id: 16,
    question: "The CEO announced that the merger _____ finalized by the end of the fiscal year.",
    options: { A: "is", B: "was", C: "will be", D: "has been" },
    correctAnswer: "C",
    explanation: "Cụm \"by the end of the fiscal year\" chỉ một mốc thời gian trong tương lai, nên cần thì tương lai bị động \"will be finalized\".",
    translation: "Giám đốc điều hành thông báo rằng thương vụ sáp nhập sẽ được hoàn tất trước cuối năm tài chính.",
    vocabulary: [
      { term: "merger (n)", meaning: "sự sáp nhập" },
      { term: "fiscal year (n)", meaning: "năm tài chính" }
    ]
  },
  {
    id: 17,
    question: "Neither the manager nor the employees _____ aware of the policy change until yesterday.",
    options: { A: "was", B: "were", C: "is", D: "has been" },
    correctAnswer: "B",
    explanation: "Với cấu trúc \"neither...nor\", động từ chia theo chủ ngữ gần nhất, ở đây là \"the employees\" (số nhiều) → \"were\".",
    translation: "Cả người quản lý lẫn nhân viên đều không biết về sự thay đổi chính sách cho đến hôm qua.",
    vocabulary: [
      { term: "policy change (n)", meaning: "sự thay đổi chính sách" },
      { term: "neither...nor", meaning: "không...cũng không" }
    ]
  },
  {
    id: 18,
    question: "The report highlights several areas where the company could reduce _____ costs.",
    options: { A: "operate", B: "operation", C: "operational", D: "operationally" },
    correctAnswer: "C",
    explanation: "Cần tính từ đứng trước danh từ \"costs\" để bổ nghĩa cho nó → \"operational\" (thuộc về vận hành).",
    translation: "Báo cáo nêu bật một số lĩnh vực mà công ty có thể cắt giảm chi phí vận hành.",
    vocabulary: [
      { term: "operational (adj)", meaning: "thuộc về vận hành" },
      { term: "highlight (v)", meaning: "nêu bật, làm nổi bật" }
    ]
  },
  {
    id: 19,
    question: "All visitors are required to sign in _____ the front desk upon arrival.",
    options: { A: "at", B: "in", C: "on", D: "to" },
    correctAnswer: "A",
    explanation: "Giới từ \"at\" dùng với địa điểm cụ thể như \"the front desk\" (quầy lễ tân).",
    translation: "Tất cả khách tham quan phải đăng ký tại quầy lễ tân khi đến.",
    vocabulary: [
      { term: "front desk (n)", meaning: "quầy lễ tân" },
      { term: "upon arrival", meaning: "ngay khi đến" }
    ]
  },
  {
    id: 20,
    question: "The training program was designed to _____ new hires with company procedures.",
    options: { A: "familiar", B: "familiarity", C: "familiarize", D: "familiarly" },
    correctAnswer: "C",
    explanation: "Sau \"to\" (động từ nguyên mẫu) cần một động từ (verb). \"Familiarize\" (làm cho quen thuộc) là đáp án đúng, thường đi với \"familiarize somebody with something\".",
    translation: "Chương trình đào tạo được thiết kế để giúp nhân viên mới làm quen với các quy trình của công ty.",
    vocabulary: [
      { term: "familiarize (v)", meaning: "làm cho quen thuộc với" },
      { term: "new hire (n)", meaning: "nhân viên mới" }
    ]
  },
  {
    id: 21,
    question: "Due to _____ demand, the store has decided to extend its holiday hours.",
    options: { A: "increase", B: "increased", C: "increasing", D: "increasingly" },
    correctAnswer: "C",
    explanation: "\"Increasing demand\" (nhu cầu đang tăng lên) dùng phân từ hiện tại (V-ing) làm tính từ để diễn tả một xu hướng đang diễn ra.",
    translation: "Do nhu cầu ngày càng tăng, cửa hàng đã quyết định kéo dài giờ mở cửa trong dịp lễ.",
    vocabulary: [
      { term: "demand (n)", meaning: "nhu cầu" },
      { term: "extend (v)", meaning: "kéo dài, mở rộng" }
    ]
  },
  {
    id: 22,
    question: "The manual provides step-by-step instructions _____ how to install the software.",
    options: { A: "on", B: "of", C: "for", D: "with" },
    correctAnswer: "A",
    explanation: "Cụm \"instructions on how to do something\" (hướng dẫn về cách làm gì) là cách diễn đạt phổ biến.",
    translation: "Cuốn sổ tay cung cấp hướng dẫn từng bước về cách cài đặt phần mềm.",
    vocabulary: [
      { term: "manual (n)", meaning: "sổ tay hướng dẫn" },
      { term: "install (v)", meaning: "cài đặt" }
    ]
  },
  {
    id: 23,
    question: "Employees are encouraged to submit feedback _____ to improve the workplace environment.",
    options: { A: "regular", B: "regularity", C: "regularly", D: "regulate" },
    correctAnswer: "C",
    explanation: "Trạng từ bổ nghĩa cho động từ \"submit\". \"Regularly\" (thường xuyên) là lựa chọn đúng.",
    translation: "Nhân viên được khuyến khích gửi phản hồi thường xuyên để cải thiện môi trường làm việc.",
    vocabulary: [
      { term: "regularly (adv)", meaning: "thường xuyên" },
      { term: "workplace environment (n)", meaning: "môi trường làm việc" }
    ]
  },
  {
    id: 24,
    question: "The negotiation team reached an agreement that was _____ beneficial to both parties.",
    options: { A: "mutual", B: "mutually", C: "mutuality", D: "mutualize" },
    correctAnswer: "B",
    explanation: "Trạng từ bổ nghĩa cho tính từ \"beneficial\". \"Mutually beneficial\" (cùng có lợi) là cụm quen thuộc.",
    translation: "Đội đàm phán đã đạt được một thỏa thuận cùng có lợi cho cả hai bên.",
    vocabulary: [
      { term: "mutually beneficial", meaning: "cùng có lợi" },
      { term: "negotiation (n)", meaning: "sự đàm phán" }
    ]
  },
  {
    id: 25,
    question: "Because the flight was delayed, passengers had to wait _____ two hours at the gate.",
    options: { A: "for", B: "since", C: "during", D: "while" },
    correctAnswer: "A",
    explanation: "Giới từ \"for\" dùng để chỉ khoảng thời gian kéo dài (\"for two hours\").",
    translation: "Vì chuyến bay bị trễ, hành khách phải chờ hai tiếng tại cổng.",
    vocabulary: [
      { term: "delayed (adj)", meaning: "bị trễ, hoãn" },
      { term: "gate (n)", meaning: "cổng (ra máy bay)" }
    ]
  },
  {
    id: 26,
    question: "The board expressed strong _____ for the new marketing strategy.",
    options: { A: "support", B: "supportive", C: "supportively", D: "supporter" },
    correctAnswer: "A",
    explanation: "Sau tính từ \"strong\" và làm tân ngữ của động từ \"expressed\", ta cần một danh từ không đếm được → \"support\" (sự ủng hộ).",
    translation: "Ban giám đốc bày tỏ sự ủng hộ mạnh mẽ đối với chiến lược marketing mới.",
    vocabulary: [
      { term: "support (n)", meaning: "sự ủng hộ" },
      { term: "marketing strategy (n)", meaning: "chiến lược marketing" }
    ]
  },
  {
    id: 27,
    question: "If the shipment does not arrive by Friday, the client _____ the order.",
    options: { A: "cancels", B: "cancelled", C: "will cancel", D: "canceling" },
    correctAnswer: "C",
    explanation: "Đây là câu điều kiện loại 1 (If + hiện tại đơn, mệnh đề chính chia tương lai đơn) → \"will cancel\".",
    translation: "Nếu lô hàng không đến trước thứ Sáu, khách hàng sẽ hủy đơn hàng.",
    vocabulary: [
      { term: "shipment (n)", meaning: "lô hàng" },
      { term: "cancel (v)", meaning: "hủy bỏ" }
    ]
  },
  {
    id: 28,
    question: "The annual report shows a _____ increase in overseas sales.",
    options: { A: "significance", B: "significant", C: "significantly", D: "signify" },
    correctAnswer: "B",
    explanation: "Cần tính từ đứng trước danh từ \"increase\" để bổ nghĩa cho nó → \"significant\" (đáng kể).",
    translation: "Báo cáo thường niên cho thấy mức tăng đáng kể trong doanh số bán hàng ở nước ngoài.",
    vocabulary: [
      { term: "significant (adj)", meaning: "đáng kể" },
      { term: "overseas sales (n)", meaning: "doanh số bán ở nước ngoài" }
    ]
  },
  {
    id: 29,
    question: "Ms. Lopez was praised for her _____ to detail during the audit process.",
    options: { A: "attend", B: "attention", C: "attentive", D: "attentively" },
    correctAnswer: "B",
    explanation: "Cụm cố định \"attention to detail\" (sự chú ý đến từng chi tiết) là danh từ, đóng vai trò tân ngữ của giới từ \"for\".",
    translation: "Bà Lopez được khen ngợi vì sự chú ý đến từng chi tiết trong quá trình kiểm toán.",
    vocabulary: [
      { term: "attention to detail", meaning: "sự chú ý đến từng chi tiết" },
      { term: "audit (n)", meaning: "cuộc kiểm toán" }
    ]
  },
  {
    id: 30,
    question: "The company plans to expand its operations _____ Southeast Asia next year.",
    options: { A: "into", B: "onto", C: "at", D: "over" },
    correctAnswer: "A",
    explanation: "Cụm \"expand into a region/market\" (mở rộng sang một khu vực/thị trường) là cách diễn đạt chuẩn.",
    translation: "Công ty có kế hoạch mở rộng hoạt động sang khu vực Đông Nam Á vào năm tới.",
    vocabulary: [
      { term: "expand (v)", meaning: "mở rộng" },
      { term: "operations (n)", meaning: "hoạt động (kinh doanh)" }
    ]
  },
  {
    id: 31,
    question: "All new employees must complete the orientation program _____ their first week.",
    options: { A: "within", B: "among", C: "between", D: "along" },
    correctAnswer: "A",
    explanation: "\"Within\" dùng để chỉ một khoảng thời gian giới hạn (\"trong vòng\").",
    translation: "Tất cả nhân viên mới phải hoàn thành chương trình định hướng trong vòng tuần đầu tiên.",
    vocabulary: [
      { term: "orientation program (n)", meaning: "chương trình định hướng" },
      { term: "within (prep)", meaning: "trong vòng" }
    ]
  },
  {
    id: 32,
    question: "The technician recommended replacing the part _____ than repairing it.",
    options: { A: "rather", B: "more", C: "instead", D: "other" },
    correctAnswer: "A",
    explanation: "Cụm cố định \"rather than\" (thay vì) dùng để so sánh hai hành động.",
    translation: "Kỹ thuật viên đề nghị thay thế bộ phận đó thay vì sửa chữa nó.",
    vocabulary: [
      { term: "rather than", meaning: "thay vì" },
      { term: "technician (n)", meaning: "kỹ thuật viên" }
    ]
  },
  {
    id: 33,
    question: "The proposal was rejected because it lacked sufficient _____ evidence.",
    options: { A: "support", B: "supported", C: "supporting", D: "supportive" },
    correctAnswer: "C",
    explanation: "\"Supporting evidence\" (bằng chứng hỗ trợ) dùng phân từ hiện tại làm tính từ đứng trước danh từ \"evidence\".",
    translation: "Đề xuất đã bị từ chối vì thiếu bằng chứng hỗ trợ đầy đủ.",
    vocabulary: [
      { term: "supporting evidence", meaning: "bằng chứng hỗ trợ" },
      { term: "reject (v)", meaning: "từ chối" }
    ]
  },
  {
    id: 34,
    question: "Once the contract is signed, both parties _____ legally bound to its terms.",
    options: { A: "are", B: "is", C: "were", D: "being" },
    correctAnswer: "A",
    explanation: "Chủ ngữ \"both parties\" là số nhiều, nên động từ chia là \"are\".",
    translation: "Một khi hợp đồng được ký, cả hai bên đều bị ràng buộc về mặt pháp lý theo các điều khoản của nó.",
    vocabulary: [
      { term: "legally bound", meaning: "bị ràng buộc về mặt pháp lý" },
      { term: "terms (n)", meaning: "điều khoản" }
    ]
  },
  {
    id: 35,
    question: "The survey results were _____ analyzed before being presented to management.",
    options: { A: "thorough", B: "thoroughly", C: "thoroughness", D: "thorougher" },
    correctAnswer: "B",
    explanation: "Trạng từ bổ nghĩa cho quá khứ phân từ \"analyzed\" trong cấu trúc bị động. \"Thoroughly\" (một cách kỹ lưỡng) là đáp án đúng.",
    translation: "Kết quả khảo sát đã được phân tích kỹ lưỡng trước khi trình bày cho ban quản lý.",
    vocabulary: [
      { term: "thoroughly (adv)", meaning: "một cách kỹ lưỡng" },
      { term: "survey results (n)", meaning: "kết quả khảo sát" }
    ]
  }
];

// Cho phép truy cập từ script.js (nếu dùng module) — ở đây dùng biến toàn cục.
