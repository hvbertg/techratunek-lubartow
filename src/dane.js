export const listaUslug = [
  {
    id: 1,
    tytul: 'Wymiana wyświetlacza i szybki',
    opis: 'Usuwamy pęknięcia i problemy z dotykiem. Stosujemy ekrany oryginalne oraz wysokiej klasy zamienniki.',
  },
  {
    id: 2,
    tytul: 'Wymiana baterii',
    opis: 'Twój telefon rozładowuje się w kilka godzin? Montujemy nowe oryginalne ogniwa oraz przeprowadzamy kalibrację.',
  },
  {
    id: 3,
    tytul: 'Naprawa gniazda ładowania',
    opis: 'Czyścimy i wymieniamy uszkodzone porty USB-C oraz Lightning, przywracając szybkie ładowanie.',
  },
  {
    id: 4,
    tytul: 'Ratunek po zalaniu',
    opis: 'Przeprowadzamy czyszczenie ultradźwiękowe płyty głównej i odzyskujemy cenne dane z pamięci urządzenia.',
  },
];

export const listaZalet = [
  {
    id: 1,
    tytul: 'Darmowa diagnoza',
    opis: 'Wycenę przygotowujemy bezpłatnie przed przystąpieniem do pracy.',
  },
  {
    id: 2,
    tytul: 'Gwarancja 6 miesięcy',
    opis: 'Na każdą wykonaną usługę i wymienioną część otrzymujesz pisemną gwarancję.',
  },
  {
    id: 3,
    tytul: 'Bezpieczeństwo danych',
    opis: 'Nie kasujemy zdjęć ani kontaktów podczas standardowych napraw.',
  },
  {
    id: 4,
    tytul: 'Lokalny punkt',
    opis: 'Działamy w samym centrum Lubartowa - bez konieczności wysyłki kurierem.',
  },
];

export const pozycjeCennika = [
  { id: 'diagnoza', nazwa: 'Diagnoza usterki i wycena', cenaTekst: '0 zł (przy naprawie)', cena: 0 },
  { id: 'bateria', nazwa: 'Wymiana baterii', cenaTekst: 'od 120 zł', cena: 120 },
  { id: 'gniazdo', nazwa: 'Wymiana gniazda ładowania', cenaTekst: 'od 130 zł', cena: 130 },
  { id: 'ekran', nazwa: 'Wymiana wyświetlacza / szybki', cenaTekst: 'od 250 zł', cena: 250 },
  { id: 'zalanie', nazwa: 'Czyszczenie i naprawa po zalaniu', cenaTekst: 'od 150 zł', cena: 150 },
];

export const pytaniaFaq = [
  {
    id: 1,
    pytanie: 'Ile zazwyczaj trwa wymiana ekranu lub baterii?',
    odpowiedz: 'Standardowe naprawy wykonujemy najczęściej tego samego dnia (od 1 do 3 godzin), a gdy potrzebne jest zamówienie części — zazwyczaj w mniej niż 24 godziny.',
  },
  {
    id: 2,
    pytanie: 'Czy podczas naprawy stracę zdjęcia i kontakty z telefonu?',
    odpowiedz: 'Nie. Przy wymianie części mechanicznych (ekran, bateria, gniazdo) pamięć telefonu nie jest kasowana. Zalecamy jednak profilaktyczną kopię zapasową.',
  },
  {
    id: 3,
    pytanie: 'Czy muszę wcześniej umawiać wizytę w serwisie w Lubartowie?',
    odpowiedz: 'Nie trzeba się umawiać – możesz przynieść telefon w godzinach otwarcia. Wysłanie formularza online pozwala nam jednak szybciej sprawdzić dostępność części.',
  },
  {
    id: 4,
    pytanie: 'Jak długa jest gwarancja na wykonaną naprawę?',
    odpowiedz: 'Na każdą wymienioną część oraz usługę serwisową udzielamy 6 miesięcy pisemnej gwarancji.',
  },
];

export const modeleTelefonow = {
  apple: [
    'iPhone 18 Pro Max', 'iPhone 18 Pro',
    'iPhone Air',
    'iPhone 17 Pro Max', 'iPhone 17 Pro', 'iPhone 17', 'iPhone 17e',
    'iPhone 16 Pro Max', 'iPhone 16 Pro', 'iPhone 16 Plus', 'iPhone 16', 'iPhone 16e',
    'iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 15 Plus', 'iPhone 15',
    'iPhone 14 Pro Max', 'iPhone 14 Pro', 'iPhone 14 Plus', 'iPhone 14',
    'iPhone 13 Pro Max', 'iPhone 13 Pro', 'iPhone 13', 'iPhone 13 mini',
    'iPhone 12 Pro Max', 'iPhone 12 Pro', 'iPhone 12', 'iPhone 12 mini',
  ],
  samsung: [
    'Galaxy S26 Ultra', 'Galaxy S26+', 'Galaxy S26',
    'Galaxy S25 Ultra', 'Galaxy S25+', 'Galaxy S25', 'Galaxy S25 Edge', 'Galaxy S25 FE',
    'Galaxy S24 Ultra', 'Galaxy S24+', 'Galaxy S24', 'Galaxy S24 FE',
    'Galaxy S23 Ultra', 'Galaxy S23+', 'Galaxy S23', 'Galaxy S23 FE',
    'Galaxy Z Fold8 Ultra', 'Galaxy Z Fold8', 'Galaxy Z Flip8',
    'Galaxy Z Fold7', 'Galaxy Z Flip7', 'Galaxy Z Flip7 FE',
    'Galaxy Z Fold6', 'Galaxy Z Flip6',
    'Galaxy A57', 'Galaxy A56', 'Galaxy A55', 'Galaxy A54',
    'Galaxy A37', 'Galaxy A36', 'Galaxy A35', 'Galaxy A34',
    'Galaxy A27', 'Galaxy A26', 'Galaxy A25',
    'Galaxy A17', 'Galaxy A16',
  ],
  xiaomi: [
    'Xiaomi 17 Ultra', 'Xiaomi 17',
    'Xiaomi 17T Pro', 'Xiaomi 17T',
    'Xiaomi 15T Pro', 'Xiaomi 15T', 'Xiaomi 15 Ultra', 'Xiaomi 15',
    'Xiaomi 14T Pro', 'Xiaomi 14T', 'Xiaomi 14',
    'Redmi Note 15 Pro+ 5G', 'Redmi Note 15 Pro 5G', 'Redmi Note 15 5G',
    'Redmi Note 15 Pro 4G', 'Redmi Note 15 4G',
    'Redmi Note 14 Pro+ 5G', 'Redmi Note 14 Pro 5G', 'Redmi Note 14 5G',
    'Redmi Note 13 Pro+ 5G', 'Redmi Note 13 Pro 5G', 'Redmi Note 13 5G',
    'POCO F8 Ultra', 'POCO F8 Pro', 'POCO F7 Pro', 'POCO F7',
    'POCO X7 Pro', 'POCO M8 Pro', 'POCO M8',
  ],
  huawei: [
    'Huawei Mate 80 Pro',
    'Huawei Pura 90 Pro', 'Huawei Pura 90',
    'Huawei Pura 80 Ultra', 'Huawei Pura 80 Pro', 'Huawei Pura 80',
    'Huawei Pura 70 Ultra', 'Huawei Pura 70 Pro', 'Huawei Pura 70',
    'Huawei Mate X6',
    'Huawei Nova 15 Pro', 'Huawei Nova 15',
    'Huawei Nova 14', 'Huawei Nova 13', 'Huawei Nova 12',
  ],
};