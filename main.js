const watchBtn = document.getElementById('watchBtn');
const videoModal = document.getElementById('videoModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const moviePlayer = document.getElementById('moviePlayer');

// Mở trình phát video khi bấm XEM PHIM
watchBtn.addEventListener('click', () => {
  videoModal.classList.add('open');
  moviePlayer.play().catch(() => {});
});

// Đóng trình phát video
function closeVideoModal() {
  videoModal.classList.remove('open');
  moviePlayer.pause();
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
    task: 'Thiết kế logo, thẻ đeo, poster.',
    bio: 'Thích màu xanh da trời.',
    strength: 'chơi bóng chuyền, chơi ở vị trí libero và chuyền hai.'
  },
  {
    name: 'Trương Quốc Đạt',
    id: '26127075',
    role: 'Nhóm trưởng',
    photo: 'member2.jpg',
    task: 'Phân công công việc và kiểm tra tổng thể.',
    bio: 'Thích lập trình web và quay dựng phim ngắn học đường.',
    strength: 'Quản lý tiến độ, lập trình web và diễn xuất.'
  },
  {
    name: 'Dương Đình Huy',
    id: '26127165',
    role: 'Thành viên',
    photo: 'member3.jpg',
    task: 'Diễn viên chính.',
    bio: 'Cập nhật phần giới thiệu ngắn.',
    strength: 'Đang cập nhật...'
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
    task: 'Diễn viên, thiết kế web.',
    bio: 'Thích màu hồng.',
    strength: 'chơi cầu lông.'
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

// Đóng modal bằng phím Esc
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (videoModal.classList.contains('open')) closeVideoModal();
    if (memberModal.classList.contains('open')) closeMemberModal();
  }
});