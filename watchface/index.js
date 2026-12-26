import * as hmUI from '@zos/ui'
import { Time, Battery, Step, HeartRate } from '@zos/sensor'
import { POSITIONS } from './anneau'

const time = new Time()
const batterie = new Battery()
const pas = new Step()
const cardio = new HeartRate()

const JOURS = ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM']
const MOIS = ['JANV', 'FÉVR', 'MARS', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC']

// La position dans la liste = le code météo de Zepp OS
const METEO = [
  'eclaircies', 'pluie', 'neige', 'soleil', 'nuage',      // 0 à 4
  'pluie', 'neige', 'pluie', 'neige', 'neige',             // 5 à 9
  'pluie', 'brouillard', 'neige', 'brouillard', 'brouillard', // 10 à 14
  'orage', 'neige', 'brouillard', 'pluie', 'pluie',        // 15 à 19
  'orage', 'pluie', 'brouillard', 'brouillard', 'pluie',   // 20 à 24
  'inconnu', 'nuage', 'pluie', 'nuit',                  // 25 à 28
]

// 5 devient "05"
function deuxChiffres(n) {
  return String(n).padStart(2, '0')
}

// Donne le numéro de l'image selon le pourcentage
function numeroPile(niveau) {
  if (niveau <= 5) return 0
  if (niveau <= 15) return 1
  if (niveau <= 35) return 2
  if (niveau <= 60) return 3
  if (niveau <= 85) return 4
  return 5
}

WatchFace({
  build() {
    // Le fond
    hmUI.createWidget(hmUI.widget.IMG, {
      x: 0,
      y: 0,
      src: 'fond.png',
    })

    // Les 60 segments de l'anneau
    const segments = []
    for (let i = 0; i < 60; i++) {
      segments.push(
        hmUI.createWidget(hmUI.widget.IMG, {
          x: POSITIONS[i][0],
          y: POSITIONS[i][1],
          src: `anneau/${i}.png`,
        })
      )
    }

    // L'icône du cœur
    hmUI.createWidget(hmUI.widget.IMG, {
      x: 128,
      y: 106,
      src: 'icones/coeur.png',
    })

    // L'icône des pas
    hmUI.createWidget(hmUI.widget.IMG, {
      x: 253,
      y: 366,
      src: 'icones/pas.png',
    })

    // L'icône de la batterie
    const imagePile = hmUI.createWidget(hmUI.widget.IMG, {
      x: 106,
      y: 360,
      src: 'batterie/5.png',
    })

    // Les heures, à gauche
    const heures = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 0,
      y: 112,
      w: 216,
      h: 180,
      color: 0xffffff,
      text_size: 150,
      font: 'fonts/BarlowBold.ttf',
      align_h: hmUI.align.RIGHT,
      align_v: hmUI.align.CENTER_V,
      text: '',
    })

    // Les deux-points, au milieu
    hmUI.createWidget(hmUI.widget.TEXT, {
      x: 216,
      y: 112,
      w: 34,
      h: 180,
      color: 0xff8a1f,
      text_size: 150,
      font: 'fonts/BarlowBold.ttf',
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text: ':',
    })

    // Les minutes, à droite
    const minutes = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 250,
      y: 112,
      w: 216,
      h: 180,
      color: 0xff8a1f,
      text_size: 150,
      font: 'fonts/BarlowBold.ttf',
      align_h: hmUI.align.LEFT,
      align_v: hmUI.align.CENTER_V,
      text: '',
    })

    // La date, en haut
    const date = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 0,
      y: 50,
      w: 466,
      h: 40,
      color: 0xf2f2f2,
      text_size: 32,
      font: 'fonts/BarlowSemiBold.ttf',
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text: '',
    })


    // La batterie, en bas à gauche
    const texteBatterie = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 154,
      y: 354,
      w: 90,
      h: 40,
      color: 0xf2f2f2,
      text_size: 32,
      font: 'fonts/BarlowSemiBold.ttf',
      align_h: hmUI.align.LEFT,
      align_v: hmUI.align.CENTER_V,
      text: '',
    })

    // Les pas, en bas à droite
    const textePas = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 287,
      y: 354,
      w: 100,
      h: 40,
      color: 0xf2f2f2,
      text_size: 32,
      font: 'fonts/BarlowSemiBold.ttf',
      align_h: hmUI.align.LEFT,
      align_v: hmUI.align.CENTER_V,
      text: '',
    })

    // Le cardio, en haut à gauche
    const texteCardio = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 162,
      y: 95,
      w: 80,
      h: 40,
      color: 0xf2f2f2,
      text_size: 32,
      font: 'fonts/BarlowSemiBold.ttf',
      align_h: hmUI.align.LEFT,
      align_v: hmUI.align.CENTER_V,
      text: '',
    })

    // L'icône météo
    hmUI.createWidget(hmUI.widget.IMG_LEVEL, {
      x: 255,
      y: 94,
      image_array: METEO.map((nom) => `meteo/${nom}.png`),
      image_length: METEO.length,
      type: hmUI.data_type.WEATHER_CURRENT,
    })

    // La température
    hmUI.createWidget(hmUI.widget.TEXT_IMG, {
      x: 308,
      y: 101,
      font_array: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `chiffres/${n}.png`),
      type: hmUI.data_type.WEATHER_CURRENT,
      negative_image: 'chiffres/moins.png',
      invalid_image: 'chiffres/moins.png',
      unit_en: 'chiffres/degre.png',
      unit_sc: 'chiffres/degre.png',
      unit_tc: 'chiffres/degre.png',
      align_h: hmUI.align.LEFT,
    })

    // Le titre
    hmUI.createWidget(hmUI.widget.TEXT, {
      x: 0,
      y: 273,
      w: 466,
      h: 40,
      color: 0xb8b8b8,
      text_size: 22,
      char_space: 2,
      font: 'fonts/BarlowSemiBold.ttf',
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text: 'COUCHER DU SOLEIL',
    })

    // L'heure du coucher, remplie par la montre
    hmUI.createWidget(hmUI.widget.TEXT_IMG, {
      x: 190,
      y: 307,
      font_array: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `soleil/${n}.png`),
      type: hmUI.data_type.SUN_SET,
      padding: true,
      dot_image: 'soleil/deuxpoints.png',
      align_h: hmUI.align.LEFT,
    })

    // Le séparateur
    hmUI.createWidget(hmUI.widget.IMG, {
      x: 80,
      y: 289,
      src: 'soleil/separateur.png',
    })

    const mettreAJour = () => {
      heures.setProperty(hmUI.prop.TEXT, deuxChiffres(time.getHours()))
      minutes.setProperty(hmUI.prop.TEXT, deuxChiffres(time.getMinutes()))

      const jour = JOURS[time.getDay() - 1]
      const mois = MOIS[time.getMonth() - 1]
      date.setProperty(hmUI.prop.TEXT, `${jour} ${time.getDate()} ${mois}`)

      texteBatterie.setProperty(hmUI.prop.TEXT, `${batterie.getCurrent()} %`)

      textePas.setProperty(hmUI.prop.TEXT, `${pas.getCurrent()}`)

      texteCardio.setProperty(hmUI.prop.TEXT, `${cardio.getLast()}`)

      imagePile.setProperty(hmUI.prop.SRC, `batterie/${numeroPile(batterie.getCurrent())}.png`)

      for (let i = 0; i < 60; i++) {
        segments[i].setProperty(hmUI.prop.VISIBLE, i < time.getMinutes()) // <-- À CORRIGER
      }
    }

    mettreAJour()
    time.onPerMinute(mettreAJour)

    hmUI.createWidget(hmUI.widget.WIDGET_DELEGATE, {
      resume_call: () => {
        mettreAJour()
      },
    })
  },
})