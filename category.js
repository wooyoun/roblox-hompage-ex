// url 주소에서 카테고리 ID 값을 추출하는 함수 (?id=1 등)
function getCategoryIdFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return params.get('id');
}

// 1. 카테고리별 설명 메시지 매핑 추가 (내용을 더 풍부하게)
const categoryDescriptions = {
    1: "광활한 세계를 탐험하고 숨겨진 보물을 찾아 모험을 떠나보세요!", // 어드벤처
    2: "나만의 마을, 도시, 혹은 우주정거장을 짓고 관리하는 시뮬레이션 경험.", // 시뮬레이터
    3: "다른 사람이 되어 역할극을 즐기고 새로운 친구들과 소통해보세요.", // 롤플레잉
    4: "화려한 전투와 짜릿한 타격감으로 무장한 액션 게임의 세계!", // 액션
    5: "극한의 환경에서 살아남기 위해 자원을 모으고 생존하세요.", // 서바이벌
    6: "언제 어디서나 가볍고 즐겁게 즐길 수 있는 미니 게임 모음.", // 캐주얼
    7: "비즈니스를 성장시키고 엄청난 부를 축적하는 타이쿤 세계.", // 타이쿤
    8: "함정과 장애물을 피해서 끝까지 도달하는 스릴 넘치는 오비 게임!" // 오비(Obby)
};

// 2. 카테고리별 예제용 세부 게임 데이터 모음 (데이터 부족 방지)
const detailedCategoryGames = [
    { catId: 1, id: 101, title: "입양하세요!", likes: "98%", users: "1.2M", img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=300&h=168&fit=crop" },
    { catId: 1, id: 102, title: "보물선 만들기", likes: "95%", users: "60K", img: "https://images.unsplash.com/photo-1593414220166-085ba4613ff5?q=80&w=300&h=168&fit=crop" },
    { catId: 2, id: 201, title: "벌떼 시뮬레이터", likes: "94%", users: "200K", img: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?q=80&w=300&h=168&fit=crop" },
    { catId: 2, id: 202, title: "차량 시뮬레이터", likes: "89%", users: "85K", img: "https://images.unsplash.com/photo-1592862021183-149b2de21469?q=80&w=300&h=168&fit=crop" },
    { catId: 3, id: 301, title: "브룩헤이븐 RP", likes: "90%", users: "800K", img: "https://images.unsplash.com/photo-1517594422361-5e18d04ac3aa?q=80&w=300&h=168&fit=crop" },
    { catId: 3, id: 302, title: "미프시티", likes: "85%", users: "50K", img: "https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=300&h=168&fit=crop" },
    { catId: 4, id: 401, title: "블록스 프루츠", likes: "96%", users: "900K", img: "https://images.unsplash.com/photo-1627856013091-fed6e4e09d11?q=80&w=300&h=168&fit=crop" },
    { catId: 4, id: 402, title: "아스널", likes: "91%", users: "30K", img: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=300&h=168&fit=crop" },
    { catId: 5, id: 501, title: "자연재해 서바이벌", likes: "92%", users: "150K", img: "https://images.unsplash.com/photo-1580130089855-6625805466c1?q=80&w=300&h=168&fit=crop" },
    { catId: 5, id: 502, title: "생존 게임", likes: "88%", users: "20K", img: "https://images.unsplash.com/photo-1506744626753-1fa76f111867?q=80&w=300&h=168" },
    { catId: 6, id: 601, title: "숨바꼭질 익스트림", likes: "93%", users: "25K", img: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=300&h=168&fit=crop" },
    { catId: 7, id: 701, title: "테마파크 타이쿤 2", likes: "95%", users: "40K", img: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=300&h=168&fit=crop" },
    { catId: 8, id: 801, title: "타워 오브 헬", likes: "99%", users: "500K", img: "https://images.unsplash.com/photo-1638206118012-1ce8a03ca22a?q=80&w=300&h=168&fit=crop" }
];

document.addEventListener("DOMContentLoaded", () => {
    // 1. URL에서 선택한 카테고리 확인
    const currentCategoryId = parseInt(getCategoryIdFromUrl());

    if (isNaN(currentCategoryId)) {
        // 아이디 값이 없으면 홈으로 튕겨냄
        if (window.location.pathname.includes('category.html')) {
            window.location.href = 'index.html';
        }
        return;
    }

    // 2. 카테고리 기본 정보(기호, 이름) 찾기 (script.js의 categories 변수 사용)
    const categoryInfo = categories.find(cat => cat.id === currentCategoryId);

    if (categoryInfo) {
        // 상단 제목 및 아이콘 교체
        const iconEl = document.getElementById("cat-icon");
        const titleEl = document.getElementById("cat-title");
        const descEl = document.getElementById("cat-desc");

        if (iconEl && titleEl && descEl) {
            iconEl.innerText = categoryInfo.icon;
            titleEl.innerText = categoryInfo.name + " 게임";
            descEl.innerText = categoryDescriptions[currentCategoryId] || "재미있는 전 세계 친구들의 모험이 시작됩니다.";
        }

        // 해당 카테고리에 맞는 게임만 필터링 (가짜 게임 데이터 6~8개 복제하여 풍성하게 보이기)
        const matchingGames = detailedCategoryGames.filter(game => game.catId === currentCategoryId);

        // 데이터가 모자란 경우를 위해 카테고리에 맞는 리스트를 임의로 늘림 (화면이 비어보이지 않게)
        let displayGames = [...matchingGames];
        while (displayGames.length > 0 && displayGames.length < 8) {
            displayGames.push({ ...displayGames[displayGames.length % matchingGames.length], id: Math.random() });
        }

        // 3. 화면에 카테고리 전용 게임 카드 렌더링
        const container = document.getElementById("category-game-container");
        if (container && displayGames.length > 0) {
            container.innerHTML = displayGames.map(game => `
                <div class="glass-card rounded-2xl overflow-hidden group cursor-pointer hover:-translate-y-2 hover:shadow-blue-900/20 shadow-lg transition-all duration-300 border border-slate-700 hover:border-blue-500">
                    <div class="relative aspect-video overflow-hidden">
                        <img src="${game.img}" alt="${game.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
                        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div class="w-14 h-14 bg-blue-600 rounded-full flex flex-col items-center justify-center shadow-[0_0_15px_rgba(37,99,235,0.8)] border-2 border-slate-900">
                                <span class="text-white text-lg font-bold">입장</span>
                            </div>
                        </div>
                    </div>
                    <div class="p-4 flex flex-col gap-2 bg-slate-800/50 backdrop-blur-sm">
                        <h3 class="font-bold text-slate-100 truncate text-lg group-hover:text-blue-400 transition-colors">${game.title}</h3>
                        <div class="flex items-center justify-between text-xs font-semibold text-slate-400 mt-1">
                            <div class="flex items-center gap-3 bg-slate-950/50 px-3 py-1.5 rounded-full border border-slate-700">
                                <span class="flex items-center gap-1 text-green-400">
                                    <span>👍</span> ${game.likes}
                                </span>
                                <span class="text-slate-600">|</span>
                                <span class="flex items-center gap-1 text-blue-300">
                                    <span>👤</span> ${game.users}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            `).join('');
        } else if (container) {
            container.innerHTML = `<div class="col-span-full py-20 text-center text-slate-400 text-lg">아직 등록된 게임이 없습니다.</div>`;
        }
    }
});
