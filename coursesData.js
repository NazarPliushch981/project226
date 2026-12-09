export const initialCourses = [
  {
    id: "react-basics",
    title: "React з нуля до першого проєкту",
    instructor: "Марія Шевченко",
    duration: "6 тижнів",
    level: "Початковий",
    price: "Безкоштовно",
    description:
      "Навчишся створювати компоненти, працювати зі станом (useState), ефектами (useEffect), роутингом і збирати зручні інтерфейси.",
    syllabus: [
      "JSX та компоненти",
      "Props і State",
      "Робота з формами та подіями",
      "React Router і структура проєкту",
    ],
    reviews: [
      {
        id: "r1",
        author: "Іван Петренко",
        rating: 5,
        comment: "Дуже зрозуміло пояснюють хуки та передачу пропсів.",
      },
    ],
  },
  {
    id: "js-advanced",
    title: "JavaScript: асинхронність та практика",
    instructor: "Дмитро Бондар",
    duration: "4 тижні",
    level: "Середній",
    price: "1200 грн",
    description:
      "Розберемося з Promise, async/await, fetch-запитами, обробкою помилок і типовими багами в асинхронному коді.",
    syllabus: [
      "Event Loop та Call Stack",
      "Promise та async/await",
      "Робота з REST API та fetch",
      "Дебагінг і обробка помилок",
    ],
    reviews: [],
  },
];
