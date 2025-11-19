// 1. KHO BÀI HỌC
const KHO_BAI_HOC = [
    { id: "n5_tv_1", cap_do: "N5", loai: "TuVung", tieu_de: "N5 - Từ vựng Bài 1: Chào hỏi", noi_dung: "<h3>Bài 1: Chào hỏi</h3><p>Ohayou: Chào buổi sáng...</p>" },
    { id: "n5_tv_2", cap_do: "N5", loai: "TuVung", tieu_de: "N5 - Từ vựng Bài 2: Gia đình", noi_dung: "<h3>Bài 2: Gia đình</h3><p>Kazoku: Gia đình...</p>" },
    { id: "n5_np_1", cap_do: "N5", loai: "NguPhap", tieu_de: "N5 - Ngữ pháp Bài 1: Wa/Desu", noi_dung: "<h3>Ngữ pháp Wa/Desu</h3><p>Cấu trúc: A wa B desu.</p>" },
    { id: "n4_tv_1", cap_do: "N4", loai: "TuVung", tieu_de: "N4 - Từ vựng Bài 1", noi_dung: "Nội dung N4..." }
];

// 2. KHO BÀI TẬP
const KHO_BAI_TAP = [
    { id: "n5_bt_1", cap_do: "N5", loai: "TuVung", tieu_de: "N5 - Trắc nghiệm Từ vựng 1", cau_hoi: "Con mèo tiếng Nhật là gì?", lua_chon: ["Neko", "Inu", "Tori", "Ushi"], dap_an_dung: "Neko", audioSrc: "" },
    { id: "n5_bt_2", cap_do: "N5", loai: "TuVung", tieu_de: "N5 - Trắc nghiệm Từ vựng 2", cau_hoi: "Số 1 tiếng Nhật là gì?", lua_chon: ["Ni", "San", "Ichi", "Yon"], dap_an_dung: "Ichi", audioSrc: "" },
    { id: "n5_bt_4", cap_do: "N5", loai: "NguPhap", tieu_de: "N5 - Trắc nghiệm Ngữ pháp 1", cau_hoi: "わたし ___ がくせいです。", lua_chon: ["を (o)", "は (wa)", "に (ni)", "で (de)"], dap_an_dung: "は (wa)" },
    { id: "n4_bt_1", cap_do: "N4", loai: "NguPhap", tieu_de: "N4 - Bài 1", cau_hoi: "Câu hỏi N4...", lua_chon: ["A", "B", "C", "D"], dap_an_dung: "A" }
];

// 3. KHO ĐỀ THI
const KHO_DE_THI = [
    { id: "n5_de_1", cap_do: "N5", tieu_de: "Đề thi thử N5 - Số 1", danh_sach_cau_hoi: ["n5_bt_1", "n5_bt_4", "n5_bt_2"] },
    { id: "n4_de_1", cap_do: "N4", tieu_de: "Đề thi thử N4 - Số 1", danh_sach_cau_hoi: ["n4_bt_1"] }
];