export type InvitationImage = {
  src?: string;
  alt: string;
};

export type GrowthMilestone = {
  date: string;
  title: string;
  description: string;
  image?: InvitationImage;
};

export type InvitationContent = {
  main: {
    title: string;
    subtitle: string;
    image: InvitationImage;
  };
  greeting: {
    heading: string;
    message: string;
  };
  profile: {
    heading: string;
    name: string;
    description: string;
  };
  growthTimeline: {
    heading: string;
    milestones: GrowthMilestone[];
  };
  gallery: {
    heading: string;
    images: InvitationImage[];
  };
  calendar: {
    heading: string;
    dateTime: string;
    displayDateTime: string;
  };
  countdown: {
    heading: string;
    message: string;
  };
  location: {
    heading: string;
    venue: string;
    address: string;
    transport: string;
    parking: string;
  };
  share: {
    heading: string;
    title: string;
    description: string;
  };
  footer: {
    heading: string;
    message: string;
  };
};
