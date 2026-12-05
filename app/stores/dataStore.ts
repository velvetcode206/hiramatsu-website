export const useDataStore = defineStore(STORES.DATA, () => {
  const showTips = ref(true)

  function toggleShowTips(value?: boolean) {
    showTips.value = value ?? !showTips.value
  }

  const SENSEIS = ref<Record<string, ISensei>>({
    'ruben-espinoza': {
      id: 'ruben-espinoza',
      name: 'Ruben Spinoza',
      contacts: {
        phones: ['+55 (11) 99710-1979'],
        emails: ['hkenjutsu@gmail.com'],
        socials: { instagram: 'escola_samurai' },
      },
      isSouke: true,
      isShihan: true,
      introduction: {
        [LOCALES.PT_BR]: 'Cras dolor neque, dignissim vitae urna quis, rutrum pharetra ex. Cras ac purus nec purus euismod auctor eu id lectus. Mauris vel velit facilisis, pharetra ligula ut, imperdiet risus.',
        [LOCALES.EN_US]: 'Cras dolor neque, dignissim vitae urna quis, rutrum pharetra ex. Cras ac purus nec purus euismod auctor eu id lectus. Mauris vel velit facilisis, pharetra ligula ut, imperdiet risus.',
        [LOCALES.JA_JP]: 'Cras dolor neque, dignissim vitae urna quis, rutrum pharetra ex. Cras ac purus nec purus euismod auctor eu id lectus. Mauris vel velit facilisis, pharetra ligula ut, imperdiet risus.',
      },
    },
    'paulo-komatsu': {
      id: 'paulo-komatsu',
      name: 'Paulo Komatsu',
      contacts: { phones: ['+55 (11) 97329-9660'] },
      introduction: {
        [LOCALES.PT_BR]: 'Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Integer mattis lectus quam, ac elementum odio finibus at. Suspendisse tristique diam dapibus tempor eleifend.',
        [LOCALES.EN_US]: 'Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Integer mattis lectus quam, ac elementum odio finibus at. Suspendisse tristique diam dapibus tempor eleifend.',
        [LOCALES.JA_JP]: 'Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Integer mattis lectus quam, ac elementum odio finibus at. Suspendisse tristique diam dapibus tempor eleifend.',
      },
    },
    'lucas': {
      id: 'lucas',
      name: 'Lucas',
      contacts: { phones: ['+55 (11) 95460-4869'] },
      introduction: {
        [LOCALES.PT_BR]: 'Fusce dignissim, tellus nec laoreet aliquam, mi quam eleifend arcu, nec lobortis nunc enim eget enim. Proin a tincidunt ante. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
        [LOCALES.EN_US]: 'Fusce dignissim, tellus nec laoreet aliquam, mi quam eleifend arcu, nec lobortis nunc enim eget enim. Proin a tincidunt ante. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
        [LOCALES.JA_JP]: 'Fusce dignissim, tellus nec laoreet aliquam, mi quam eleifend arcu, nec lobortis nunc enim eget enim. Proin a tincidunt ante. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.',
      },
    },
    'ubirajara': {
      id: 'ubirajara',
      name: 'Ubirajara',
      contacts: {
        phones: ['+55 (91) 98561-4772'],
        socials: { instagram: 'hiramatsu.kenjutsu.pa' },
      },
      introduction: {
        [LOCALES.PT_BR]: 'Cras nisl est, vestibulum ut sollicitudin vel, ullamcorper in ligula. Etiam eget odio vitae turpis pellentesque tincidunt fusce. ',
        [LOCALES.EN_US]: 'Cras nisl est, vestibulum ut sollicitudin vel, ullamcorper in ligula. Etiam eget odio vitae turpis pellentesque tincidunt fusce. ',
        [LOCALES.JA_JP]: 'Cras nisl est, vestibulum ut sollicitudin vel, ullamcorper in ligula. Etiam eget odio vitae turpis pellentesque tincidunt fusce. ',
      },
    },
    'carlos': {
      id: 'carlos',
      name: 'Carlos',
      introduction: {
        [LOCALES.PT_BR]: 'Cras nisl est, vestibulum ut sollicitudin vel, ullamcorper in ligula. Etiam eget odio vitae turpis pellentesque tincidunt fusce. ',
        [LOCALES.EN_US]: 'Cras nisl est, vestibulum ut sollicitudin vel, ullamcorper in ligula. Etiam eget odio vitae turpis pellentesque tincidunt fusce. ',
        [LOCALES.JA_JP]: 'Cras nisl est, vestibulum ut sollicitudin vel, ullamcorper in ligula. Etiam eget odio vitae turpis pellentesque tincidunt fusce. ',
      },
    },
  })

  const DOJOS = ref<Record<string, IDojo>>({
    'main-liberdade': {
      id: 'main-liberdade',
      name: 'Liberdade',
      main: true,
      address: 'R. Thomaz Gonzaga, 95 - Liberdade, São Paulo - SP, 01506-020',
      mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.300100539985!2d-46.63805692361926!3d-23.557662978802448!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59a898920739%3A0xba51baf2d6101d2!2sR.%20Thomaz%20Gonzaga%2C%2095%20-%20Liberdade%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001506-020!5e0!3m2!1sen!2sbr!4v1779945841154!5m2!1sen!2sbr',
      mapSrcStreet: 'https://www.google.com/maps/embed?pb=!4v1780022671994!6m8!1m7!1s1BoK9NcaPCaOivn04Bvxmg!2m2!1d-23.55776672182558!2d-46.63549492988123!3f24.95248611926823!4f-7.13161386349681!5f0.7820865974627469',
      details: {
        [LOCALES.PT_BR]: '(Prédio da Associação Iwate Kenjinkai do Brasil)',
        [LOCALES.EN_US]: '(Associação Iwate Kenjinkai do Brasil Building)',
        [LOCALES.JA_JP]: '（ブラジル岩手県人会館）',
      },
      senseiIds: ['ruben-espinoza', 'paulo-komatsu'],
      _senseis: [
        SENSEIS.value['ruben-espinoza']!,
        SENSEIS.value['paulo-komatsu']!,
      ],
    },
    'branch-liberdade': {
      id: 'branch-liberdade',
      name: 'ACAL',
      main: false,
      address: 'Av. da Liberdade, 365 - Liberdade, São Paulo - SP, 01503-000',
      mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.3423833975185!2d-46.638596623619364!3d-23.556143678803398!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59a918aba5b1%3A0x181f42651c5019c0!2sAv.%20da%20Liberdade%2C%20365%20-%20S%C3%A9%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001503-000!5e0!3m2!1sen!2sbr!4v1779952039592!5m2!1sen!2sbr',
      mapSrcStreet: 'https://www.google.com/maps/embed?pb=!4v1780022734297!6m8!1m7!1s3UjvSdh_NpPTnGwf_7-UrA!2m2!1d-23.55613672741573!2d-46.63614644115901!3f96.63962630937864!4f5.122092208698248!5f1.38054748956749',
      details: {
        [LOCALES.PT_BR]: '(Prédio da Associação Cultural Assistencial Liberdade)',
        [LOCALES.EN_US]: '(Associação Cultural Assistencial Liberdade Building)',
        [LOCALES.JA_JP]: '（リベルダージ文化福祉協会会館）',
      },
      senseiIds: ['paulo-komatsu', 'lucas'],
      _senseis: [
        SENSEIS.value['paulo-komatsu']!,
        SENSEIS.value.lucas!,
      ],
    },
    'branch-belem': {
      id: 'branch-belem',
      name: 'Academia Body & Soul',
      main: false,
      address: 'Av. Marquês de Herval, 1141 - Pedreira, Belém - PA, 66085-314',
      mapSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d498.5718698966867!2d-48.47055926636514!3d-1.4304444573500488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x92a48c078e2f4195%3A0xf28c0222da19f7b0!2sAv.%20Marqu%C3%AAs%20de%20Herval%2C%201141%20-%20Pedreira%2C%20Bel%C3%A9m%20-%20PA%2C%2066085-314!5e0!3m2!1sen!2sbr!4v1796445581337!5m2!1sen!2sbr',
      mapSrcStreet: 'https://www.google.com/maps/embed?pb=!4v1796445104421!6m8!1m7!1sCruPJLaf71splHdRlDiL2g!2m2!1d-1.430532642302115!2d-48.47013210548619!3f276.4195450653705!4f8.371464983072727!5f0.4000000000000002',
      details: {
        [LOCALES.PT_BR]: '(Prédio da Academia Body & Soul)',
        [LOCALES.EN_US]: '(Body & Soul Academy Building)',
        [LOCALES.JA_JP]: '(ボディ＆ソウルアカデミーの建物)',
      },
      senseiIds: ['ubirajara', 'carlos'],
      _senseis: [
        SENSEIS.value.ubirajara!,
        SENSEIS.value.carlos!,
      ],
    },
  })

  const CLASSES = ref<IClass[]>([
    {
      id: '1',
      dojo: DOJOS.value['main-liberdade']!,
      sensei: SENSEIS.value['ruben-espinoza']!,
      art: ARTS.KENJUTSU,
      schedules: [
        {
          weekDay: WEEK_DAYS.TUESDAY,
          inPerson: true,
          timeStart: {
            hour: 19,
            minute: 30,
          },
          timeEnd: {
            hour: 20,
            minute: 30,
          },
        },
        {
          weekDay: WEEK_DAYS.SATURDAY,
          inPerson: true,
          timeStart: {
            hour: 14,
            minute: 30,
          },
          timeEnd: {
            hour: 16,
            minute: 0,
          },
        },
      ],
      experimental: true,
    },
    {
      id: '2',
      dojo: DOJOS.value['main-liberdade']!,
      sensei: SENSEIS.value['paulo-komatsu']!,
      art: ARTS.BOJUTSU,
      schedules: [
        {
          weekDay: WEEK_DAYS.TUESDAY,
          inPerson: true,
          timeStart: {
            hour: 20,
            minute: 30,
          },
          timeEnd: {
            hour: 21,
            minute: 30,
          },
        },
        {
          weekDay: WEEK_DAYS.SATURDAY,
          inPerson: true,
          timeStart: {
            hour: 13,
            minute: 0,
          },
          timeEnd: {
            hour: 14,
            minute: 30,
          },
        },
      ],
      experimental: true,
    },
    {
      id: '3',
      dojo: DOJOS.value['branch-liberdade']!,
      sensei: SENSEIS.value.lucas!,
      art: ARTS.KENJUTSU,
      schedules: [
        {
          weekDay: WEEK_DAYS.THURSDAY,
          inPerson: true,
          timeStart: {
            hour: 8,
            minute: 0,
          },
          timeEnd: {
            hour: 10,
            minute: 0,
          },
        },
      ],
      experimental: true,
    },
    // {
    //   id: '4',
    //   dojo: DOJOS.value['branch-liberdade']!,
    //   sensei: SENSEIS.value['paulo-komatsu']!,
    //   art: ARTS.BOJUTSU,
    //   schedules: [
    //     {
    //       weekDay: WEEK_DAYS.THURSDAY,
    //       inPerson: true,
    //       timeStart: {
    //         hour: 7,
    //         minute: 0,
    //       },
    //       timeEnd: {
    //         hour: 8,
    //         minute: 30,
    //       },
    //     },
    //   ],
    //   experimental: true,
    // },
    {
      id: '5',
      dojo: DOJOS.value['branch-belem']!,
      sensei: SENSEIS.value.ubirajara!,
      art: ARTS.KENJUTSU,
      schedules: [
        {
          weekDay: WEEK_DAYS.SATURDAY,
          inPerson: true,
          timeStart: {
            hour: 13,
            minute: 30,
          },
          timeEnd: {
            hour: 15,
            minute: 30,
          },
        },
      ],
      experimental: true,
    },
  ] as const)

  const IMAGES = ref<IImage[]>([
    {
      id: '/home/hero.jpg',
      src: '/home/hero.jpg',
      location: IMAGE_LOCATIONS.HOME_HERO,
      alt: {
        [LOCALES.PT_BR]: 'Estudante treinando ao nascer do sol. Foto original do Gasshuku 2025. Editada com IA.',
        [LOCALES.EN_US]: 'Samurai training at sunrise. Original photo from Gasshuku 2025. Edited with AI.',
        [LOCALES.JA_JP]: '日の出の中で武士の訓練。合宿2025のオリジナル写真をAIで編集。',
      },
    },
    {
      id: '/home/painting.jpg',
      src: '/home/painting.jpg',
      location: IMAGE_LOCATIONS.HOME_PAINTING,
      alt: {
        [LOCALES.PT_BR]: 'Pintura floral com uma frase filosófica.',
        [LOCALES.EN_US]: 'Floral painting with a philosophical phrase.',
        [LOCALES.JA_JP]: '哲学的な言葉を添えた花の絵。',
      },
    },
    {
      id: '/home/school/combat.jpg',
      src: '/home/school/combat.jpg',
      location: IMAGE_LOCATIONS.HOME_SCHOOL,
      alt: {
        [LOCALES.PT_BR]: 'Demonstração de Tameshigiri. Foto original do evento Mostra Japão 2026.',
        [LOCALES.EN_US]: 'Tameshigiri demonstration. Original photo from the Mostra Japão 2026 event.',
        [LOCALES.JA_JP]: '試し斬りの演武。Mostra Japão 2026のイベントで撮影したオリジナル写真。',
      },
    },
    {
      id: '/home/school/demonstration.jpg',
      src: '/home/school/demonstration.jpg',
      location: IMAGE_LOCATIONS.HOME_SCHOOL,
      alt: {
        [LOCALES.PT_BR]: 'Pratica de Bojutsu. Foto original do Gasshuku 2024. Editada com IA.',
        [LOCALES.EN_US]: 'Bōjutsu practice. Original photo from Gasshuku 2024. Edited with AI.',
        [LOCALES.JA_JP]: '棒術の稽古。Gasshuku 2024で撮影したオリジナル写真。AIで編集。',
      },
    },
    {
      id: '/home/school/meditation.jpg',
      src: '/home/school/meditation.jpg',
      location: IMAGE_LOCATIONS.HOME_SCHOOL,
      alt: {
        [LOCALES.PT_BR]: 'Treinamento meditativo. Foto original.',
        [LOCALES.EN_US]: 'Meditative training. Original photo.',
        [LOCALES.JA_JP]: '瞑想を取り入れた稽古。オリジナル写真。',
      },
    },
    {
      id: '/home/school/formation.jpg',
      src: '/home/school/formation.jpg',
      location: IMAGE_LOCATIONS.HOME_SCHOOL,
      alt: {
        [LOCALES.PT_BR]: 'Kenjutsu, grupo em formação. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/kenjutsu/meditation.jpg',
      src: '/arts/kenjutsu/meditation.jpg',
      location: IMAGE_LOCATIONS.ARTS_KENJUTSU_COVER,
      alt: {
        [LOCALES.PT_BR]: 'Kenjutsu, aluno em meditação. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/kenjutsu/concentration.jpg',
      src: '/arts/kenjutsu/concentration.jpg',
      location: IMAGE_LOCATIONS.ARTS_KENJUTSU,
      alt: {
        [LOCALES.PT_BR]: 'Kenjutsu, aluno concentrado. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/kenjutsu/combat.jpg',
      src: '/arts/kenjutsu/combat.jpg',
      location: IMAGE_LOCATIONS.ARTS_KENJUTSU,
      alt: {
        [LOCALES.PT_BR]: 'Kenjutsu, senseis em demonstração de combate. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/kenjutsu/group-training.jpg',
      src: '/arts/kenjutsu/group-training.jpg',
      location: IMAGE_LOCATIONS.ARTS_KENJUTSU,
      alt: {
        [LOCALES.PT_BR]: 'Kenjutsu, treinamento em grupo no Gasshuku 2025. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/kenjutsu/formation.jpg',
      src: '/arts/kenjutsu/formation.jpg',
      alt: {
        [LOCALES.PT_BR]: 'Kenjutsu, grupo em formação. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/bojutsu/combat.jpg',
      src: '/arts/bojutsu/combat.jpg',
      location: IMAGE_LOCATIONS.ARTS_BOJUTSU_COVER,
      alt: {
        [LOCALES.PT_BR]: 'Bojutsu, senseis em demonstração de combate. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/bojutsu/class.jpg',
      src: '/arts/bojutsu/class.jpg',
      location: IMAGE_LOCATIONS.ARTS_BOJUTSU,
      alt: {
        [LOCALES.PT_BR]: 'Bojutsu, grupo na praia durante aula. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/bojutsu/demonstation.jpg',
      src: '/arts/bojutsu/demonstation.jpg',
      location: IMAGE_LOCATIONS.ARTS_BOJUTSU,
      alt: {
        [LOCALES.PT_BR]: 'Bojutsu, grupo em demonstraçãol no Medieval Experience 2026. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/bojutsu/training.jpg',
      src: '/arts/bojutsu/training.jpg',
      location: IMAGE_LOCATIONS.ARTS_BOJUTSU,
      alt: {
        [LOCALES.PT_BR]: 'Bojutsu, grupo em treinamento. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/doryu/hakama.jpg',
      src: '/arts/doryu/hakama.jpg',
      location: IMAGE_LOCATIONS.ARTS_DORYU_COVER,
      alt: {
        [LOCALES.PT_BR]: 'Doryu, visão superior de um hakama. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/doryu/meditation.jpg',
      src: '/arts/doryu/meditation.jpg',
      location: IMAGE_LOCATIONS.ARTS_DORYU,
      alt: {
        [LOCALES.PT_BR]: 'Doryu, sensei em meditação. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
    {
      id: '/arts/doryu/meditation-beach.jpg',
      src: '/arts/doryu/meditation-beach.jpg',
      location: IMAGE_LOCATIONS.ARTS_DORYU,
      alt: {
        [LOCALES.PT_BR]: 'Doryu, sensei em meditação na praia. Foto original.',
        [LOCALES.EN_US]: '',
        [LOCALES.JA_JP]: '',
      },
    },
  ])

  return {
    showTips,
    toggleShowTips,
    SENSEIS,
    DOJOS,
    CLASSES,
    IMAGES,
  }
})
