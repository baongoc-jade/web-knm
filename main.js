// ==========================================
// 1. DỮ LIỆU CHI TIẾT NHÓM, POSTER & HOẠT ĐỘNG
// ==========================================
const PROJECT_DATA = {
  groupInfo: {
    logoText: "NHÓM 02",
    badge: "Đồ án môn học • Khóa 26 • Khoa CNTT",
    university: "Đại Học Quốc Gia Thành Phố Hồ Chí Minh",
    school: "Trường Đại Học Khoa Học Tự Nhiên",
    faculty: "Khoa Công Nghệ Thông Tin",
    cohort: "Khóa 26",
    course: "Nhập môn Công nghệ Thông tin",
    title: "Kiến Tạo Giải Pháp Số Cho Sinh Viên",
    subtitle: "Hệ sinh thái tổng hợp tiện ích quanh khuôn viên trường, kết hợp truyền thông sáng tạo qua phim ngắn và ấn phẩm thiết kế của Nhóm 02."
  },

  aboutCards: [
    {
      icon: "target",
      title: "Bài toán & Mục tiêu",
      desc: "Tân sinh viên thường mất nhiều thời gian tìm kiếm quán ăn, tiệm in ấn, nhà trọ uy tín hay không gian tự học quanh trường. Dự án gom toàn bộ thông tin vào một nền tảng trực quan duy nhất.",
      gradient: "from-sky-400 to-blue-500",
      borderHover: "hover:border-sky-300"
    },
    {
      icon: "layers",
      title: "Giải pháp triển khai",
      desc: "Xây dựng Web App tích hợp bản đồ gợi ý, bộ lọc theo nhu cầu/giá cả, kết hợp sản xuất Poster giới thiệu và phim ngắn truyền tải thông điệp.",
      gradient: "from-cyan-400 to-sky-500",
      borderHover: "hover:border-cyan-300"
    },
    {
      icon: "cpu",
      title: "Công nghệ & Quy trình",
      desc: "Phát triển giao diện bằng HTML5, Tailwind CSS, JavaScript; thiết kế ấn phẩm trên Figma/Canva và quản lý tiến độ theo mô hình Agile từng tuần.",
      gradient: "from-blue-400 to-indigo-400",
      borderHover: "hover:border-blue-300"
    }
  ],

  coreFeatures: [
    { icon: "map-pin", label: "Bản đồ tiện ích quanh trường" },
    { icon: "search", label: "Tra cứu quán ăn, in ấn, gửi xe" },
    { icon: "star", label: "Đánh giá thực tế từ sinh viên" },
    { icon: "film", label: "Phim ngắn truyền thông dự án" },
    { icon: "palette", label: "Bộ nhận diện & Poster A3" }
  ],

  featuredPoster: {
    badge: "POSTER CHÍNH THỨC • KHỔ A3",
    title: "Poster Giới Thiệu Dự Án: Tiện Ích Quanh Trường",
    tagline: "“Kết nối nhanh – Tra cứu gọn – Trải nghiệm trọn vẹn đời sống sinh viên”",
    description: "Poster tổng hợp toàn cảnh ý tưởng, kiến trúc giải pháp, số liệu khảo sát thực tế từ hơn 100 sinh viên và mã QR truy cập nhanh vào sản phẩm demo của nhóm.",
    specs: [
      { label: "Kích thước chuẩn", value: "A3 (297 x 420 mm) • 300 DPI" },
      { label: "Tông màu chủ đạo", value: "Pastel Blue – Sky – Ice Cyan" },
      { label: "Bố cục nội dung", value: "Đặt vấn đề • Giải pháp • Tính năng • QR Demo" },
      { label: "Phụ trách thiết kế", value: "Nguyễn Nhựt Nam & Nguyễn Thị Thuý An" }
    ],
    placeholderLabel: "Khu vực đặt ảnh Poster chính thức (Tỷ lệ dọc 3:4)"
  },

  showcaseItems: [
    {
      id: "poster-teaser",
      category: "Ấn phẩm truyền thông",
      title: "Poster Phim Ngắn: The Power of The Mind",
      desc: "Poster quảng bá phim ngắn 7–10 phút do nhóm tự lên kịch bản, quay dựng và hậu kỳ.",
      tag: "Hoàn thành 90%",
      gradient: "from-sky-400 to-blue-500",
      icon: "clapperboard",
      placeholderText: "Khung ảnh Poster Phim Ngắn",
      details: "Poster sử dụng phong cách điện ảnh hiện đại với ánh sáng dịu mắt, làm nổi bật thông điệp khám phá sức mạnh tư duy của sinh viên IT."
    },
    {
      id: "ui-prototype",
      category: "Thiết kế giao diện",
      title: "Bộ Wireframe & UI Prototype Ứng Dụng",
      desc: "Hệ thống 5 màn hình chức năng chính: Trang chủ, Bản đồ, Danh mục địa điểm, Đánh giá và Hồ sơ.",
      tag: "Hoàn thành",
      gradient: "from-cyan-400 to-sky-500",
      icon: "figma",
      placeholderText: "Khung ảnh Mockup Giao Diện",
      details: "Thiết kế tối ưu cho cả thiết bị di động và máy tính, đảm bảo thao tác tìm kiếm địa điểm chỉ trong tối đa 3 cú chạm."
    },
    {
      id: "infographic",
      category: "Dữ liệu khảo sát",
      title: "Infographic Phân Tích Nhu Cầu Sinh Viên",
      desc: "Trực quan hóa dữ liệu khảo sát từ hơn 100 sinh viên Khóa 26 về thói quen sinh hoạt quanh trường.",
      tag: "Hoàn thành",
      gradient: "from-blue-400 to-indigo-400",
      icon: "bar-chart-3",
      placeholderText: "Khung ảnh Infographic Khảo Sát",
      details: "78% sinh viên gặp khó khăn tìm chỗ in ấn gấp và quán ăn hợp túi tiền trong tháng đầu nhập học – cơ sở thực tiễn để nhóm phát triển dự án."
    }
  ],

  members: [
    {
      name: "Trương Quốc Đạt",
      initials: "QĐ",
      mssv: "26127075",
      role: "Nhóm trưởng",
      isLeader: true,
      avatarGradient: "from-sky-400 via-blue-500 to-indigo-400",
      skills: ["Quản lý dự án", "Kịch bản", "Thuyết trình"],
      task: "Điều phối tiến độ chung, phân chia công việc hàng tuần, kiểm soát chất lượng đầu ra và đại diện nhóm thuyết trình."
    },
    {
      name: "Nguyễn Thị Thuý An",
      initials: "TA",
      mssv: "26127008",
      role: "Thành viên",
      isLeader: false,
      avatarGradient: "from-sky-400 to-cyan-500",
      skills: ["Nội dung", "Khảo sát", "Thiết kế Slide"],
      task: "Biên tập nội dung tài liệu, tổng hợp số liệu khảo sát sinh viên và thiết kế bộ slide báo cáo đồ án."
    },
    {
      name: "Dương Đình Huy",
      initials: "ĐH",
      mssv: "26127165",
      role: "Thành viên",
      isLeader: false,
      avatarGradient: "from-blue-400 to-sky-500",
      skills: ["Đạo diễn hình ảnh", "Quay phim", "Hậu kỳ"],
      task: "Phụ trách kịch bản phân cảnh, kỹ thuật quay phim, xử lý âm thanh và dựng hậu kỳ video hoàn chỉnh."
    },
    {
      name: "Nguyễn Nhựt Nam",
      initials: "NN",
      mssv: "26127304",
      role: "Thành viên",
      isLeader: false,
      avatarGradient: "from-cyan-400 to-teal-400",
      skills: ["UI/UX Design", "Poster", "Kiểm thử"],
      task: "Thiết kế giao diện người dùng (Wireframe/Mockup), thực hiện Poster dự án và kiểm thử trải nghiệm."
    },
    {
      name: "Lê Bảo Ngọc",
      initials: "BN",
      mssv: "26127313",
      role: "Thành viên",
      isLeader: false,
      avatarGradient: "from-indigo-400 to-blue-400",
      skills: ["Frontend Web", "Dữ liệu", "Quay dựng"],
      task: "Xây dựng trang web giới thiệu nhóm, quản lý dữ liệu hệ thống và tham gia sản xuất, quay dựng phim ngắn."
    },
    {
      name: "Nguyễn Quang Phú",
      initials: "QP",
      mssv: "26127358",
      role: "Thành viên",
      isLeader: false,
      avatarGradient: "from-sky-500 to-indigo-400",
      skills: ["Thu thập dữ liệu", "Vận hành", "Kỹ thuật"],
      task: "Khảo sát thực địa các địa điểm quanh trường, chuẩn hóa dữ liệu bản đồ và hỗ trợ kỹ thuật triển khai."
    }
  ],

  activities: [
    {
      id: 5,
      week: "Tuần 5 • 25/11/2026",
      title: "Thiết kế Poster chính thức & Hoàn thiện Website cập nhật tiến độ",
      status: "doing",
      statusText: "Đang thực hiện",
      assignees: ["Nhựt Nam", "Bảo Ngọc", "Thuý An"],
      tasks: [
        "Lên bố cục Poster khổ A3 giới thiệu tổng quan dự án và tích hợp mã QR truy cập nhanh.",
        "Bổ sung khu vực trưng bày Poster, ấn phẩm truyền thông và kho tài nguyên lên Web nhóm.",
        "Chuẩn bị nội dung thuyết trình báo cáo tiến độ giữa kỳ."
      ],
      imageCaption: "Khu vực hình ảnh bản nháp Poster A3 & giao diện Web Tuần 5",
      extraNote: "Dự kiến chốt bản in Poster vào cuối tuần để chuẩn bị cho buổi triển lãm đồ án."
    },
    {
      id: 4,
      week: "Tuần 4 • 18/11/2026",
      title: "Dựng khung giao diện Web & Quay các phân cảnh chính phim ngắn",
      status: "done",
      statusText: "Hoàn thành",
      assignees: ["Bảo Ngọc", "Đình Huy", "Quốc Đạt"],
      tasks: [
        "Hoàn thành khung giao diện trang giới thiệu nhóm với chế độ Sáng/Tối và bộ lọc nhật ký.",
        "Thực hiện quay các phân cảnh ngoại cảnh cho phim ngắn theo đúng kịch bản phân cảnh.",
        "Rà soát lại danh mục các tính năng cốt lõi của ứng dụng tiện ích."
      ],
      imageCaption: "Khu vực hình ảnh hậu trường quay phim ngắn Tuần 4",
      extraNote: "Toàn bộ cảnh quay ngoại cảnh đã hoàn tất đúng tiến độ dù thời tiết có mưa nhẹ."
    },
    {
      id: 3,
      week: "Tuần 3 • 11/11/2026",
      title: "Thiết kế Wireframe ứng dụng & Chốt kịch bản truyền thông",
      status: "done",
      statusText: "Hoàn thành",
      assignees: ["Nhựt Nam", "Thuý An", "Quang Phú"],
      tasks: [
        "Hoàn thành bản vẽ phác thảo giao diện (Wireframe) cho 5 màn hình chức năng chính.",
        "Chốt kịch bản chi tiết (Storyboard) cho video giới thiệu dự án.",
        "Tổng hợp danh sách hơn 30 địa điểm ăn uống, in ấn, gửi xe quanh trường."
      ],
      imageCaption: "Khu vực hình ảnh bản vẽ Wireframe & họp nhóm Tuần 3",
      extraNote: "Dữ liệu 30 địa điểm đều đã được kiểm chứng thực tế về giá cả và giờ mở cửa."
    },
    {
      id: 2,
      week: "Tuần 2 • 04/11/2026",
      title: "Khảo sát nhu cầu sinh viên & Phân tích yêu cầu hệ thống",
      status: "done",
      statusText: "Hoàn thành",
      assignees: ["Cả nhóm"],
      tasks: [
        "Tạo biểu mẫu khảo sát trực tuyến và thu về hơn 100 phản hồi từ sinh viên Khóa 26.",
        "Phân tích các vấn đề sinh viên thường gặp khi tìm kiếm dịch vụ quanh trường.",
        "Thống nhất quy trình làm việc chung trên Zalo, Google Drive và GitHub."
      ],
      imageCaption: "Khu vực hình ảnh biểu đồ kết quả khảo sát Tuần 2",
      extraNote: "Kết quả khảo sát là nền tảng quan trọng để nhóm thiết kế Infographic cho Poster."
    },
    {
      id: 1,
      week: "Tuần 1 • 28/10/2026",
      title: "Thành lập nhóm & Chốt ý tưởng đề tài đồ án",
      status: "done",
      statusText: "Hoàn thành",
      assignees: ["Cả nhóm"],
      tasks: [
        "Họp mặt làm quen, bầu nhóm trưởng và phân chia vai trò theo thế mạnh từng thành viên.",
        "Thảo luận 3 ý tưởng dự án và chốt đề tài 'Tiện ích quanh trường'.",
        "Lập kế hoạch tiến độ dự kiến cho 10 tuần làm việc."
      ],
      imageCaption: "Khu vực hình ảnh buổi họp đầu tiên Tuần 1",
      extraNote: "100% thành viên tham gia đầy đủ buổi họp khởi động đầu tiên."
    }
  ],

  resources: [
    {
      icon: "file-text",
      title: "Báo cáo đồ án",
      subtitle: "Tài liệu đặc tả & tổng kết",
      status: "Đang cập nhật",
      color: "from-sky-400 to-blue-500"
    },
    {
      icon: "image",
      title: "Bộ Poster & Media",
      subtitle: "File thiết kế A3 & ấn phẩm",
      status: "Sẵn sàng",
      color: "from-cyan-400 to-sky-500"
    },
    {
      icon: "video",
      title: "Phim ngắn dự án",
      subtitle: "Video giới thiệu 7–10 phút",
      status: "Đang hậu kỳ",
      color: "from-blue-400 to-indigo-400"
    },
    {
      icon: "code-2",
      title: "Mã nguồn & Demo",
      subtitle: "GitHub Repository & Web",
      status: "Hoạt động",
      color: "from-sky-500 to-cyan-500"
    }
  ]
};

// ==========================================
// 2. LOGIC HIỂN THỊ & TƯƠNG TÁC GIAO DIỆN
// ==========================================
function refreshIcons() {
  if (window.lucide) {
    lucide.createIcons();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const info = PROJECT_DATA.groupInfo;

  // 1. Render thông tin Hero & Footer
  document.getElementById('nav-logo').textContent = info.logoText;
  document.getElementById('hero-badge').textContent = info.badge;
  document.getElementById('hero-institution').innerHTML = `
    <div>${info.university}</div>
    <div>${info.school} • ${info.faculty} • ${info.cohort}</div>
  `;
  document.getElementById('hero-title').innerHTML = info.title.replace(
    "Giải Pháp Số",
    '<span class="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-400 dark:from-sky-300 dark:via-blue-300 dark:to-cyan-200 bg-clip-text text-transparent">Giải Pháp Số</span>'
  );
  document.getElementById('hero-subtitle').textContent = info.subtitle;
  document.getElementById('stat-activities').textContent = String(PROJECT_DATA.activities.length).padStart(2, '0');
  document.getElementById('footer-group').textContent = `${info.logoText} • ${info.course} • ${info.cohort}`;
  document.getElementById('footer-school').innerHTML = `
    <div>${info.university}</div>
    <div class="text-xs text-slate-400 dark:text-slate-500 mt-0.5">${info.school} • ${info.faculty}</div>
  `;

  // 2. Render About Cards & Feature Pills
  document.getElementById('about-grid').innerHTML = PROJECT_DATA.aboutCards.map(card => `
    <div class="group relative p-7 rounded-3xl bg-white/85 dark:bg-white/[0.04] backdrop-blur-md border border-sky-100 dark:border-white/10 ${card.borderHover} shadow-sm hover:shadow-xl hover:shadow-sky-200/40 dark:hover:shadow-none hover:-translate-y-1 transition duration-300">
      <div class="w-12 h-12 rounded-2xl bg-gradient-to-tr ${card.gradient} text-white flex items-center justify-center mb-5 shadow-md shadow-sky-300/30">
        <i data-lucide="${card.icon}" class="w-6 h-6"></i>
      </div>
      <h3 class="text-xl font-bold mb-2.5">${card.title}</h3>
      <p class="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed">${card.desc}</p>
    </div>
  `).join('');

  document.getElementById('feature-pills').innerHTML = `
    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="text-sm font-extrabold text-slate-800 dark:text-white shrink-0 flex items-center gap-2">
        <i data-lucide="zap" class="w-4 h-4 text-sky-500"></i>
        Hạng mục sản phẩm:
      </div>
      <div class="flex flex-wrap gap-2.5">
        ${PROJECT_DATA.coreFeatures.map(f => `
          <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white/90 dark:bg-white/10 text-slate-700 dark:text-slate-200 border border-sky-200/70 dark:border-white/10 shadow-sm">
            <i data-lucide="${f.icon}" class="w-3.5 h-3.5 text-sky-500 dark:text-sky-300"></i>
            ${f.label}
          </span>
        `).join('')}
      </div>
    </div>
  `;

  // 3. Render Featured Poster & Showcase Grid
  const fp = PROJECT_DATA.featuredPoster;
  document.getElementById('featured-poster').innerHTML = `
    <div class="rounded-3xl bg-white/90 dark:bg-white/[0.04] backdrop-blur-md border border-sky-200/80 dark:border-sky-400/20 p-6 sm:p-8 lg:p-10 shadow-lg shadow-sky-200/30 dark:shadow-none">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <!-- Khung Poster tỷ lệ dọc 3:4 -->
        <div class="lg:col-span-5">
          <div class="aspect-[3/4] w-full max-w-sm mx-auto rounded-2xl poster-frame-bg border-2 border-dashed border-sky-300 dark:border-sky-400/35 flex flex-col items-center justify-between p-6 text-center relative overflow-hidden">
            <div class="w-full flex items-center justify-between text-[11px] font-bold text-sky-700 dark:text-sky-300">
              <span>NHÓM 02 • HCMUS</span>
              <span>A3 POSTER</span>
            </div>
            
            <div class="my-auto flex flex-col items-center">
              <div class="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-400 to-blue-500 text-white flex items-center justify-center mb-3 shadow-md shadow-sky-300/40">
                <i data-lucide="file-image" class="w-7 h-7"></i>
              </div>
              <p class="text-sm font-bold text-slate-800 dark:text-white mb-1">${fp.placeholderLabel}</p>
              <p class="text-xs text-slate-500 dark:text-slate-400">Sẵn sàng chèn file ảnh Poster thiết kế</p>
            </div>

            <div class="w-full pt-3 border-t border-sky-300/40 dark:border-white/10 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Khóa 26 • Khoa CNTT</span>
              <span class="inline-flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-300">
                <i data-lucide="qr-code" class="w-3.5 h-3.5"></i> QR Demo
              </span>
            </div>
          </div>
        </div>

        <!-- Thông tin chi tiết Poster -->
        <div class="lg:col-span-7">
          <span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-sky-100/90 dark:bg-sky-500/15 text-sky-700 dark:text-sky-200 border border-sky-200/80 dark:border-sky-400/25 mb-4">
            ${fp.badge}
          </span>
          <h3 class="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">${fp.title}</h3>
          <p class="text-sm sm:text-base font-semibold italic text-sky-600 dark:text-sky-300 mb-4">${fp.tagline}</p>
          <p class="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">${fp.description}</p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6">
            ${fp.specs.map(s => `
              <div class="p-3.5 rounded-2xl bg-sky-50/70 dark:bg-white/[0.04] border border-sky-100 dark:border-white/10">
                <div class="text-[11px] font-bold uppercase tracking-wider text-sky-500/80 dark:text-sky-300/70">${s.label}</div>
                <div class="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">${s.value}</div>
              </div>
            `).join('')}
          </div>

          <button onclick="openPosterModal()" class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-500 hover:brightness-105 text-white text-xs font-bold shadow-md shadow-sky-400/25 transition">
            <i data-lucide="maximize-2" class="w-4 h-4"></i>
            Xem cấu trúc nội dung Poster
          </button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('showcase-grid').innerHTML = PROJECT_DATA.showcaseItems.map(item => `
    <div class="group p-6 rounded-3xl bg-white/90 dark:bg-white/[0.04] backdrop-blur-md border border-sky-100 dark:border-white/10 hover:border-sky-300 shadow-sm hover:shadow-xl hover:shadow-sky-200/30 dark:hover:shadow-none hover:-translate-y-1 transition duration-300 flex flex-col">
      <div class="flex items-center justify-between gap-2 mb-4">
        <span class="text-[11px] font-extrabold uppercase tracking-wider text-sky-600 dark:text-sky-300">${item.category}</span>
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-100/80 dark:bg-sky-500/15 text-sky-700 dark:text-sky-200">${item.tag}</span>
      </div>

      <div class="aspect-video w-full rounded-2xl placeholder-vibrant border-2 border-dashed border-sky-300/70 dark:border-sky-400/25 flex flex-col items-center justify-center p-4 text-center mb-4">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-tr ${item.gradient} text-white flex items-center justify-center mb-2 shadow-sm">
          <i data-lucide="${item.icon}" class="w-5 h-5"></i>
        </div>
        <span class="text-xs font-semibold text-slate-600 dark:text-slate-300">${item.placeholderText}</span>
      </div>

      <h3 class="text-lg font-bold mb-2">${item.title}</h3>
      <p class="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed mb-4 flex-1">${item.desc}</p>
      
      <div class="pt-3 border-t border-sky-100 dark:border-white/10 text-xs text-slate-500 dark:text-slate-400">
        ${item.details}
      </div>
    </div>
  `).join('');

  // 4. Render Members Grid
  document.getElementById('members-grid').innerHTML = PROJECT_DATA.members.map(m => `
    <div class="p-6 rounded-3xl bg-white/90 dark:bg-white/[0.04] backdrop-blur-md border ${
      m.isLeader 
        ? 'border-sky-300 dark:border-sky-400/40 shadow-md shadow-sky-200/40 dark:shadow-none' 
        : 'border-sky-100 dark:border-white/10 shadow-sm'
    } hover:-translate-y-1.5 hover:shadow-xl hover:shadow-sky-200/40 dark:hover:shadow-none transition duration-300 flex flex-col">
      <div class="flex items-center gap-4 mb-4">
        <div class="w-14 h-14 rounded-2xl bg-gradient-to-br ${m.avatarGradient} text-white font-extrabold text-lg flex items-center justify-center shrink-0 shadow-md shadow-sky-300/30">
          ${m.initials}
        </div>
        <div>
          <h3 class="font-bold text-base text-slate-900 dark:text-white">${m.name}</h3>
          <div class="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-0.5">MSSV: ${m.mssv}</div>
          <span class="inline-flex items-center gap-1 mt-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
            m.isLeader 
              ? 'bg-gradient-to-r from-sky-500 to-blue-500 text-white shadow-sm' 
              : 'bg-sky-100/80 text-sky-700 dark:bg-sky-500/15 dark:text-sky-200'
          }">
            ${m.isLeader ? '<i data-lucide="crown" class="w-3 h-3"></i>' : ''}
            ${m.role}
          </span>
        </div>
      </div>
      <p class="text-sm text-slate-600 dark:text-slate-300/90 leading-relaxed mb-4 flex-1">
        ${m.task}
      </p>
      <div class="flex flex-wrap gap-1.5 pt-3 border-t border-sky-100 dark:border-white/10">
        ${m.skills.map(skill => `
          <span class="px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-sky-50 dark:bg-white/5 text-sky-700 dark:text-sky-200">
            #${skill}
          </span>
        `).join('')}
      </div>
    </div>
  `).join('');

  // 5. Render Activities Timeline
  const timelineItems = document.getElementById('timeline-items');
  function renderActivities(filter = 'all') {
    const filtered = filter === 'all' 
      ? PROJECT_DATA.activities 
      : PROJECT_DATA.activities.filter(item => item.status === filter);

    timelineItems.innerHTML = filtered.map(act => {
      const isDone = act.status === 'done';
      const badgeStyle = isDone
        ? 'bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-sm shadow-sky-400/20'
        : 'bg-gradient-to-r from-blue-400 to-indigo-400 text-white shadow-sm shadow-blue-400/20';

      const dotStyle = isDone
        ? 'bg-gradient-to-tr from-sky-400 to-blue-500 shadow-md shadow-sky-400/40'
        : 'bg-gradient-to-tr from-cyan-400 to-sky-500 shadow-md shadow-cyan-400/40 animate-pulse';

      return `
        <div class="relative pl-8 sm:pl-10 timeline-item-animate">
          <span class="absolute -left-[9px] top-2 w-5 h-5 rounded-full border-4 border-[#F4F9FF] dark:border-[#08111E] ${dotStyle}"></span>
          
          <div class="p-6 sm:p-7 rounded-3xl bg-white/90 dark:bg-white/[0.04] backdrop-blur-md border border-sky-100 dark:border-white/10 shadow-sm hover:shadow-lg hover:shadow-sky-200/30 dark:hover:shadow-none transition">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span class="text-xs font-extrabold uppercase tracking-wider bg-gradient-to-r from-sky-600 to-blue-500 dark:from-sky-300 dark:to-blue-300 bg-clip-text text-transparent">
                ${act.week}
              </span>
              <span class="px-3 py-1 rounded-full text-xs font-bold ${badgeStyle}">
                ${act.statusText}
              </span>
            </div>

            <h3 class="text-lg sm:text-xl font-extrabold mb-4">${act.title}</h3>

            <ul class="space-y-2.5 mb-5 text-sm text-slate-600 dark:text-slate-300">
              ${act.tasks.map(t => `
                <li class="flex items-start gap-2.5">
                  <i data-lucide="check-circle-2" class="w-4 h-4 text-sky-500 shrink-0 mt-0.5"></i>
                  <span>${t}</span>
                </li>
              `).join('')}
            </ul>

            <div class="aspect-video w-full rounded-2xl placeholder-vibrant border-2 border-dashed border-sky-300/70 dark:border-sky-400/25 flex flex-col items-center justify-center p-4 text-center mb-4">
              <div class="w-11 h-11 rounded-xl bg-white/85 dark:bg-white/10 flex items-center justify-center mb-2 shadow-sm">
                <i data-lucide="image" class="w-5 h-5 text-sky-500 dark:text-sky-300"></i>
              </div>
              <span class="text-xs font-semibold text-slate-600 dark:text-slate-300">${act.imageCaption}</span>
            </div>

            ${act.extraNote ? `
              <div class="p-3 rounded-xl bg-sky-50/90 dark:bg-sky-500/10 text-xs text-slate-600 dark:text-slate-300 mb-4 flex items-center gap-2">
                <i data-lucide="info" class="w-4 h-4 text-sky-500 dark:text-sky-300 shrink-0"></i>
                <span>${act.extraNote}</span>
              </div>
            ` : ''}

            <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-sky-100 dark:border-white/10">
              <span class="text-xs font-semibold text-slate-400">Phụ trách:</span>
              ${act.assignees.map(person => `
                <span class="px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-500/15 text-sky-700 dark:text-sky-200 border border-sky-200/60 dark:border-sky-400/20">
                  ${person}
                </span>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }).join('');

    refreshIcons();
  }

  renderActivities();

  // 6. Render Resources Grid
  document.getElementById('resources-grid').innerHTML = PROJECT_DATA.resources.map(res => `
    <div class="p-5 rounded-3xl bg-white/90 dark:bg-white/[0.04] backdrop-blur-md border border-sky-100 dark:border-white/10 hover:border-sky-300 shadow-sm hover:-translate-y-1 transition duration-200">
      <div class="flex items-center justify-between mb-4">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-tr ${res.color} text-white flex items-center justify-center shadow-sm">
          <i data-lucide="${res.icon}" class="w-5 h-5"></i>
        </div>
        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-50 dark:bg-white/10 text-sky-700 dark:text-sky-200">
          ${res.status}
        </span>
      </div>
      <h3 class="font-bold text-base mb-1">${res.title}</h3>
      <p class="text-xs text-slate-500 dark:text-slate-400">${res.subtitle}</p>
    </div>
  `).join('');

  refreshIcons();

  // 7. Xử lý nút Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-gradient-to-r', 'from-sky-500', 'to-blue-500', 'text-white', 'shadow-sm');
        b.classList.add('text-slate-600', 'dark:text-slate-300');
      });
      btn.classList.add('bg-gradient-to-r', 'from-sky-500', 'to-blue-500', 'text-white', 'shadow-sm');
      btn.classList.remove('text-slate-600', 'dark:text-slate-300');
      
      renderActivities(btn.dataset.filter);
    });
  });

  // 8. Xử lý Dark/Light Mode
  document.getElementById('theme-toggle').addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
  });

  // 9. Xử lý Modal chi tiết Poster
  const modal = document.getElementById('detail-modal');
  const closeModalBtn = document.getElementById('close-modal');
  
  window.openPosterModal = () => {
    document.getElementById('modal-body').innerHTML = `
      <span class="inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-sky-100 dark:bg-sky-500/15 text-sky-700 dark:text-sky-200 mb-3">
        CHI TIẾT BỐ CỤC POSTER A3
      </span>
      <h3 class="text-2xl font-extrabold mb-2">${PROJECT_DATA.featuredPoster.title}</h3>
      <p class="text-sm text-slate-600 dark:text-slate-300 mb-5">${PROJECT_DATA.featuredPoster.description}</p>
      
      <div class="space-y-3 text-sm">
        <div class="p-4 rounded-2xl bg-sky-50/90 dark:bg-white/5 border border-sky-200/70 dark:border-white/10">
          <div class="font-bold text-sky-700 dark:text-sky-300 mb-1">1. Phần Header (15% diện tích trên)</div>
          <p class="text-xs text-slate-600 dark:text-slate-300">Logo ĐHQG-HCM & Trường ĐH Khoa Học Tự Nhiên, Khoa Công Nghệ Thông Tin – Khóa 26, tên nhóm và Slogan dự án.</p>
        </div>
        <div class="p-4 rounded-2xl bg-blue-50/80 dark:bg-white/5 border border-blue-200/70 dark:border-white/10">
          <div class="font-bold text-blue-700 dark:text-blue-300 mb-1">2. Phần Trung tâm (55% diện tích giữa)</div>
          <p class="text-xs text-slate-600 dark:text-slate-300">Trình bày 3 cột: Thực trạng khảo sát (Infographic), Giải pháp công nghệ và Mockup giao diện Web App.</p>
        </div>
        <div class="p-4 rounded-2xl bg-cyan-50/80 dark:bg-white/5 border border-cyan-200/70 dark:border-white/10">
          <div class="font-bold text-cyan-700 dark:text-cyan-300 mb-1">3. Phần Footer (30% diện tích dưới)</div>
          <p class="text-xs text-slate-600 dark:text-slate-300">Danh sách 6 thành viên thực hiện cùng MSSV, mã QR dẫn trực tiếp đến Website nhóm và Video phim ngắn.</p>
        </div>
      </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  closeModalBtn.addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  });
});