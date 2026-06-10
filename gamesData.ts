export interface GameQuestion {
  id: number;
  sentence: string; // The original Spanish sentence
  instructionArmenian: string; // Armenian instruction
  translationArmenian: string; // Armenian translation of the sentence
  options: string[]; // Answer options
  correctAnswer: string; // Correct answer
  explanationArmenian: string; // Detailed description in Armenian of why it is correct
}

export interface GameInfo {
  id: number;
  title: string;
  description: string;
  instructions: string;
  icon: string;
  questions: GameQuestion[];
}

export const gamesData: GameInfo[] = [
  {
    id: 1,
    title: "Խաղ 1. Ուղիղ, թե՞ Անուղղակի (Direct vs Indirect)",
    description: "Որոշի՛ր, թե նախադասության ընդգծված բառը ուղիղ լրացում է (ո՞ւմ / ի՞նչ), թե՞ անուղղակի (ո՞ւմ / ում համար)։",
    instructions: "Կարդա՛ նախադասությունը, ուշադրությո՛ւն դարձրու ընդգծված մասին և ընտրիր ճիշտ տեսակը։",
    icon: "HelpCircle",
    questions: [
      {
        id: 1,
        sentence: "Veo a **Carlos**.",
        instructionArmenian: "Ի՞նչ տեսակի լրացում է «Carlos»-ը այս նախադասության մեջ:",
        translationArmenian: "Ես տեսնում եմ Կառլոսին։",
        options: ["Ուղիղ լրացում (Objeto Directo)", "Անուղղակի լրացում (Objeto Indirecto)"],
        correctAnswer: "Ուղիղ լրացում (Objeto Directo)",
        explanationArmenian: "Հարց՝ ո՞ւմ եմ տեսնում։ Պատասխան՝ Կառլոսին։ Քանի որ գործողությունը ուղիղ կերպով կատարվում է նրա վրա, դա ուղիղ լրացում է (Objeto Directo) և կփոխարինվի «lo» դերանունով:"
      },
      {
        id: 2,
        sentence: "Escribo a **mi madre**.",
        instructionArmenian: "Ի՞նչ տեսակի լրացում է «mi madre»-ն այս նախադասության մեջ:",
        translationArmenian: "Ես գրում եմ մայրիկիս։",
        options: ["Ուղիղ լրացում (Objeto Directo)", "Անուղղակի լրացում (Objeto Indirecto)"],
        correctAnswer: "Անուղղակի լրացում (Objeto Indirecto)",
        explanationArmenian: "Հարց՝ ո՞ւմ եմ գրում։ Պատասխան՝ մայրիկիս։ Մայրիկը նամակի / գործողության ստացողն է։ Ուստի դա անուղղակի լրացում է (Objeto Indirecto) և փոխարինվում է «le»-ով:"
      },
      {
        id: 3,
        sentence: "Compro **el libro**.",
        instructionArmenian: "Ի՞նչ տեսակի լրացում է «el libro»-ն:",
        translationArmenian: "Ես գնում եմ գիրքը։",
        options: ["Ուղիղ լրացում (Objeto Directo)", "Անուղղակի լրացում (Objeto Indirecto)"],
        correctAnswer: "Ուղիղ լրացում (Objeto Directo)",
        explanationArmenian: "Հարց՝ ի՞նչ եմ գնում։ Պատասխան՝ գիրքը։ Գիրքն այն առարկան է, որի վրա կատարվում է գործողությունը, ուստի այն ուղիղ լրացում է (Objeto Directo) և կփոխարինվի «lo»-ով:"
      },
      {
        id: 4,
        sentence: "Doy un regalo a **los niños**.",
        instructionArmenian: "Ի՞նչ տեսակի լրացում է «los niños»-ը:",
        translationArmenian: "Ես նվեր եմ տալիս երեխաներին։",
        options: ["Ուղիղ լրացում (Objeto Directo)", "Անուղղակի լրացում (Objeto Indirecto)"],
        correctAnswer: "Անուղղակի լրացում (Objeto Indirecto)",
        explanationArmenian: "Այս նախադասության մեջ «un regalo»-ն ուղիղ լրացումն է (ի՞նչ եմ տալիս), իսկ երեխաները (los niños) ստացողն են (ում եմ տալիս)։ Հետևաբար, «los niños»-ը անուղղակի լրացում է (Objeto Indirecto)՝ «les»:"
      },
      {
        id: 5,
        sentence: "Llamo a **Lucía**.",
        instructionArmenian: "Ի՞նչ տեսակի լրացում է «Lucía»-ն «llamar» (զանգել) բայի հետ:",
        translationArmenian: "Ես զանգում եմ Լուսիային։",
        options: ["Ուղիղ լրացում (Objeto Directo)", "Անուղղակի լրացում (Objeto Indirecto)"],
        correctAnswer: "Ուղիղ լրացում (Objeto Directo)",
        explanationArmenian: "Իսպաներենում «llamar a alguien» (ինչ-որ մեկին զանգահարել) բայից հետո անձը համարվում է ուղիղ լրացում (Objeto Directo)։ Դրա համար ասում ենք «La llamo» (Ես նրան զանգում եմ)՝ իգական սեռի համար:"
      }
    ]
  },
  {
    id: 2,
    title: "Խաղ 2. Ընտրի՛ր ճիշտ դերանունը (lo, la, los, las)",
    description: "Փոխարինի՛ր նախադասության մեջ նշված առարկան համապատասխան ուղիղ դերանունով։",
    instructions: "Ուշադի՛ր եղիր գոյականի սեռին (արական/իգական) և թվին (եզակի/հոգնակի)։",
    icon: "CheckSquare",
    questions: [
      {
        id: 1,
        sentence: "Tengo **el pasaporte** (արական եզակի) -> ___ tengo.",
        instructionArmenian: "Ո՞ր դերանունն է համապատասխանում «el pasaporte» բառին՝",
        translationArmenian: "Ունեմ անձնագիրը։ -> Ունեմ այն։",
        options: ["lo", "la", "los", "las"],
        correctAnswer: "lo",
        explanationArmenian: "«el pasaporte» բառը արական սեռի է և եզակի, ուստի փոխարինվում է «lo» դերանունով՝ «Lo tengo»:"
      },
      {
        id: 2,
        sentence: "Preparo **la maleta** (իգական եզակի) -> ___ preparo.",
        instructionArmenian: "Ո՞ր դերանունն է համապատասխանում «la maleta» (ճամպրուկը) բառին՝",
        translationArmenian: "Պատրաստում եմ ճամպրուկը։ -> Պատրաստում եմ այն։",
        options: ["lo", "la", "los", "las"],
        correctAnswer: "la",
        explanationArmenian: "«la maleta»-ն իգական սեռի եզակի բառ է, ուստի օգտագործվում է «la» դերանունը՝ «La preparo»:"
      },
      {
        id: 3,
        sentence: "Compro **los libros** (արական հոգնակի) -> ___ compro.",
        instructionArmenian: "Ո՞ր դերանունն է համապատասխանում «los libros» (գրքերը) բառին՝",
        translationArmenian: "Գնում եմ գրքերը։ -> Գնում եմ դրանք։",
        options: ["lo", "la", "los", "las"],
        correctAnswer: "los",
        explanationArmenian: "«los libros»-ը արական հոգնակի է, ուստի օգտագործվում է «los» դերանունը՝ «Los compro»:"
      },
      {
        id: 4,
        sentence: "Preparo **las maletas** (իգական հոգնակի) -> ___ preparo.",
        instructionArmenian: "Ո՞ր դերանունն է համապատասխանում «las maletas»-ին՝",
        translationArmenian: "Պատրաստում եմ ճամպրուկները։ -> Պատրաստում եմ դրանք։",
        options: ["lo", "la", "los", "las"],
        correctAnswer: "las",
        explanationArmenian: "«las maletas»-ն իգական սեռի հոգնակի է, ուստի համապատասխան դերանունն է «las»՝ «Las preparo»:"
      },
      {
        id: 5,
        sentence: "Veo **a los chicos** (արական/խառը հոգնակի) -> ___ veo.",
        instructionArmenian: "Ո՞ր դերանունն է փոխարինում «a los chicos»-ին՝",
        translationArmenian: "Տեսնում եմ տղաներին (կամ տղաներին ու աղջիկներին միասին)։ -> Տեսնում եմ նրանց։",
        options: ["lo", "la", "los", "las"],
        correctAnswer: "los",
        explanationArmenian: "«los chicos»-ը արական կամ խառը հոգնակի խումբ է, ուստի օգտագործվում է «los» դերանունը՝ «Los veo»:"
      }
    ]
  },
  {
    id: 3,
    title: "Խաղ 3. Կրկնակի դերանուններ (Le lo -> Se lo)",
    description: "Սովորի՛ր համատեղել անուղղակի և ուղիղ դերանունները մեկ նախադասության մեջ։",
    instructions: "Հիշի՛ր՝ երկու դերանունների հաջորդականությունն է՝ [Ում] + [Ինչ] (Indirect + Direct)։ Եվ երբեք մի՛ ասա «le lo/la», այլ դարձրո՛ւ «se lo/la»։",
    icon: "Repeat",
    questions: [
      {
        id: 1,
        sentence: "Doy el libro (lo) a Carlos (le) -> ___ ___ doy.",
        instructionArmenian: "Ինչպե՞ս կասենք «Ես այն տալիս եմ նրան»՝ համատեղելով երկու դերանունները։",
        translationArmenian: "Տալիս եմ գիրքը Կառլոսին։ -> Ես այն տալիս եմ նրան։",
        options: ["Le lo doy", "Se lo doy", "Lo le doy", "Se la doy"],
        correctAnswer: "Se lo doy",
        explanationArmenian: "Անուղղակի դերանունը («le»՝ Կառլոսին) և ուղիղը («lo»՝ գիրքը) միանալիս «le»-ն դառնում է «se»՝ արտասանական խնդիրներից խուսափելու համար։ Արդյունքում ստանում ենք «Se lo doy» (Ոչ թե Le lo doy)։"
      },
      {
        id: 2,
        sentence: "Comպրում ենք la camisa (la) para ti (te) -> ___ ___ compro.",
        instructionArmenian: "Ինչպե՞ս կասենք «Ես դա գնում եմ քեզ համար» (camisa - իգական եզակի)՝",
        translationArmenian: "Գնում եմ վերնաշապիկը քեզ համար։ -> Ես դա քեզ համար գնում եմ։",
        options: ["Te lo compro", "Te la compro", "La te compro", "Se la compro"],
        correctAnswer: "Te la compro",
        explanationArmenian: "Առաջինը դրվում է «քեզ» (te), երկրորդը՝ «դա» (la՝ քանի որ la camisa-ն իգական է)։ Ստացվում է «Te la compro» (կարգը՝ ում + ինչ)։"
      },
      {
        id: 3,
        sentence: "Escribo la carta (la) a mis padres (les) -> ___ ___ escribo.",
        instructionArmenian: "Ինչպե՞ս կասենք «Ես այն գրում եմ նրանց»՝",
        translationArmenian: "Գրում եմ նամակը ծնողներիս։ -> Ես այն նրանց գրում եմ։",
        options: ["Les la escribo", "Les la escribes", "Se la escribo", "Se lo escribo"],
        correctAnswer: "Se la escribo",
        explanationArmenian: "Անուղղակի «les» (ծնողներին) և ուղիղ «la» (նամակը) դերանունները միանալիս «les»-ը դառնում է «se»։ Ստացվում է «Se la escribo» (ոչ թե Les la escribo ❌)։"
      },
      {
        id: 4,
        sentence: "El camarero sirve la comida (la) a nosotros (nos) -> El camarero ___ ___ sirve.",
        instructionArmenian: "Ինչպե՞ս կասենք «Մատուցողը այն մեզ մատուցում է»՝",
        translationArmenian: "Մատուցողը սնունդն է մատուցում մեզ։ -> Մատուցողն այն մեզ մատուցում է։",
        options: ["nos la", "nos lo", "la nos", "se la"],
        correctAnswer: "nos la",
        explanationArmenian: "«Մեզ»-ը «nos» է, իսկ «այս» (la comida)՝ «la»: Ըստ [ում + ինչ] կանոնի՝ ստացվում է «nos la» -> «El camarero nos la sirve»:"
      },
      {
        id: 5,
        sentence: "Explico las reglas (las) a mi amigo (le) -> ___ ___ explico.",
        instructionArmenian: "Ինչպե՞ս կասենք «Ես դրանք բացատրում եմ նրան»՝ (las reglas - իգական հոգնակի)",
        translationArmenian: "Բացատրում եմ կանոնները ընկերոջս։ -> Ես դրանք նրան բացատրում եմ։",
        options: ["Le las explico", "Se las explico", "Se los explico", "Las se explico"],
        correctAnswer: "Se las explico",
        explanationArmenian: "Անուղղակին «le» է (ընկերոջս), ուղիղը՝ «las» (կանոնները)։ «le» + «las» դառնում է «se las»։ Ստացվում է «Se las explico»:"
      }
    ]
  },
  {
    id: 4,
    title: "Խաղ 4. Դերանունների ճիշտ դիրքը (Infinitive, Gerundio, Imperativo)",
    description: "Գտի՛ր դերանունների ճիշտ տեղը նախադասության մեջ՝ կախված բայի քերականական ձևից։",
    instructions: "Հիշի՛ր՝ սովորական խոնարհված բայի դեպքում դերանունը դրվում է բայից առաջ, ապառնիի/անորոշի (infinitivo) և gerundio-ի հետ այն կարող է լինել և՛ առաջ, և՛ կպած վերջից, իսկ դրական հրամայականում (imperativo)՝ միայն կպած վերջից։",
    icon: "Navigation",
    questions: [
      {
        id: 1,
        sentence: "Voy a comprar el libro (Using 'lo').",
        instructionArmenian: "Ո՞ր տարբերակն է ճիշտ «Ես պատրաստվում եմ այն գնել» նախադասության համար՝",
        translationArmenian: "Պատրաստվում եմ գնել գիրքը։",
        options: ["Lo voy a comprar.", "Voy a comprarlo.", "Երկու տարբերակն էլ ճիշտ են։"],
        correctAnswer: "Երկու տարբերակն էլ ճիշտ են։",
        explanationArmenian: "Անորոշ դերբայով (infinitivo՝ comprar) կառույցներում դերանունը կարող է դրվել կա՛մ խոնարհված բայից առաջ (Lo voy a...), կա՛մ անմիջապես կպչել անորոշ դերբայի վերջին (Voy a comprarlo)։ Երկուսն էլ հավասարապես ճիշտ են:"
      },
      {
        id: 2,
        sentence: "Imperativo (Դրական հրամայական): **Compra** la camisa! (Using 'la')",
        instructionArmenian: "Ինչպե՞ս կասենք «Գնի՛ր այն» (վերնաշապիկը) դրական հրամայականում՝",
        translationArmenian: "Գնի՛ր վերնաշապիկը։ -> Գնի՛ր այն։",
        options: ["La compra.", "Cómprala.", "No la compres."],
        correctAnswer: "Cómprala.",
        explanationArmenian: "Դրական հրամայականում դերանունը ՄԻՇՏ միանում է բայի վերջին՝ դառնալով մեկ բառ: «Compra + la = Cómprala» (շեշտի ավելացմամբ)։"
      },
      {
        id: 3,
        sentence: "No mires la película (Using 'la').",
        instructionArmenian: "Ինչպե՞ս կլինի ժխտական հրամայականը՝ «Մի՛ նայիր այն»՝",
        translationArmenian: "Մի՛ դիտիր այդ ֆիլմը։ -> Մի՛ դիտիր այն։",
        options: ["No la mires.", "No mírala.", "No la mirala."],
        correctAnswer: "No la mires.",
        explanationArmenian: "Ի տարբերություն դրականի, ժխտական հրամայականում (No + ...) դերանունը դրվում է բայից ԱՌԱՋ և առանձին։ Ուստի ճիշտ ձևն է՝ «No la mires»:"
      },
      {
        id: 4,
        sentence: "Estoy leyendo la novela (Using 'la').",
        instructionArmenian: "Ո՞ր ձևն է ճիշտ «Ես այն հիմա կարդում եմ» (gerundio-ով) արտահայտելու համար՝",
        translationArmenian: "Կարդում եմ վեպը։",
        options: ["La estoy leyendo.", "Estoy leyéndola.", "Երկու տարբերակներն էլ միանգամայն ճիշտ են։"],
        correctAnswer: "Երկու տարբերակներն էլ միանգամայն ճիշտ են։",
        explanationArmenian: "Gerundio-ով (leyendo - կարդալիս) նախադասություններում դերանունը կարելի է դնել կա՛մ առաջ (La estoy leyendo), կա՛մ կպցնել վերջից (Estoy leyéndola)։ Երկուսն էլ ճիշտ են։"
      },
      {
        id: 5,
        sentence: "Veo a Carlos (Using 'lo').",
        instructionArmenian: "Ո՞րն է ստորև նշված սովորական սխալ ձևը, որ պետք է խուսափել՝",
        translationArmenian: "Տեսնում եմ Կառլոսին։ -> Տեսնում եմ նրան։",
        options: ["Lo veo. (Ճիշտ ձև)", "Veo lo. (Սխալ ձև)"],
        correctAnswer: "Veo lo. (Սխալ ձև)",
        explanationArmenian: "Սովորական խոնարհված միայնակ բայերի դեպքում (ոչ infinitivo, ոչ gerundio, ոչ հրամայական) իսպաներենում դերանունը երբեք չի կպչում բային հետևից։ «Veo lo» տարբերակը կոպիտ սխալ է, միշտ պետք է ասել «Lo veo»։"
      }
    ]
  },
  {
    id: 5,
    title: "Խաղ 5. Նախադասության կառուցող (Unscramble words)",
    description: "Դասավորի՛ր բառերը ճիշտ հաջորդականությամբ՝ իսպաներեն նախադասություն ստանալու համար։",
    instructions: "Կարդա՛ հայերեն նախադասությունը, դիտի՛ր խառը տրված բառերը և սեղմիր դրանց վրա ճիշտ հերթականությամբ։",
    icon: "LayoutGrid",
    questions: [
      {
        id: 1,
        sentence: "Te lo digo.",
        instructionArmenian: "Կառուցի՛ր նախադասությունը. «Ես դա քեզ ասում եմ։»",
        translationArmenian: "Ես դա քեզ ասում եմ։",
        options: ["digo", "te", "lo"],
        correctAnswer: "te lo digo",
        explanationArmenian: "Հաջորդականությունն է՝ [անուղղակի դերանուն «te» - քեզ] + [ուղիղ դերանուն «lo» - դա] + [բայ «digo» - ասում եմ]։"
      },
      {
        id: 2,
        sentence: "Se lo doy.",
        instructionArmenian: "Կառուցի՛ր նախադասությունը. «Ես այն տալիս եմ նրան։»",
        translationArmenian: "Ես այն տալիս եմ նրան։",
        options: ["doy", "se", "lo"],
        correctAnswer: "se lo doy",
        explanationArmenian: "«le lo doy»-ի փոխարեն օգտագործվում է «Se lo doy»: Հաջորդականությունը՝ ում + ինչ + բայ:"
      },
      {
        id: 3,
        sentence: "No me lo digas.",
        instructionArmenian: "Կառուցի՛ր ժխտական հրամայական նախադասությունը. «Դա ինձ մի՛ ասա։»",
        translationArmenian: "Դա ինձ մի՛ ասա։",
        options: ["digas", "no", "lo", "me"],
        correctAnswer: "no me lo digas",
        explanationArmenian: "Ժխտական նախադասությունում կառուցվածքն է՝ No + ում (me) + ինչ (lo) + բայ (digas)։"
      },
      {
        id: 4,
        sentence: "Voy a comprarlo.",
        instructionArmenian: "Կառուցի՛ր նախադասությունը. «Ես պատրաստվում եմ այն գնել։» (դերանունը վերջում)",
        translationArmenian: "Պատրաստվում եմ գնել այն։",
        options: ["voy", "comprarlo", "a"],
        correctAnswer: "voy a comprarlo",
        explanationArmenian: "«Voy a comprarlo» նշանակում է՝ «Պատրաստվում եմ գնել այն»։ «lo» դերանունը միացել է «comprar» անորոշ դերբային:"
      },
      {
        id: 5,
        sentence: "Se las explico.",
        instructionArmenian: "Կառուցի՛ր նախադասությունը. «Ես դրանք նրանց բացատրում եմ։» (reglas - las, a ellos - les->se)",
        translationArmenian: "Ես դրանք նրանց բացատրում եմ։",
        options: ["las", "se", "explico"],
        correctAnswer: "se las explico",
        explanationArmenian: "«se»-ն փոխարինում է «les»-ին (նրանց), «las»-ը՝ դրանք առարկաներին։ Ստացվում է՝ «Se las explico»:"
      }
    ]
  },
  {
    id: 6,
    title: "Խաղ 6. Բայերի մարտահրավեր (Verbs & Pronouns)",
    description: "Փորձի՛ր ճիշտ ընտրել դերանունները՝ կախված կոնկրետ իսպաներեն բայերից (Ver, Escribir, Llamar, Decir):",
    instructions: "Բայերի մի մասը պահանջում է միայն ուղիղ դերանուններ (lo/la), մյուսները՝ անուղղակի (le/les)։",
    icon: "Award",
    questions: [
      {
        id: 1,
        sentence: "Llamo a Lucía -> ___ llamo.",
        instructionArmenian: "«Llamar» (զանգել/կանչել) բայի դեպքում ո՞ր դերանունն է ճիշտ Լուսիայի համար՝",
        translationArmenian: "Զանգում եմ Լուսիային։ -> Զանգում եմ նրան։",
        options: ["La", "Le", "Lo", "Se"],
        correctAnswer: "La",
        explanationArmenian: "Իսպաներենում «llamar» բայից հետո անձը համարվում է ուղիղ լրացում (Objeto Directo)։ Լուսիան իգական սեռի է, ուստի ճիշտ է «La llamo»։"
      },
      {
        id: 2,
        sentence: "Escribo a Carlos -> ___ escribo.",
        instructionArmenian: "«Escribir» (գրել) բայի դեպքում ո՞ր դերանունն է ճիշտ Կառլոսի համար՝",
        translationArmenian: "Գրում եմ Կառլոսին։ -> Գրում եմ նրան։",
        options: ["La", "Le", "Lo", "Se"],
        correctAnswer: "Le",
        explanationArmenian: "Գրելիս գրում ենք «ում»՝ Կառլոսին (ստացողն է)։ «Carlos»-ը անուղղակի լրացում է (Objeto Indirecto), ուստի ճիշտ է «Le escribo»:"
      },
      {
        id: 3,
        sentence: "Digo la verdad a ti -> ___ ___ digo.",
        instructionArmenian: "Ինչպե՞ս կասենք «Ես դա (la verdad -> la) քեզ (ti -> te) ասում եմ»՝",
        translationArmenian: "Ասում եմ ճշմարտությունը քեզ։ -> Ես դա քեզ ասում եմ։",
        options: ["Te lo digo", "Te la digo", "Se lo digo", "Me lo dices"],
        correctAnswer: "Te la digo",
        explanationArmenian: "Քանի որ «la verdad»-ը (ճշմարտություն) իգական եզակի առարկա է, այն դառնում է «la»: Քեզ՝ «te»: Ուստի ստացվում է՝ «Te la digo»:"
      },
      {
        id: 4,
        sentence: "Compro regalos a los niños -> ___ compro regalos.",
        instructionArmenian: "Ո՞րն է ճիշտ անուղղակի դերանունը «երեխաներին համար» (los niños) նվերներ գնելիս՝",
        translationArmenian: "Նվերներ եմ գնում երեխաների համար։ -> Նրանց համար նվերներ եմ գնում։",
        options: ["Les", "Los", "Se", "Nos"],
        correctAnswer: "Les",
        explanationArmenian: "«Los niños»-ը անուղղակի հոգնակի լրացում է, քանի որ նախադասության մեջ ուղիղ լրացումը «regalos»-ն է (ի՞նչ եմ գնում)։ Ուստի օգտագործվում է «Les» դերանունը՝ «Les compro regalos»:"
      },
      {
        id: 5,
        sentence: "Veo a Lucía -> ___ veo.",
        instructionArmenian: "Տեսնել (Ver) բանով ո՞ր դերանունն է փոխարինում Լուսիային՝",
        translationArmenian: "Տեսնում եմ Լուսիային։ -> Տեսնում եմ նրան։",
        options: ["La", "Le", "Se", "Lo"],
        correctAnswer: "La",
        explanationArmenian: "«Ver» բայը պահանջում է ուղիղ լրացում (ո՞ւմ եմ տեսնում)։ Լուսիան իգական եզակի է, ուստի ճիշտ է «La veo»։"
      }
    ]
  }
];
