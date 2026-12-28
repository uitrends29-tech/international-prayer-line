
export const navigationData = [
  {
    title: "Home",
    path: "/",
    children: [],
  },
  {
    title: "About Us",
    path: "/about",
    children: [
      {
        title: "Evangelism and Soul Winning",
        path: "/about/evangelism-and-soul-winning",
      },
      {
        title: "Mission and Vision",
        path: "/about/mission-and-vision",
      },
      {
        title: "Mission Statement",
        path: "/about/mission-statement",
      },
      {
        title: "Mission Faith and Belief",
        path: "/about/mission-faith-and-belief",
      },
      {
        title: "Our Goal",
        path: "/about/our-goal",
      },
      {
        title: "Contact Us",
        path: "/about/contact-us",
      },
    ],
  },
  {
    title: "Founder",
    path: "/founder",
    children: [
      {
        title: "Founder's Testimony",
        path: "/founder/founders-testimony",
      },
      {
        title: "Founder's New Life",
        path: "/founder/founders-new-life",
      },
      {
        title: "Founder's Wife Testimony",
        path: "/founder/founders-wife-testimony",
      },
      {
        title: "Letter From The Founder",
        path: "/founder/letter-from-the-founder",
      },
    ],
  },
  {
    title: "Prayer Tower",
    path: "/prayer-tower",
    children: [
      {
        title: "Online Prayer Tower",
        path: "/prayer-tower/online-prayer-tower",
      },
      {
        title: "Prayer and Counseling",
        path: "/prayer-tower/prayer-and-counseling",
      },
      {
        title: "Online Prayer Meetings",
        path: "/prayer-tower/online-prayer-meetings",
      },
      {
        title: "Forgiveness of Sins",
        path: "/prayer-tower/forgiveness-of-sins",
      },
      {
        title: "Salvation",
        path: "/prayer-tower/salvation",
      },
      {
        title: "For Spiritual Growth",
        path: "/prayer-tower/for-spiritual-growth",
      },
      {
        title: "Faith Till End",
        path: "/prayer-tower/faith-till-end",
      },
    ],
  },
  {
    title: "Baby Blessing",
    path: "/baby-blessing",
    children: [
      {
        title: "Gift of Child",
        path: "/baby-blessing/gift-of-child",
      },
      {
        title: "Children Blessing",
        path: "/baby-blessing/children-blessing",
      },
      {
        title: "Baby Blessings Testimonies",
        path: "/baby-blessing/baby-blessings-testimonies",
      },
    ],
  },
  {
    title: "Divine Healing",
    path: "/divine-healing",
    children: [
      {
        title: "Physical Healing",
        path: "/divine-healing/physical-healing",
      },
      {
        title: "Mental Healing",
        path: "/divine-healing/mental-healing",
      },
      {
        title: "Spiritual Healing",
        path: "/divine-healing/spiritual-healing",
      },
      {
        title: "Complete Divine Healing",
        path: "/divine-healing/complete-divine-healing",
      },
    ],
  },
  {
    title: "Deliverance",
    path: "/deliverance",
    children: [
      {
        title: "Deliverance From Sins",
        path: "/deliverance/deliverance-from-sins",
      },
      {
        title: "Deliverance From Witchcraft",
        path: "/deliverance/from-witchcraft",
      },
      {
        title: "From Bondages of Devil",
        path: "/deliverance/from-bondages-of-devil",
      },
      {
        title: "From Loneliness and Suicidal Spirit",
        path: "/deliverance/from-loneliness-and-suicidal-spirit",
      },
    ],
  },
  {
    title: "Anointing",
    path: "/anointing",
    children: [
      {
        title: "Baptism of The Holy Spirit",
        path: "/anointing/baptism-of-the-holy-spirit",
      },
      {
        title: "Receive Anointing",
        path: "/anointing/receive-anointing",
      },
      {
        title: "Gifts of The Holy Spirit",
        path: "/anointing/gifts-of-the-holy-spirit",
      },
      {
        title: "Guidance of The Holy Spirit",
        path: "/anointing/guidance-of-the-holy-spirit",
      },
    ],
  },
  {
    title: "Divine Peace",
    path: "/divine-peace",
    children: [
      {
        title: "Divine Peace",
        path: "/divine-peace/divine-peace",
      },
      {
        title: "Peace of Mind",
        path: "/divine-peace/peace-of-mind",
      },
      {
        title: "Divine Comfort",
        path: "/divine-peace/divine-comfort",
      },
      {
        title: "Peace in Family",
        path: "/divine-peace/peace-in-family",
      },
    ],
  },
  {
    title: "Family Blessings",
    path: "/family-blessings",
    children: [
      {
        title: "Husband and Wife",
        path: "/family-blessings/husband-and-wife",
      },
      {
        title: "Blessings - Parents",
        path: "/family-blessings/blessings-parents",
      },
      {
        title: "Brothers and Sisters",
        path: "/family-blessings/brothers-and-sisters",
      },
      {
        title: "Job and Business",
        path: "/family-blessings/job-and-business",
      },
      {
        title: "Bright Future and Life Partner",
        path: "/family-blessings/bright-future-and-life-partner",
      },
      {
        title: "Miracle of GOD",
        path: "/family-blessings/miracle-of-god",
      },
    ],
  },
  {
    title: "Divine Protection",
    path: "/divine-protection",
    children: [
      {
        title: "From Power of Darkness",
        path: "/divine-protection/from-power-of-darkness",
      },
      {
        title: "From Harms and Dangers",
        path: "/divine-protection/from-harms-and-dangers",
      },
      {
        title: "From Enemies",
        path: "/divine-protection/from-enemies",
      },
    ],
  },
  {
    title: "Donation",
    path: "/donation",
    children: [
      {
        title: "General Donation",
        path: "/donation/general-donation",
      },
      {
        title: "Online Donation",
        path: "/donation/online-donation",
      },
      {
        title: "Donation Form",
        path: "/donation/donation-form",
      },
      {
        title: "Membership Form",
        path: "/donation/membership-form",
      },
    ],
  },
];

export const allNavigationItems = navigationData.flatMap((menu) => [
  {
    title: menu.title,
    path: menu.path,
  },
  ...menu.children,
]);
