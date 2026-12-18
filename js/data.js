/* =========================================================
   콘텐츠 데이터 — 여기만 수정하면 홈 / 프로젝트 / 상세 / 아티클 페이지에 반영됩니다.
   이미지는 assets/images/ 안의 파일을 같은 이름으로 교체하거나 경로를 바꿔 주세요.
   ========================================================= */
window.SITE = {
  brand: "Portfolio",                 // 로고 텍스트
  email: "hello@yourname.com",
  phone: "+82 10-0000-0000",
  location: "Seoul, Korea",
  social: [
    { label: "Instagram", url: "#" },
    { label: "Behance", url: "#" },
    { label: "Notion", url: "#" }
  ],
  footerText: "브랜드의 첫인상부터 구매의 순간까지, 명확하고 설득력 있는 디자인을 만듭니다.",
  copyright: "© 2026 Your Name. All rights reserved.",

  /* 상단 로고 마퀴 (협업 브랜드) */
  clients: ["Brand A", "Brand B", "Brand C", "Brand D", "Brand E", "Brand F"],

  /* 프로젝트 카테고리 (Projects 페이지 필터) */
  categories: ["패키지", "상세페이지", "광고배너", "자사몰", "UI/UX", "브랜드"],

  /* 프로젝트 목록
     - featured: true 인 항목이 홈 Works(스택 카드)에 순서대로 노출됩니다.
     - dark: true 이면 홈 카드의 텍스트 패널이 다크 테마로 표시됩니다.
     - date: 정렬(최신순/오래된순) 기준 */
  projects: [
    {
      slug: "project-01", title: "Project One", category: "브랜드", date: "2026-05",
      featured: true, dark: false,
      summary: "브랜드 전략부터 로고, 컬러 시스템, 패키지까지 일관된 브랜드 경험을 설계한 프로젝트입니다.",
      cover: "assets/images/works/work-01.jpg", thumb: "assets/images/projects/project-01.jpg",
      client: "Client Name", year: "2026", services: "Brand identity", industry: "Beauty", website: "",
      overview: "프로젝트 개요를 입력하세요. 어떤 브랜드이고, 무엇을 목표로 했는지 2~3문장으로 정리합니다.",
      challenge: "해결해야 했던 문제를 입력하세요. 기존 브랜드의 한계, 시장 상황, 일정·리소스 이슈 등.",
      approach: "문제를 어떻게 풀었는지 입력하세요. 리서치, 컨셉 도출, 디자인 시스템, 팀 리딩 방식 등.",
      gallery: ["assets/images/projects/gallery-01.jpg", "assets/images/projects/gallery-02.jpg", "assets/images/projects/gallery-03.jpg", "assets/images/projects/gallery-04.jpg"]
    },
    {
      slug: "project-02", title: "Project Two", category: "자사몰", date: "2026-02",
      featured: true, dark: true,
      summary: "브랜드 톤을 살리면서 구매 전환을 높이는 자사몰 구조와 UI를 설계·구축했습니다.",
      cover: "assets/images/works/work-02.jpg", thumb: "assets/images/projects/project-02.jpg",
      client: "Client Name", year: "2026", services: "Web design", industry: "Fashion", website: "",
      overview: "프로젝트 개요를 입력하세요.", challenge: "해결해야 했던 문제를 입력하세요.", approach: "해결 방법을 입력하세요.",
      gallery: ["assets/images/projects/gallery-01.jpg", "assets/images/projects/gallery-02.jpg", "assets/images/projects/gallery-03.jpg", "assets/images/projects/gallery-04.jpg"]
    },
    {
      slug: "project-03", title: "Project Three", category: "패키지", date: "2025-11",
      featured: true, dark: false,
      summary: "제품의 성격과 소재감을 담아 진열대에서 먼저 눈에 띄는 패키지 시스템을 만들었습니다.",
      cover: "assets/images/works/work-03.jpg", thumb: "assets/images/projects/project-03.jpg",
      client: "Client Name", year: "2025", services: "Package design", industry: "Food", website: "",
      overview: "프로젝트 개요를 입력하세요.", challenge: "해결해야 했던 문제를 입력하세요.", approach: "해결 방법을 입력하세요.",
      gallery: ["assets/images/projects/gallery-01.jpg", "assets/images/projects/gallery-02.jpg", "assets/images/projects/gallery-03.jpg", "assets/images/projects/gallery-04.jpg"]
    },
    {
      slug: "project-04", title: "Project Four", category: "상세페이지", date: "2025-08",
      featured: true, dark: true,
      summary: "제품의 핵심 메시지를 스토리로 풀어 체류 시간과 구매 전환을 높인 상세페이지입니다.",
      cover: "assets/images/works/work-04.jpg", thumb: "assets/images/projects/project-04.jpg",
      client: "Client Name", year: "2025", services: "Detail page", industry: "Living", website: "",
      overview: "프로젝트 개요를 입력하세요.", challenge: "해결해야 했던 문제를 입력하세요.", approach: "해결 방법을 입력하세요.",
      gallery: ["assets/images/projects/gallery-01.jpg", "assets/images/projects/gallery-02.jpg", "assets/images/projects/gallery-03.jpg", "assets/images/projects/gallery-04.jpg"]
    },
    {
      slug: "project-05", title: "Project Five", category: "UI/UX", date: "2025-04",
      featured: true, dark: false,
      summary: "복잡한 사용자 흐름을 단순하게 정리하고, 확장 가능한 컴포넌트 시스템을 구축했습니다.",
      cover: "assets/images/works/work-05.jpg", thumb: "assets/images/projects/project-05.jpg",
      client: "Client Name", year: "2025", services: "UI/UX design", industry: "Service", website: "",
      overview: "프로젝트 개요를 입력하세요.", challenge: "해결해야 했던 문제를 입력하세요.", approach: "해결 방법을 입력하세요.",
      gallery: ["assets/images/projects/gallery-01.jpg", "assets/images/projects/gallery-02.jpg", "assets/images/projects/gallery-03.jpg", "assets/images/projects/gallery-04.jpg"]
    },
    {
      slug: "project-06", title: "Project Six", category: "광고배너", date: "2024-12",
      featured: true, dark: true,
      summary: "시즌 캠페인의 키 비주얼과 채널별 광고 배너 세트를 기획·제작했습니다.",
      cover: "assets/images/works/work-06.jpg", thumb: "assets/images/projects/project-06.jpg",
      client: "Client Name", year: "2024", services: "Ad banner", industry: "Campaign", website: "",
      overview: "프로젝트 개요를 입력하세요.", challenge: "해결해야 했던 문제를 입력하세요.", approach: "해결 방법을 입력하세요.",
      gallery: ["assets/images/projects/gallery-01.jpg", "assets/images/projects/gallery-02.jpg", "assets/images/projects/gallery-03.jpg", "assets/images/projects/gallery-04.jpg"]
    },
    { slug: "project-07", title: "Project Seven", category: "패키지", date: "2024-09", summary: "", cover: "assets/images/projects/project-07.jpg", thumb: "assets/images/projects/project-07.jpg", client: "Client", year: "2024", services: "Package", industry: "", overview: "", challenge: "", approach: "", gallery: [] },
    { slug: "project-08", title: "Project Eight", category: "상세페이지", date: "2024-06", summary: "", cover: "assets/images/projects/project-08.jpg", thumb: "assets/images/projects/project-08.jpg", client: "Client", year: "2024", services: "Detail page", industry: "", overview: "", challenge: "", approach: "", gallery: [] },
    { slug: "project-09", title: "Project Nine", category: "광고배너", date: "2024-03", summary: "", cover: "assets/images/projects/project-09.jpg", thumb: "assets/images/projects/project-09.jpg", client: "Client", year: "2024", services: "Ad banner", industry: "", overview: "", challenge: "", approach: "", gallery: [] },
    { slug: "project-10", title: "Project Ten", category: "자사몰", date: "2023-11", summary: "", cover: "assets/images/projects/project-10.jpg", thumb: "assets/images/projects/project-10.jpg", client: "Client", year: "2023", services: "Web design", industry: "", overview: "", challenge: "", approach: "", gallery: [] },
    { slug: "project-11", title: "Project Eleven", category: "UI/UX", date: "2023-07", summary: "", cover: "assets/images/projects/project-11.jpg", thumb: "assets/images/projects/project-11.jpg", client: "Client", year: "2023", services: "UI/UX", industry: "", overview: "", challenge: "", approach: "", gallery: [] },
    { slug: "project-12", title: "Project Twelve", category: "브랜드", date: "2023-02", summary: "", cover: "assets/images/projects/project-12.jpg", thumb: "assets/images/projects/project-12.jpg", client: "Client", year: "2023", services: "Branding", industry: "", overview: "", challenge: "", approach: "", gallery: [] }
  ],

  /* 아티클(인사이트) — Article 페이지. link 에 노션/블로그 주소를 넣으면 클릭 시 이동합니다. */
  articleTabs: ["디자인", "브랜딩", "팀 리딩"],
  articles: [
    { title: "아티클 제목을 입력하세요 01", tag: "디자인", read: 3, image: "assets/images/articles/article-01.jpg", link: "#" },
    { title: "아티클 제목을 입력하세요 02", tag: "브랜딩", read: 5, image: "assets/images/articles/article-02.jpg", link: "#" },
    { title: "아티클 제목을 입력하세요 03", tag: "팀 리딩", read: 4, image: "assets/images/articles/article-03.jpg", link: "#" },
    { title: "아티클 제목을 입력하세요 04", tag: "디자인", read: 6, image: "assets/images/articles/article-04.jpg", link: "#" },
    { title: "아티클 제목을 입력하세요 05", tag: "브랜딩", read: 3, image: "assets/images/articles/article-05.jpg", link: "#" },
    { title: "아티클 제목을 입력하세요 06", tag: "디자인", read: 2, image: "assets/images/articles/article-06.jpg", link: "#" },
    { title: "아티클 제목을 입력하세요 07", tag: "팀 리딩", read: 7, image: "assets/images/articles/article-07.jpg", link: "#" },
    { title: "아티클 제목을 입력하세요 08", tag: "디자인", read: 4, image: "assets/images/articles/article-08.jpg", link: "#" },
    { title: "아티클 제목을 입력하세요 09", tag: "브랜딩", read: 5, image: "assets/images/articles/article-09.jpg", link: "#" }
  ]
};
