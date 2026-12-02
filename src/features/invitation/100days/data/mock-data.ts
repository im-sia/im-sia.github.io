import type { InvitationContent } from "../types/invitation";

export const mockInvitation: InvitationContent = {
  main: {
    title: "아기 별이의 100일",
    subtitle: "함께 맞이하는 첫 백일",
    coverTitle: ["Sia’s First", "100 Days"],
    scrollLabel: "초대장 펼쳐 보기",
    image: { alt: "대표 사진 자리" },
  },
  greeting: {
    heading: "초대합니다",
    message: "작고 소중한 시아가\n어느새 백일을 맞이했어요.\n\n시아의 첫 백일을\n함께 축하해 주시고,\n따뜻한 마음으로 자리를 빛내주세요. ♡",
    image: {
      src: "/100days/images/greeting-polaroid.svg",
      alt: "숫자 50 풍선 앞에 앉아 있는 아기 시아",
    },
    signature: "시아 엄마 아빠 드림",
  },
  profile: {
    heading: "아기 소개",
    name: "최시아",
    image: {
      src: "/100days/images/profile-polaroid.svg",
      alt: "엄마 아빠의 손가락을 양손으로 꼭 잡은 시아",
    },
    description: "저는 엄마아빠 껌딱지\n최시아에요~~~",
  },
  growthTimeline: {
    heading: "성장 기록",
    milestones: [
      {
        date: "2030-03-06",
        label: "태어나기 전",
        title: "처음 만날 날을 기다리며",
        description: "설레는 마음으로 첫 만남을 기다렸어요.",
        image: { alt: "첫 만남 전 사진 자리" },
      },
      {
        date: "2030-03-07",
        label: "D+0",
        title: "세상에 온 날",
        description: "처음 만난 날의 작은 손과 발.",
        image: { alt: "세상에 온 날 사진 자리" },
      },
      {
        date: "2030-04-06",
        label: "D+30",
        title: "첫 눈맞춤",
        description: "가까이 다가온 얼굴을 한참 바라보았어요.",
        image: { alt: "첫 눈맞춤 사진 자리" },
      },
      {
        date: "2030-05-06",
        label: "D+60",
        title: "처음 옹알이한 날",
        description: "작은 목소리로 말을 걸었어요.",
        image: { alt: "옹알이 사진 자리" },
      },
      {
        date: "2030-06-15",
        label: "D+100",
        title: "함께 맞는 백일",
        description: "하루하루 모여 어느덧 백일이 되었어요.",
        image: { alt: "백일 기념 사진 자리" },
      },
    ],
  },
  gallery: {
    heading: "사진첩",
    images: [{ alt: "낮잠 사진 자리" }, { alt: "장난감 놀이 사진 자리" }],
  },
  calendar: {
    heading: "행사 일시",
    dateTime: "2030-06-15T12:00:00+09:00",
    displayDateTime: "2030년 6월 15일 토요일 낮 12시",
  },
  countdown: {
    heading: "행사까지 남은 시간",
    message: "카운트다운 준비 중",
  },
  location: {
    heading: "오시는 길",
    venue: "예시 모임 공간",
    address: "가상시 예시구 초대길 100",
    transport: "예시역 1번 출구에서 도보 5분",
    parking: "예시 모임 공간 지하 주차장 이용",
  },
  share: {
    heading: "초대장 공유",
    title: "아기 별이의 백일 초대장",
    description: "별이의 첫 백일을 함께 축하해 주세요.",
  },
  footer: {
    heading: "감사 인사",
    message: "별이의 성장을 함께 지켜봐 주셔서 감사합니다.",
    brand: "I’m Sia",
  },
};
