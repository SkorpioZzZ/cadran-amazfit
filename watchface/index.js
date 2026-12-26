import * as hmUI from '@zos/ui'
import { Time } from '@zos/sensor'

const time = new Time()

// 5 devient "05"
function deuxChiffres(n) {
  return String(n).padStart(2, '0')
}

WatchFace({
  build() {
    // Les heures, à gauche
    const heures = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 0,
      y: 153,
      w: 208,
      h: 160,
      color: 0xffffff,
      text_size: 120,
      align_h: hmUI.align.RIGHT,
      align_v: hmUI.align.CENTER_V,
      text: '',
    })

    // Les deux-points, au milieu
    hmUI.createWidget(hmUI.widget.TEXT, {
      x: 208,
      y: 153,
      w: 50,
      h: 160,
      color: 0xff8a1f,
      text_size: 120,
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text: ':',
    })

    // Les minutes, à droite
    const minutes = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 258,
      y: 153,
      w: 208,
      h: 160,
      color: 0xff8a1f, // <-- LIGNE 1 À CHANGER
      text_size: 120,
      align_h: hmUI.align.LEFT,
      align_v: hmUI.align.CENTER_V,
      text: '',
    })

    const mettreAJour = () => {
      heures.setProperty(hmUI.prop.TEXT, deuxChiffres(time.getHours()))
      minutes.setProperty(hmUI.prop.TEXT, deuxChiffres(time.getHours())) // <-- LIGNE 2 À CHANGER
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