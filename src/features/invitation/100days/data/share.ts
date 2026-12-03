const url = "https://im-sia.github.io/100days";
const imagePath = "/100days/images/share-thumbnail.jpg";

export const invitationShare = {
  url,
  title: "시아의 첫 백일에 초대합니다!",
  description: "작고 소중한 시아의 첫 백일, 함께 축하해 주세요 ♡",
  image: {
    path: imagePath,
    url: new URL(imagePath, url).href,
    width: 1200,
    height: 800,
    alt: "엄마 아빠 손에 안긴 시아",
  },
};
