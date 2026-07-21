export interface HeroButton {
  label: string;
  href: string;
  variant: "primary" | "secondary";
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  description: string;

  image: {
    src: string;
    alt: string;
  };

  buttons: HeroButton[];
}