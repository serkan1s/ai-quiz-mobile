// Static sample questions for the portfolio demo; not AI-generated at runtime.
const samples = {
  "HTML": [
    [
      "Bir bağlantı oluşturmak için hangi HTML etiketi kullanılır?",
      "<a>",
      "<p>",
      "<div>",
      "<span>"
    ],
    [
      "Bir görsel için alternatif metin hangi özellikte tanımlanır?",
      "alt",
      "href",
      "class",
      "src"
    ]
  ],
  "Css": [
    [
      "display: flex hangi amaçla kullanılır?",
      "Esnek bir yerleşim oluşturmak",
      "Renk değiştirmek",
      "HTML etiketi oluşturmak",
      "Veri depolamak"
    ],
    [
      "Hangi özellik metin rengini belirler?",
      "color",
      "padding",
      "margin",
      "display"
    ]
  ],
  "Javascript": [
    [
      "Array.map() ne döndürür?",
      "Yeni bir dizi",
      "Boolean değer",
      "Bir DOM elemanı",
      "Her zaman undefined"
    ],
    [
      "const ile tanımlanan değişkene ne yapılamaz?",
      "Yeniden değer atamak",
      "Değerini okumak",
      "Dizi elemanına erişmek",
      "Fonksiyona geçirmek"
    ]
  ],
  "Typescript": [
    [
      "TypeScript'te string türü neyi ifade eder?",
      "Metin",
      "Sayı",
      "Boolean",
      "Dizi"
    ],
    [
      "interface hangi amaçla kullanılır?",
      "Nesne yapısını tanımlamak",
      "CSS eklemek",
      "HTTP isteği göndermek",
      "Dosya silmek"
    ]
  ],
  "React": [
    [
      "useState hangi amaçla kullanılır?",
      "Bileşen durumunu yönetmek",
      "CSS dosyası oluşturmak",
      "Sunucu başlatmak",
      "Veritabanı açmak"
    ],
    [
      "Listelerde key ne işe yarar?",
      "Elemanları tanımlamaya yardımcı olur",
      "Renk belirler",
      "API anahtarını saklar",
      "Yönlendirme yapar"
    ]
  ],
  "React Native": [
    [
      "React Native'de metin göstermek için hangi bileşen kullanılır?",
      "Text",
      "div",
      "p",
      "span"
    ],
    [
      "View bileşeni temel olarak ne sağlar?",
      "Yerleşim kapsayıcısı",
      "SQL sorgusu",
      "HTTP sunucusu",
      "Ses kaydı"
    ]
  ]
};

export function getDemoQuestion(topic, index) {
  const questions = samples[topic] || samples.HTML;
  const [question, correct, ...incorrect] = questions[index % questions.length];
  const answers = [correct, ...incorrect];
  const shift = index % answers.length;
  const rotated = answers.slice(shift).concat(answers.slice(0, shift));
  return { question, answer1: rotated[0], answer2: rotated[1], answer3: rotated[2], answer4: rotated[3], correctAnswer: 'answer' + (rotated.indexOf(correct) + 1) };
}
