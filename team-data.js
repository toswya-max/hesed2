/*
 * Список сотрудников фонда — страница "Наша команда".
 *
 * Как редактировать: скопируйте один блок { ... } (включая фигурные скобки и запятую
 * после него), вставьте в нужное место списка и замените значения на реальные.
 * Чтобы удалить сотрудника — удалите весь его блок { ... } целиком (вместе с запятой).
 * Поля:
 *   name   — ФИО
 *   role   — должность
 *   phone  — телефон (можно оставить пустым: "")
 *   email  — почта (можно оставить пустым: "")
 *   room   — кабинет (можно оставить пустым: "")
 *   office — номер офиса, к которому относится сотрудник (можно оставить пустым: "").
 *            Допустимые значения — 1, 2 или 3, они соответствуют офисам,
 *            перечисленным на странице "Наша команда":
 *              1 — Офис № 1, Центральный офис, г. Кишинэу, ул. Евгения Доги, 5
 *              2 — Офис № 2, Центральный офис, г. Кишинэу, ул. Тейлор, 6
 *              3 — Офис № 3, Филиал «Северный регион», г. Бельцы, переул. М. Пинкензона, 6
 *
 * После сохранения файла и загрузки на хостинг изменения появятся на странице
 * team.html сразу, без правки кода.
 */
const TEAM_MEMBERS = [
  {
    name: "FILIPOV Alexandr",
    role: "Președinte al Fundației CEB „Hăsăd Yehuda”",
    phone: "+373 69 148 411",
    email: "alfilipov@jewish.md",
    room: "306",
    office: 1
  },
  {
    name: "ROGULSCHI Oxana",
    role: "Șef al Serviciului „Îngrijire la domiciliu”",
    phone: "+373 60 101 099",
    email: "homecare_hesed@jewish.md",
    room: "318",
    office: 1
  },
  {
    name: "GRINȘPUN Ina",
    role: "Șef al Serviciului „Programe de asistență materială”",
    phone: "+373 68 067 779",
    email: "med_hesed@jewish.md",
    room: "337",
    office: 1
  },
  {
    name: "EVDOCHIMOVA Olga",
    role: "Șef al Serviciului „Centrul de zi”",
    phone: "+373 60 101 088",
    email: "daycenter_hesed@jewish.md",
    room: "110",
    office: 1
  },
  {
    name: "RUMEANȚEVA Aliona",
    role: "Coordonator al programelor de club",
    phone: "+373 69 911 163",
    email: "club_hesed@jewish.md ",
    office: 2
  },
  {
    name: "CARNAVSCHI Serghei",
    role: "Șef al Serviciului de transport",
    phone: "+373 60 101 085",
    email: "transport_hesed@jewish.md",
    office: 2
  },
  {
    name: "ȚAPEȘ Ana",
    role: "Specialist resurse umane",
    phone: "+373 69 911 161",
    email: "office_hesed@jewish.md",
    room: "337",
    office: 1
  },
  {
    name: "SIMIONCA Marina",
    role: "Administrator achiziții",
    phone: "+373 60 101 080",
    email: "achizitii_hesed@jewish.md",
    office: 2
  },
  {
    name: "GAVLINSCHI Ecaterina",
    role: "Contabil-șef",
    phone: "+373 69 132 157",
    email: "fin_hesed@jewish.md",
    room: "317",
    office: 1
  },
  {
    name: "FEDORENCO Valentina",
    role: "Contabil",
    phone: "+373 60 101 081",
    email: "cont2_hesed@jewish.md",
    room: "317",
    office: 1
  },
  {
    name: "SICACI Svetlana",
    role: "Contabil",
    phone: "+373 60 101 084",
    email: "cont_hesed@jewish.md",
    room: "317",
    office: 1
  },
  {
    name: "GONCEAROVA Tatiana",
    role: "Coordonator al proiectului E2C",
    phone: "+373 69 780 493",
    email: "E2C_coordinator_hesed@jewish.md",
    office: 2
  },
  {
    name: "NOVIC Iurii",
    role: "Specialist suport tehnic al proiectului E2C",
    phone: "+373 68 801 268",
    email: "e2c_techsupport_hesed@jewish.md"
  },
  {
    name: "ROMAN Oxana",
    role: "Asistent al coordonatorului programului E2C",
    phone: "+373 68 598 396",
    email: "e2c_help_hesed@jewish.md ",
    office: 2
  },
  {
    name: "DJULA Eleonora",
    role: "Lucrător social",
    phone: "+373 60 101 089",
    email: "patronage1_hesed@jewish.md",
    room: "318",
    office: 1
  },
  {
    name: "ȘIMCO Alla",
    role: "Lucrător social",
    phone: "+373 60 101 086",
    email: "patronage_hesed@jewish.md",
    room: "318",
    office: 1
  },
  {
    name: "DOHOTARU Natalia",
    role: "Asistent social",
    phone: "+373 60 101 087",
    email: "curator_hesed@jewish.md",
    room: "318",
    office: 1
  },
  {
    name: "GRICEANAIA Cristina",
    role: "Asistent social",
    phone: "+373 60 101 083",
    email: "curator2_hesed@jewish.md",
    room: "318",
    office: 1
  },
  {
    name: "CAPSÂZ Nadejda",
    role: "Asistent social",
    phone: "+373 68 039 080",
    email: "сurator1_hesed@jewish.md",
    room: "318",
    office: 1
  },
  {
    name: "HITROVA Elena",
    role: "Asistent social",
    phone: "+373 60 101 082",
    email: "curator2_hesed@jewish.md",
    room: "318",
    office: 1
  },
  {
    name: "PANEA Nicolai",
    role: "Șef al Departamentului de securitate",
    phone: "+373 69 048 527",
    email: "NikolayPa@jdc.org",
    office: 1
  },
  {
    name: "TIHONSCHII Evghenii",
    role: "Șofer",
    phone: "+373 68 033 666",
    office: 1
  },
  {
    name: "RASPITINA Polina",
    role: "Șef al Serviciului filialei",
    phone: "+373 68 609 700",
    email: "curator_mfk@jewish.md",
    office: 3
  },
  {
    name: "GAINA Marina",
    role: "Șef al programului „Centrul de zi” și al programelor de club",
    phone: "+373 60 102 514",
    email: "phone_online@jewish.md",
    office: 3
  },
  {
    name: "ȘCERBACOV Andrei",
    role: "Operator bază de date",
    phone: "+373 68 320 099",
    email: "nord_hesed@jewish.md",
    office: 3
  },
  {
    name: "BEZENOVER Janna",
    role: "Asistent al coordonatorului programului E2C",
    phone: "+373 60 222 323",
    office: 3
  },
  {
    name: "MACOVEI Igor",
    role: "Șofer",
    phone: "+373 60 102 513",
    office: 3
  }
];
