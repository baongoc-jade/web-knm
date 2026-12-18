const watchBtn = document.getElementById('watchBtn');
const videoModal = document.getElementById('videoModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const moviePlayer = document.getElementById('moviePlayer');

// Mở trình phát video YouTube khi bấm XEM PHIM
watchBtn.addEventListener('click', () => {
  if (moviePlayer.dataset.src) {
    moviePlayer.src = moviePlayer.dataset.src;
  }
  videoModal.classList.add('open');
});

// Đóng trình phát video và tắt tiếng
function closeVideoModal() {
  videoModal.classList.remove('open');
  moviePlayer.src = '';
}

closeModalBtn.addEventListener('click', closeVideoModal);
videoModal.addEventListener('click', (e) => {
  if (e.target === videoModal) closeVideoModal();
});

// Dữ liệu thông tin chi tiết 6 thành viên (đồng bộ với index.html)
const membersData = [
  {
    name: 'Nguyễn Thị Thuý An',
    id: '26127008',
    role: 'Thành viên',
    photo: 'member1.jpg',
    task: 'Thiết kế logo, thẻ đeo, poster, viết nhật ký quay phim, viết kịch bản.',
    bio: 'Thích màu xanh da trời.',
    strength: 'Chơi bóng chuyền, chơi ở vị trí libero và chuyền hai.'
  },
  {
    name: 'Trương Quốc Đạt',
    id: '26127075',
    role: 'Nhóm trưởng',
    photo: 'member2.jpg',
    task: 'Diễn viên, phân công công việc, chỉnh sửa kịch bản.',
    bio: 'Thích chơi thể thao.',
    strength: 'Code C++.'
  },
  {
    name: 'Dương Đình Huy',
    id: '26127165',
    role: 'Thành viên',
    photo: 'member3.jpg',
    task: 'Diễn viên chính, viết biên bản.',
    bio: 'Thích ngủ.',
    strength: 'Ăn.'
  },
  {
    name: 'Nguyễn Nhựt Nam',
    id: '26127304',
    role: 'Thành viên',
    photo: 'member4.jpg',
    task: 'Quay phim, hậu kỳ.',
    bio: 'Thích màu hồng, ghét sự giả dối.',
    strength: 'Đi top.'
  },
  {
    name: 'Lê Bảo Ngọc',
    id: '26127313',
    role: 'Thành viên',
    photo: 'member5.jpg',
    task: 'Diễn viên, thiết kế web, kiểm tra tổng thể, viết kịch bản.',
    bio: 'Thích màu hồng.',
    strength: 'Chơi cầu lông và cờ tướng.'
  },
  {
    name: 'Nguyễn Quang Phú',
    id: '26127358',
    role: 'Thành viên',
    photo: 'member6.jpg',
    task: 'Quay phim, hậu kỳ.',
    bio: 'Thích nghe nhạc.',
    strength: 'Quay dựng video.'
  }
];

const memberModal = document.getElementById('memberModal');
const closeMemberBtn = document.getElementById('closeMemberBtn');
const detailPhoto = document.getElementById('detailPhoto');
const detailName = document.getElementById('detailName');
const detailId = document.getElementById('detailId');
const detailRole = document.getElementById('detailRole');
const detailTask = document.getElementById('detailTask');
const detailBio = document.getElementById('detailBio');
const detailStrength = document.getElementById('detailStrength');

document.querySelectorAll('.member-card').forEach((card) => {
  card.addEventListener('click', () => {
    const index = Number(card.dataset.member);
    const member = membersData[index];
    if (!member) return;

    detailPhoto.src = member.photo;
    detailPhoto.alt = member.name;
    detailName.textContent = member.name;
    detailId.textContent = member.id;
    detailRole.textContent = member.role;
    detailTask.textContent = member.task;
    detailBio.textContent = member.bio;
    detailStrength.textContent = member.strength || 'Đang cập nhật...';

    memberModal.classList.add('open');
  });
});

function closeMemberModal() {
  memberModal.classList.remove('open');
}

closeMemberBtn.addEventListener('click', closeMemberModal);
memberModal.addEventListener('click', (e) => {
  if (e.target === memberModal) closeMemberModal();
});

// Phóng to ảnh Logo / Thẻ đeo
const imageModal = document.getElementById('imageModal');
const closeImageBtn = document.getElementById('closeImageBtn');
const imageModalTitle = document.getElementById('imageModalTitle');
const imageModalSrc = document.getElementById('imageModalSrc');

document.querySelectorAll('.zoomable-card').forEach((card) => {
  card.addEventListener('click', () => {
    imageModalTitle.textContent = card.dataset.title || 'XEM ẢNH';
    imageModalSrc.src = card.dataset.img;
    imageModal.classList.add('open');
  });
});

function closeImageModal() {
  imageModal.classList.remove('open');
}

closeImageBtn.addEventListener('click', closeImageModal);
imageModal.addEventListener('click', (e) => {
  if (e.target === imageModal) closeImageModal();
});

// Đóng tất cả modal bằng phím Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (videoModal.classList.contains('open')) closeVideoModal();
    if (memberModal.classList.contains('open')) closeMemberModal();
    if (imageModal.classList.contains('open')) closeImageModal();
  }
});

// Hiệu ứng hiện dần khi cuộn trang (Scroll Reveal)
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// Thanh tiến trình cuộn & nút Lên đầu trang
const scrollProgress = document.getElementById('scrollProgress');
const backToTopBtn = document.getElementById('backToTopBtn');

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = `${percent}%`;

  if (scrollTop > 320) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});