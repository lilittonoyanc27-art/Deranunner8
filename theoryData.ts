export interface ExamplePair {
  spanish: string;
  armenian: string;
  explanation?: string;
}

export interface TheorySection {
  id: number;
  title: string;
  shortTitle: string;
  category: "direct" | "indirect" | "rules" | "verbs" | "summary";
  introduction?: string;
  description?: string;
  tableHeaders?: string[];
  tableRows?: { spanish: string; armenian: string; isBold?: boolean }[];
  examples?: ExamplePair[];
  subsections?: {
    subtitle: string;
    description?: string;
    examples?: ExamplePair[];
  }[];
  contentMarkdown?: string; // fallback or verbatim copy of the raw text
}

export const theorySections: TheorySection[] = [
  {
    id: 1,
    title: "1. Ի՞նչ է ուղիղ լրացումը (Objeto Directo)",
    shortTitle: "Ուղիղ լրացում",
    category: "direct",
    introduction: "Ուղիղ լրացումը պատասխանում է հարցերին՝ **ո՞ւմ** կամ **ի՞նչ**։ Այսինքն՝ գործողությունը ուղիղ կատարվում է այդ մարդու կամ առարկայի վրա։",
    examples: [
      {
        spanish: "Veo a Carlos.",
        armenian: "Ես տեսնում եմ Կառլոսին։",
        explanation: "Հարց՝ ո՞ւմ եմ տեսնում։ Պատասխան՝ Կառլոսին։ Ուրեմն «a Carlos» ուղիղ լրացում է։"
      },
      {
        spanish: "Compro el libro.",
        armenian: "Ես գնում եմ գիրքը։",
        explanation: "Հարց՝ ի՞նչ եմ գնում։ Պատասխան՝ գիրքը։ Ուրեմն «el libro» ուղիղ լրացում է։"
      }
    ]
  },
  {
    id: 2,
    title: "2. Ուղիղ լրացման դերանունները",
    shortTitle: "Ուղիղ դերանուններ",
    category: "direct",
    introduction: "Իսպաներենում ուղիղ լրացման դերանուններն օգնում են չկրկնել նույն բառը։ Դրանք հետևյալն են՝",
    tableHeaders: ["Իսպաներեն", "Հայերեն"],
    tableRows: [
      { spanish: "me", armenian: "ինձ", isBold: true },
      { spanish: "te", armenian: "քեզ", isBold: true },
      { spanish: "lo", armenian: "նրան / այն / դա՝ արական եզակի", isBold: true },
      { spanish: "la", armenian: "նրան / այն / դա՝ իգական եզակի", isBold: true },
      { spanish: "nos", armenian: "մեզ", isBold: true },
      { spanish: "os", armenian: "ձեզ՝ Իսպանիա", isBold: true },
      { spanish: "los", armenian: "նրանց / դրանք՝ արական կամ խառը հոգնակի", isBold: true },
      { spanish: "las", armenian: "նրանց / դրանք՝ իգական հոգնակի", isBold: true }
    ],
    examples: [
      {
        spanish: "Veo a Carlos. -> Lo veo.",
        armenian: "Ես տեսնում եմ Կառլոսին։ -> Ես նրան տեսնում եմ։",
        explanation: "«lo» դերանունը փոխարինում է «a Carlos»-ին:"
      }
    ]
  },
  {
    id: 3,
    title: "3. Lo, la, los, las երբ օգտագործել",
    shortTitle: "Lo, La, Los, Las",
    category: "direct",
    introduction: "Ահա թե ինչպես ենք ընտրում ճիշտ դերանունը՝ կախված գոյականի սեռից և թվից՝",
    subsections: [
      {
        subtitle: "Lo",
        description: "Օգտագործում ենք, երբ բառը արական եզակի է։ (Օրինակ՝ el libro — գիրքը, el teléfono — հեռախոսը, el coche — մեքենան, el pasaporte — անձնագիրը)",
        examples: [
          {
            spanish: "Compro el libro. -> Lo compro.",
            armenian: "Ես գնում եմ գիրքը։ -> Ես այն գնում եմ։"
          },
          {
            spanish: "Tengo el pasaporte. -> Lo tengo.",
            armenian: "Ես ունեմ անձնագիրը։ -> Ես այն ունեմ։"
          }
        ]
      },
      {
        subtitle: "La",
        description: "Օգտագործում ենք, երբ բառը իգական եզակի է։ (Օրինակ՝ la casa — տունը, la maleta — ճամպրուկը, la camisa — վերնաշապիկը, la mesa — սեղանը)",
        examples: [
          {
            spanish: "Preparo la maleta. -> La preparo.",
            armenian: "Ես պատրաստում եմ ճամպրուկը։ -> Ես այն պատրաստում եմ։"
          },
          {
            spanish: "Veo la casa. -> La veo.",
            armenian: "Ես տեսնում եմ տունը։ -> Ես այն տեսնում եմ։"
          }
        ]
      },
      {
        subtitle: "Los",
        description: "Օգտագործում ենք, երբ բառը արական հոգնակի է կամ խառը խումբ է։ (Օրինակ՝ los libros — գրքերը, los teléfonos — հեռախոսները, los pasaportes — անձնագրերը, los chicos — տղաները / խառը խումբը)",
        examples: [
          {
            spanish: "Compro los libros. -> Los compro.",
            armenian: "Ես գնում եմ գրքերը։ -> Ես դրանք գնում եմ։"
          },
          {
            spanish: "Veo a los chicos. -> Los veo.",
            armenian: "Ես տեսնում եմ տղաներին։ -> Ես նրանց տեսնում եմ։"
          }
        ]
      },
      {
        subtitle: "Las",
        description: "Օգտագործում ենք, երբ բառը իգական հոգնակի է։ (Օրինակ՝ las maletas — ճամպրուկները, las flores — ծաղաղիկները, las camisas — վերնաշապիկները, las chicas — աղջիկները)",
        examples: [
          {
            spanish: "Preparo las maletas. -> Las preparo.",
            armenian: "Ես պատրաստում եմ ճամպրուկները։ -> Ես դրանք պատրաստում եմ։"
          },
          {
            spanish: "Veo a las chicas. -> Las veo.",
            armenian: "Ես տեսնում եմ աղջիկներին։ -> Ես նրանց տեսնում եմ։"
          }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "4. Ի՞նչ է անուղղակի լրացումը (Objeto Indirecto)",
    shortTitle: "Անուղղակի լրացում",
    category: "indirect",
    introduction: "Անուղղակի լրացումը պատասխանում է հարցերին՝ **ո՞ւմ** կամ **ում համար**։ Սովորաբար մարդը հանդիսանում է գործողության ստացողը։",
    examples: [
      {
        spanish: "Doy el libro a Carlos.",
        armenian: "Ես գիրքը տալիս եմ Կառլոսին։",
        explanation: "Այստեղ՝ «el libro» = ի՞նչ եմ տալիս → ուղիղ լրացում, իսկ «a Carlos» = ո՞ւմ եմ տալիս → անուղղակի լրացում։ Այսինքն՝ գիրքը առարկան է, իսկ Կառլոսը՝ ստացողը։"
      }
    ]
  },
  {
    id: 5,
    title: "5. Անուղղակի լրացման դերանունները",
    shortTitle: "Անուղղակի դերանուններ",
    category: "indirect",
    introduction: "Անուղղակի լրացման դերանուններն են՝",
    tableHeaders: ["Իսպաներեն", "Հայերեն"],
    tableRows: [
      { spanish: "me", armenian: "ինձ", isBold: true },
      { spanish: "te", armenian: "քեզ", isBold: true },
      { spanish: "le", armenian: "նրան / Ձեզ (եզակի հարգական)", isBold: true },
      { spanish: "nos", armenian: "մեզ", isBold: true },
      { spanish: "os", armenian: "ձեզ՝ Իսպանիա", isBold: true },
      { spanish: "les", armenian: "նրանց / Ձեզ (հոգնակի)", isBold: true }
    ],
    examples: [
      {
        spanish: "Doy el libro a Carlos. -> Le doy el libro.",
        armenian: "Ես գիրքը տալիս եմ Կառլոսին։ -> Ես նրան տալիս եմ գիրքը։"
      },
      {
        spanish: "Escribo a mi madre. -> Le escrebo / Le escribo.",
        armenian: "Ես գրում եմ մայրիկիս։ -> Ես նրան գրում եմ։"
      },
      {
        spanish: "Compro regalos a los niños. -> Les compro regalos.",
        armenian: "Ես նվերներ եմ գնում երեխաների համար։ -> Ես նրանց համար նվերներ եմ գնում։"
      }
    ]
  },
  {
    id: 6,
    title: "6. Ուղիղ և անուղղակի լրացման տարբերությունը",
    shortTitle: "Տարբերությունները",
    category: "rules",
    introduction: "Շատ հեշտ հիշելու համար՝",
    subsections: [
      {
        subtitle: "Ուղիղ լրացում (Direct Object)",
        description: "Հարց՝ **ո՞ւմ / ի՞նչ**։ Գործողությունն ուղղված է հենց այդ առարկային/մարդուն։",
        examples: [
          {
            spanish: "Veo a Carlos. -> Lo veo.",
            armenian: "Ես տեսնում եմ Կառլոսին։ -> Ես նրան տեսնում եմ։",
            explanation: "Այստեղ Կառլոսը ուղիղ գործողության առարկան է՝ ես հենց նրան եմ տեսնում։"
          }
        ]
      },
      {
        subtitle: "Անուղղակի լրացում (Indirect Object)",
        description: "Հարց՝ **ո՞ւմ եմ տալիս / ասում / գրում / ուղարկում**։",
        examples: [
          {
            spanish: "Doy un libro a Carlos. -> Le doy un libro.",
            armenian: "Ես գիրք եմ տալիս Կառլոսին։ -> Ես նրան գիրք եմ տալիս։",
            explanation: "Այստեղ Կառլոսը ստացողն է։"
          }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "7. Օրինակ մեկ նախադասությամբ",
    shortTitle: "Մեկ նախադասության օրինակ",
    category: "rules",
    introduction: "Տեսնենք, թե ինչպես են երկու դերանունները համատեղվում մեկ նախադասության մեջ՝",
    examples: [
      {
        spanish: "Doy el libro a Carlos.",
        armenian: "Ես գիրքը տալիս եմ Կառլոսին։"
      }
    ],
    subsections: [
      {
        subtitle: "Նախադասության վերլուծություն",
        description: "• **Doy** — տալիս եմ\n• **el libro** — գիրքը (Ի՞նչ եմ տալիս → ուղիղ լրացում → **lo**)\n• **a Carlos** — Կառլոսին (Ո՞ւմ եմ տալիս → անուղղակի լրացում → **le**)",
        examples: [
          {
            spanish: "Lo doy.",
            armenian: "Ես այն տալիս եմ։ (Մայն ուղիղ դերանունով)"
          },
          {
            spanish: "Le doy el libro.",
            armenian: "Ես նրան տալիս եմ գիրքը։ (Մայն անուղղակի դերանունով)"
          },
          {
            spanish: "Se lo doy.",
            armenian: "Ես այն նրան տալիս եմ։ (Երկու դերանունով միասին՝ le-ն դառնում է se)"
          }
        ]
      }
    ]
  },
  {
    id: 8,
    title: "8. Ինչու է le/les դառնում se",
    shortTitle: "Le/Les -> Se",
    category: "rules",
    introduction: "Երբ նախադասության մեջ ունենք երկու դերանուն՝ անուղղակի և ուղիղ, հերթականությունը միշտ այսպես է՝ **անուղղակի + ուղիղ**:\n\nԲայց կա շատ կարևոր կանոն. **le / les + lo / la / los / las → se lo / se la / se los / se las**",
    subsections: [
      {
        subtitle: "Ինչու՞",
        description: "Իսպաներենում չի կարելի ասել «le lo», «le la» և այլն՝ արտասանության հեշտության համար (չհնչի կրկնակի 'l'):",
        examples: [
          { spanish: "le lo -> se lo", armenian: "չի կարելի le lo ❌, ճիշտ է se lo ✅" },
          { spanish: "le la -> se la", armenian: "չի կարելի le la ❌, ճիշտ է se la ✅" },
          { spanish: "les los -> se los", armenian: "չի կարելի les los ❌, ճիշտ է se los ✅" },
          { spanish: "les las -> se las", armenian: "չի կարելի les las ❌, ճիշտ է se las ✅" }
        ]
      },
      {
        subtitle: "Գործնական Օրինակ",
        examples: [
          {
            spanish: "Le doy el libro. + Lo doy. -> Se lo doy.",
            armenian: "Ես նրան տալիս եմ գիրքը + Ես այն տալիս եմ -> Ես այն նրան տալիս եմ։ (Ոչ թե Le lo doy ❌)"
          }
        ]
      }
    ]
  },
  {
    id: 9,
    title: "9. Երկու դերանունների հերթականությունը",
    shortTitle: "Դերանունների հերթականություն",
    category: "rules",
    introduction: "Հերթականությունը միշտ՝ **ում + ինչ** (անուղղակի + ուղիղ)։ Ահա ամբողջական աղյուսակը՝",
    tableHeaders: ["Իսպաներեն", "Հայերեն"],
    tableRows: [
      { spanish: "me lo", armenian: "ինձ դա" },
      { spanish: "te lo", armenian: "քեզ դա" },
      { spanish: "se lo", armenian: "նրան / նրանց դա" },
      { spanish: "nos lo", armenian: "մեզ դա" },
      { spanish: "os lo", armenian: "ձեզ դա" },
      { spanish: "me la", armenian: "ինձ դա՝ իգական" },
      { spanish: "te la", armenian: "քեզ դա՝ իգական" },
      { spanish: "se la", armenian: "նրան / նրանց դա՝ իգական" },
      { spanish: "me los", armenian: "ինձ դրանք" },
      { spanish: "te las", armenian: "քեզ դրանք" },
      { spanish: "se los", armenian: "նրան / նրանց դրանք" },
      { spanish: "se las", armenian: "նրան / նրանց դրանք՝ իգական" }
    ],
    examples: [
      { spanish: "Te lo digo.", armenian: "Ես դա քեզ ասում եմ։" },
      { spanish: "Me lo das.", armenian: "Դու դա ինձ տալիս ես։" },
      { spanish: "Se lo compramos.", armenian: "Մենք դա նրա համար գնում ենք։" },
      { spanish: "Nos la envían.", armenian: "Նրանք այն մեզ ուղարկում են։" },
      { spanish: "Se las explico.", armenian: "Ես դրանք նրան / նրանց բացատրում եմ։" }
    ]
  },
  {
    id: 10,
    title: "10. Դերանունների տեղը սովորական նախադասության մեջ",
    shortTitle: "Դերանունների տեղը",
    category: "rules",
    introduction: "Սովորական խոնարհված բայի հետ դերանունը դրվում է **բայից առաջ**։",
    examples: [
      { spanish: "Lo veo. (Ճիշտ ✅)", armenian: "Ես նրան / այն տեսնում եմ։ (Veo lo ❌)" },
      { spanish: "La compro. (Ճիշտ ✅)", armenian: "Ես այն գնում եմ։ (Compro la ❌)" },
      { spanish: "Le escrebo / Le escribo. (Ճիշտ ✅)", armenian: "Ես նրան գրում եմ։ (Escribo le ❌)" },
      { spanish: "Te lo doy. (Ճիշտ ✅)", armenian: "Ես դա քեզ տալիս եմ։ (Doy te lo ❌)" }
    ]
  },
  {
    id: 11,
    title: "11. Բայց infinitivo-ի հետ հնարավոր է երկու տեղ",
    shortTitle: "Infinitivo-ի հետ դիրքը",
    category: "rules",
    introduction: "Եթե նախադասության մեջ կա անորոշ դերբայ (infinitivo), դերանունը կարող է դրվել երկու տեղ.",
    subsections: [
      {
        subtitle: "1. Բայից առաջ",
        examples: [
          { spanish: "Lo voy a comprar.", armenian: "Ես այն պատրաստվում եմ գնել։" },
          { spanish: "La quiero ver.", armenian: "Ես ուզում եմ նրան / այն տեսնել։" },
          { spanish: "Te voy a llamar.", armenian: "Ես պատրաստվում եմ քեզ զանգել։" },
          { spanish: "Se lo voy a dar.", armenian: "Ես պատրաստվում եմ այն նրան տալ։" }
        ]
      },
      {
        subtitle: "2. Infinitivo-ին կպած (մեկ բառ դառնալով)",
        examples: [
          { spanish: "Voy a comprarlo.", armenian: "Ես պատրաստվում եմ այն գնել։" },
          { spanish: "Quiero verla.", armenian: "Ես ուզում եմ նրան / այն տեսնել։" },
          { spanish: "Voy a llamarte.", armenian: "Ես պատրաստվում եմ քեզ զանգել։" },
          { spanish: "Voy a dárselo.", armenian: "Ես պատրաստվում եմ այն նրան տալ։ (dar + se + lo = dárselo)" }
        ]
      }
    ],
    examples: [
      {
        spanish: "dar + se + lo = dárselo",
        armenian: "Ուշադրություն՝ երբ դերանունները կպչում են infinitivo-ին, երբեմն ավելանում է շեշտ (tilde)՝ նախադասության ճիշտ արտասանությունը պահելու համար։"
      }
    ]
  },
  {
    id: 12,
    title: "12. Gerundio-ի հետ նույնպես երկու տեղ",
    shortTitle: "Gerundio-ի հետ դիրքը",
    category: "rules",
    introduction: "Gerundio-ի (-ando, -iendo) հետ նույնպես դերանունը կարող է դրվել երկու տեղ՝",
    subsections: [
      {
        subtitle: "1. Բայից առաջ",
        examples: [
          { spanish: "Lo estoy leyendo.", armenian: "Ես այն կարդում եմ։" },
          { spanish: "La estoy esperando.", armenian: "Ես նրան սպասում եմ։" },
          { spanish: "Te estoy escuchando.", armenian: "Ես քեզ լսում եմ։" },
          { spanish: "Se lo estoy explicando.", armenian: "Ես դա նրան բացատրում եմ։" }
        ]
      },
      {
        subtitle: "2. Gerundio-ին կպած (վերջից)",
        examples: [
          { spanish: "Estoy leyéndolo.", armenian: "Ես այն կարդում եմ։ (leyendo + lo -> leyéndolo)" },
          { spanish: "Estoy esperándola.", armenian: "Ես նրան սպասում եմ։ (esperando + la -> esperándola)" },
          { spanish: "Estoy escuchándote.", armenian: "Ես քեզ լսում եմ։ (escuchando + te -> escuchándote)" },
          { spanish: "Estoy explicándoselo.", armenian: "Ես դա նրան բացատրում եմ։ (explicando + se + lo -> explicándoselo)" }
        ]
      }
    ]
  },
  {
    id: 13,
    title: "13. Imperativo-ի հետ (Հրամայական եղանակ)",
    shortTitle: "Imperativo (Հրամայական)",
    category: "rules",
    subsections: [
      {
        subtitle: "Դրական հրամայականում դերանունը ԿՊՉՈՒՄ Է բայի վերջում",
        description: "Դրական հրամայականում դերանունները միանում են բային՝ դառնալով մեկ բառ։",
        examples: [
          { spanish: "Míralo.", armenian: "Նայիր դրան / նրան։" },
          { spanish: "Cómprala.", armenian: "Գնիր դա։" },
          { spanish: "Dime.", armenian: "Ասա ինձ։" },
          { spanish: "Dímelo.", armenian: "Ասա դա ինձ։" },
          { spanish: "Dáselo.", armenian: "Տուր դա նրան։" }
        ]
      },
      {
        subtitle: "Գործնական օրինակներ (Դրական)",
        examples: [
          { spanish: "Lee el texto. -> Léelo.", armenian: "Կարդա տեքստը։ -> Կարդա այն։" },
          { spanish: "Compra la camisa. -> Cómprala.", armenian: "Գնիր վերնաշապիկը։ -> Գնիր այն։" },
          { spanish: "Da el libro a Carlos. -> Dáselo.", armenian: "Տուր գիրքը Կառլոսին։ -> Տուր այն նրան։" }
        ]
      },
      {
        subtitle: "Ժխտական հրամայականում դերանունը ԲԱՅԻՑ ԱՌԱՋ Է",
        description: "Ժխտական հրամայականի դեպքում (No + ...) դերանունը չի կպչում, այլ դրվում է բայից առանձին և առաջ։",
        examples: [
          { spanish: "No lo mires.", armenian: "Մի նայիր դրան։" },
          { spanish: "No la compres.", armenian: "Մի գնիր այն։" },
          { spanish: "No me digas.", armenian: "Ինձ մի ասա։" },
          { spanish: "No me lo digas.", armenian: "Դա ինձ մի ասա։" },
          { spanish: "No se lo des.", armenian: "Մի տուր դա նրան։" }
        ]
      }
    ]
  },
  {
    id: 14,
    title: "14. Մի քանի շատ կարևոր բայեր օրինակներով",
    shortTitle: "Կարևոր բայեր",
    category: "verbs",
    introduction: "Տեսնենք հաճախ օգտագործվող բայերը և դրանց դերանունները՝",
    subsections: [
      {
        subtitle: "Ver — տեսնել (ուղիղ լրացում)",
        examples: [
          { spanish: "Veo a Carlos. -> Lo veo.", armenian: "Ես տեսնում եմ Կառլոսին։ -> Ես նրան տեսնում եմ։" },
          { spanish: "Veo a Lucía. -> La veo.", armenian: "Ես տեսնում եմ Լուսիային։ -> Ես նրան տեսնում եմ։" }
        ]
      },
      {
        subtitle: "Comprar — գնել (ուղիղ լրացում)",
        examples: [
          { spanish: "Compro el pan. -> Lo compro.", armenian: "Ես գնում եմ հացը։ -> Ես այն գնում եմ։" },
          { spanish: "Compro la leche. -> La compro.", armenian: "Ես գնում եմ կաթը։ -> Ես այն գնում եմ։" }
        ]
      },
      {
        subtitle: "Llamar — զանգել / կանչել (ուղիղ լրացում)",
        description: "Ուշադրություն․ իսպաներենում «llamar a alguien» հաճախ ուղիղ լրացում է, դրա համար օգտագործում ենք lo / la։",
        examples: [
          { spanish: "Llamo a Carlos. -> Lo llamo.", armenian: "Ես զանգում եմ Կառլոսին։ -> Ես զանգում եմ նրան։" },
          { spanish: "Llamo a Lucía. -> La llamo.", armenian: "Ես զանգում եմ Լուսիային։ -> Ես զանգում եմ նրան։" }
        ]
      },
      {
        subtitle: "Escribir — գրել (անուղղակի լրացում)",
        description: "Գրում ենք «ում»՝ Կառլոսին, դրա համար օգտագործում ենք le, ոչ թե lo։",
        examples: [
          { spanish: "Escribo a Carlos. -> Le escribo.", armenian: "Ես գրում եմ Կառլոսին։ -> Ես նրան գրում եմ։" }
        ]
      },
      {
        subtitle: "Dar — տալ (ուղիղ և անուղղակի)",
        examples: [
          { spanish: "Doy un libro a Carlos. -> Le doy un libro.", armenian: "Ես գիրք եմ տալիս Կառլոսին։ -> Ես նրան գիրք եմ տալիս։" },
          { spanish: "Se lo doy.", armenian: "Ես այն նրան տալիս եմ։" }
        ]
      },
      {
        subtitle: "Decir — ասել (ուղիղ և անուղղակի)",
        examples: [
          { spanish: "Digo la verdad a Carlos. -> Le digo la verdad.", armenian: "Ես ճշմարտությունն ասում եմ Կառլոսին։ -> Ես նրան ասում եմ ճշմարտությունը։" },
          { spanish: "Se la digo.", armenian: "Ես այն նրան ասում եմ։" },
          { spanish: "Te lo digo.", armenian: "Ես դա քեզ ասում եմ։" }
        ]
      }
    ]
  },
  {
    id: 15,
    title: "15. Շատ կարևոր տարբերություն՝ lo veo, le escribo",
    shortTitle: "Veo vs Escribo",
    category: "verbs",
    introduction: "Երկուսն էլ հայերենում կարող են թարգմանվել որպես «նրան», բայց իսպաներենում դրանք էականորեն տարբերվում են իրենց կառուցվածքով.",
    subsections: [
      {
        subtitle: "Lo veo (Ուղիղ լրացում)",
        description: "«Veo a Carlos.» Ես տեսնում եմ Կառլոսին։ Կառլոսը ուղիղ գործողության կրողն է, ուստի դառնում է **Lo veo**։"
      },
      {
        subtitle: "Le escribo (Անուղղակի լրացում)",
        description: "«Escribo a Carlos.» Ես գրում եմ Կառլոսին։ «Գրել» գործողությունն ուղղված է նախադասությանը (նամակին), իսկ Կառլոսը ստացողն է։ Ուստի դառնում է **Le escribo**։"
      }
    ]
  },
  {
    id: 16,
    title: "16. Խառնելու ամենատարածված սխալները",
    shortTitle: "Տարածված սխալներ",
    category: "summary",
    introduction: "Զգուշացեք այս երեք տարածված սխալներից, որոնք հաճախ անում են սովորողները՝",
    subsections: [
      {
        subtitle: "Սխալ 1: Դերանունը բայից հետո դնելը",
        description: "❌ Veo lo\n✅ **Lo veo.** (Ես նրան / այն տեսնում եմ։)"
      },
      {
        subtitle: "Սխալ 2: Le lo ասելը",
        description: "❌ Le lo doy\n✅ **Se lo doy.** (Ես դա նրան տալիս եմ։)"
      },
      {
        subtitle: "Սխալ 3: Ուղիղ դերանունի սխալ կիրառում 'գրել' բայի հետ",
        description: "❌ Lo escribo a Carlos (եթե ի նկատի ունեք «նրան գրել»)\n✅ **Le escribo a Carlos.** (Ես գրում եմ Կառլոսին։)\n\n*Հուշում. եթե գրում եք նամակը, ապա ևս մեկ անգամ փոխարինումով կլինի՝*\n• «Escribo la carta.» -> **La escribo.** (Ես այն գրում եմ։)"
      }
    ]
  },
  {
    id: 17,
    title: "17. Կարճ աղյուսակ՝ երբ որը օգտագործել",
    shortTitle: "Ամփոփիչ Աղյուսակ",
    category: "summary",
    introduction: "Ահա մի պարզ ուղեցույց, որը կօգնի ձեզ ակնթարթորեն ընտրել ճիշտ տարբերակը՝",
    tableHeaders: ["Հարց", "Դերանուն", "Օրինակ"],
    tableRows: [
      { spanish: "ո՞ւմ եմ տեսնում", armenian: "lo / la / los / las", isBold: false },
      { spanish: "ի՞նչ եմ գնում", armenian: "lo / la / los / las", isBold: false },
      { spanish: "ո՞ւմ եմ գրում", armenian: "le / les", isBold: false },
      { spanish: "ո՞ւմ եմ տալիս", armenian: "le / les", isBold: false },
      { spanish: "ի՞նչ եմ տալիս", armenian: "lo / la / los / las", isBold: false },
      { spanish: "ում ինչ եմ տալիս", armenian: "se lo / se la", isBold: false },
      { spanish: "ում ինչ եմ ասում", armenian: "me/te/se + lo/la", isBold: false }
    ],
    examples: [
      { spanish: "Lo veo.", armenian: "Ես նրան տեսնում եմ։" },
      { spanish: "La compro.", armenian: "Ես այն գնում եմ։" },
      { spanish: "Le escribo.", armenian: "Ես նրան գրում եմ։" },
      { spanish: "Le doy un libro.", armenian: "Ես նրան գիրք եմ տալիս։" },
      { spanish: "Lo doy.", armenian: "Ես այն տալիս եմ։" },
      { spanish: "Se lo doy.", armenian: "Ես այն նրան տալիս եմ։" },
      { spanish: "Te lo digo.", armenian: "Ես դա քեզ ասում եմ։" }
    ]
  },
  {
    id: 18,
    title: "18. Վարժություն՝ հասկանալու համար",
    shortTitle: "Գործնական Վարժություն",
    category: "summary",
    introduction: "Փորձեք ինքնուրույն վերլուծել հետևյալ նախադասությունները՝ նախքան խաղերին անցնելը.",
    subsections: [
      {
        subtitle: "1. Ես տեսնում եմ գիրքը: (Veo el libro -> Lo veo)",
        description: "Հարց՝ ի՞նչ եմ տեսնում։ Պատասխան՝ գիրքը։ Ուրեմն ուղիղ լրացում է։"
      },
      {
        subtitle: "2. Ես գրում եմ Կառլոսին: (Escribo a Carlos -> Le escribo)",
        description: "Հարց՝ ո՞ւմ եմ գրում։ Պատասխան՝ Կառլոսին։ Ուրեմն անուղղակի լրացում է։"
      },
      {
        subtitle: "3. Ես տալիս եմ գիրքը Կառլոսին: (Doy el libro a Carlos -> Se lo doy)",
        description: "Հարց՝ ի՞նչ եմ տալիս։ Պատասխան՝ գիրքը (lo)։ Հարց՝ ո՞ւմ եմ տալիս։ Պատասխան՝ Կառլոսին (le)։\nԿանոն՝ **le + lo = se lo**:\nԱրդյունք՝ **Se lo doy**:"
      }
    ]
  },
  {
    id: 19,
    title: "Ամենակարճ հիշելու ձևը (Quick Cheat-Sheet)",
    shortTitle: "Հիշելու ձևը",
    category: "summary",
    introduction: "✨ **Ամենակարճ հիշելու ձևը** ✨",
    description: "• **lo / la / los / las** օգտագործիր, երբ հարցը՝ **ո՞ւմ / ի՞նչ եմ տեսնում, գնում, ուզում, լսում, կարդում**։\n• **le / les** օգտագործիր, երբ հարցը՝ **ո՞ւմ եմ տալիս, գրում, ասում, ուղարկում, գնում նրա համար**։\n• Սովորական բայի հետ դերանունը գալիս է առաջ. **Lo veo** (ոչ թե Veo lo)։\n• Երկու դերանունի դեպքում հերթականությունը՝ **ում + ինչ** (Te lo doy, Se lo doy)։"
  }
];
