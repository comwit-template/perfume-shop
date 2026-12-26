/** 가게 이름과 정보. 화면 제목, 앱 이름, 공유 문구, 하단 정보가 모두 여기서 나온다. 판매를 시작하기 전에 실제 정보로 바꾼다. */
export const shopInfo = {
  name: "호텔앰버",
  /** 머리글과 하단에 크게 쓰는 영어 이름. 비우면 위 이름을 쓴다. */
  englishName: "Hotel Amber",
  /** 검색 결과와 공유 미리보기에 나오는 한 문장. */
  description: "호텔의 각 공간을 향수로 만나보세요. 시간과 날씨, 마음에 드는 방을 고르면 세 가지 향을 추천합니다.",
  company: "호텔앰버",
  owner: "홍길동",
  businessNumber: "000-00-00000",
  mailOrderNumber: "0000-지역-0000",
  address: "가게 주소",
  phone: "010-0000-0000",
  email: "hello@example.com",
  /** 고객센터를 여는 시간. 비우면 나오지 않는다. */
  hours: "평일 10:00–17:00",
} as const;
