import type { InvitationContent } from "../types/invitation";

const hundredDaysDate = "2026-12-23";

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
        label: "태어나기 전",
        title: "널 기다리던 날들",
        description: "설레는 마음으로 시아를 기다렸어요.",
        image: { alt: "태어나기 전 사진 자리" },
      },
      {
        label: "태어난 날",
        title: "처음 만난 날",
        description: "엄마 아빠에게 찾아온 작은 기적!",
        image: { alt: "태어난 날 사진 자리" },
      },
      {
        label: "집에 온 날",
        title: "우리 집에 온 날",
        description: "엄마 아빠와 함께하는 일상이 시작됐어요.",
        image: { alt: "집에 온 날 사진 자리" },
      },
      {
        label: "50일",
        title: "어느새 50일",
        description: "하루하루 더 사랑스러워지는 중이에요.",
        image: { alt: "50일 사진 자리" },
      },
      {
        date: hundredDaysDate,
        label: "100일",
        title: "우리 시아의 첫 백일",
        description: "건강하게 자라줘서 고마워. 사랑해 ♡",
        image: { alt: "100일 사진 자리" },
      },
    ],
  },
  event: {
    eventDate: "2026-12-20",
    hundredDaysDate,
  },
  gift: {
    heading: "마음 전하실 곳",
    message: "시아가 무럭무럭\n건강하게 자라길 바라는\n마음만큼 부탁드립니다~~~ ♡",
  },
  share: {
    heading: "초대장 공유",
    message: "시아의 소중한 첫 백일,\n함께 축하해 주세요 ♡",
  },
  footer: {
    heading: "감사합니다 ♡",
    message: "시아의 첫 백일을\n함께 축하해 주셔서 감사합니다.\n\n보내주신 따뜻한 사랑만큼\n건강하고 행복하게 키우겠습니다.",
    signature: "시아 엄마·아빠 드림",
  },
};
