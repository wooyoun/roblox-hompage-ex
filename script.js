// 1. 임시 게임 목록 데이터
const gameList = [
    { id: 1, title: "입양하세요!", likes: "98%", users: "1.2M", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=300&h=168&fit=crop" },
    { id: 2, title: "블록스 프루츠", likes: "96%", users: "900K", img: "https://images.unsplash.com/photo-1627856013091-fed6e4e09d11?q=80&w=300&h=168&fit=crop" },
    { id: 3, title: "타워 오브 헬", likes: "99%", users: "500K", img: "https://images.unsplash.com/photo-1638206118012-1ce8a03ca22a?q=80&w=300&h=168&fit=crop" },
    { id: 4, title: "베드워즈", likes: "95%", users: "300K", img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=300&h=168&fit=crop" },
    { id: 5, title: "머더 미스터리 2", likes: "97%", users: "450K", img: "https://images.unsplash.com/photo-1614027164847-1b28cfe1df60?q=80&w=300&h=168&fit=crop" },
    { id: 6, title: "자연재해 서바이벌", likes: "92%", users: "150K", img: "https://images.unsplash.com/photo-1580130089855-6625805466c1?q=80&w=300&h=168&fit=crop" },
    { id: 7, title: "벌떼 시뮬레이터", likes: "94%", users: "200K", img: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=300&h=168&fit=crop" },
    { id: 8, title: "차량 시뮬레이터", likes: "89%", users: "85K", img: "https://images.unsplash.com/photo-1592862021183-149b2de21469?q=80&w=300&h=168&fit=crop" },
];

// 2. 추천 카테고리 기호와 이름 데이터
const categories = [
    { id: 1, name: "어드벤처", icon: "⚔️" },
    { id: 2, name: "시뮬레이터", icon: "🏙️" },
    { id: 3, name: "롤플레잉", icon: "🎭" },
    { id: 4, name: "액션", icon: "🔥" },
    { id: 5, name: "서바이벌", icon: "🧟" },
    { id: 6, name: "캐주얼", icon: "🎮" },
    { id: 7, name: "타이쿤", icon: "💰" },
    { id: 8, name: "오비(Obby)", icon: "🏃" },
];

// 3. 공지사항 및 커뮤니티 게시물의 가짜 데이터
const noticeData = [
    { id: 1, title: "[필독] 새로운 서비스 이용 약관 안내", date: "2026.03.01", isNew: true },
    { id: 2, title: "이번 주말 경험치 2배 이벤트 안내!", date: "2026.02.28", isNew: true },
    { id: 3, title: "버그 수정 및 서버 안정화 작업 완료", date: "2026.02.25", isNew: false },
    { id: 4, title: "신규 크리에이터 프로그램 안내", date: "2026.02.20", isNew: false },
];

const communityData = [
    { id: 1, title: "입양하세요! 펫 교환 구합니다ㅠㅠ", author: "초보유저", comments: 12 },
    { id: 2, title: "무서운 게임 추천해주세요!", author: "공포매니아", comments: 45 },
    { id: 3, title: "타워 오브 헬 마의 구간 통과하는 법", author: "고인물", comments: 8 },
    { id: 4, title: "오늘 같이 액션 게임 파티 맺으실 분~", author: "액션짱", comments: 23 },
];

// 4. 브라우저가 화면을 모두 불러온 후 코드를 실행합니다.
document.addEventListener("DOMContentLoaded", () => {
    // 추천 카테고리 HTML 생성하여 넣기
    const categoryContainer = document.getElementById("category-container");
    if (categoryContainer) {
        // map()을 이용해 각 데이터를 테일윈드 스타일을 입힌 버튼 HTML로 변환합니다.
        categoryContainer.innerHTML = categories.map(cat => `
            <a href="category.html?id=${cat.id}" class="glass-card flex items-center justify-center gap-2 px-5 py-3 rounded-xl whitespace-nowrap hover:-translate-y-1 hover:border-blue-400 group transition-all duration-300">
                <span class="text-xl group-hover:scale-110 transition-transform">${cat.icon}</span>
                <span class="font-semibold text-slate-200 group-hover:text-white transition-colors">${cat.name}</span>
            </a>
        `).join('');
    }

    // 게임 카드 HTML 생성하여 넣기
    const gameContainer = document.getElementById("game-container");
    if (gameContainer) {
        gameContainer.innerHTML = gameList.map(game => `
            <div class="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-blue-900/20 hover:border-slate-600 transition-all duration-300">
                <div class="relative aspect-video overflow-hidden">
                    <img src="${game.img}" alt="${game.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                    <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg shadow-green-500/50 pl-1">
                            <span class="text-white text-xl">▶</span>
                        </div>
                    </div>
                </div>
                <div class="p-4 flex flex-col gap-2">
                    <h3 class="font-bold text-slate-100 truncate text-lg group-hover:text-blue-400 transition-colors">${game.title}</h3>
                    <div class="flex items-center justify-between text-xs font-medium text-slate-400">
                        <div class="flex items-center gap-3">
                            <span class="flex items-center gap-1 text-green-400">
                                <span>👍</span> ${game.likes}
                            </span>
                            <span class="flex items-center gap-1">
                                <span>👤</span> ${game.users}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // 공지사항 데이터 렌더링
    const noticeBoard = document.getElementById("notice-board");
    if (noticeBoard) {
        noticeBoard.innerHTML = noticeData.map(notice => `
            <li class="group cursor-pointer flex flex-col gap-1 w-full rounded-lg hover:bg-slate-800/50 p-2 transition-colors -mx-2">
                <div class="flex items-center gap-2">
                    ${notice.isNew ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">NEW</span>' : ''}
                    <h3 class="text-sm font-medium text-slate-200 group-hover:text-white transition truncate flex-1">${notice.title}</h3>
                </div>
                <span class="text-xs text-slate-500">${notice.date}</span>
            </li>
        `).join('');
    }

    // 커뮤니티 데이터 렌더링
    const communityBoard = document.getElementById("community-board");
    if (communityBoard) {
        communityBoard.innerHTML = communityData.map(post => `
             <li class="group cursor-pointer flex flex-col gap-1 w-full rounded-lg hover:bg-slate-800/50 p-2 transition-colors -mx-2">
                <div class="flex items-center justify-between gap-4">
                    <h3 class="text-sm font-medium text-slate-200 group-hover:text-blue-400 transition truncate flex-1">${post.title}</h3>
                    <div class="flex items-center gap-1 text-xs text-slate-400 whitespace-nowrap bg-slate-900 px-2 py-0.5 rounded-full border border-slate-700">
                        <span>💬</span> ${post.comments}
                    </div>
                </div>
                <span class="text-xs text-slate-500">작성자: ${post.author}</span>
            </li>
        `).join('');
    }
});
