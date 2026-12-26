import * as hmUI from '@zos/ui'
import { Time } from '@zos/sensor'

const time = new Time()

function formatTime() {
  const hh = String(time.getHours()).padStart(2, '0')
  const mm = String(time.getMinutes()).padStart(2, '0')
  return `${hh}:${mm}`
}

WatchFace({
  onInit() {
    console.log('cadran init')
  },

  build() {
    // ÉTAPE A : on crée le texte (déjà fait, rien à changer)
    const heure = hmUI.createWidget(hmUI.widget.TEXT, {
      x: 0,
      y: 183,
      w: 466,
      h: 100,
      color: 0xff8a1f,
      text_size: 72,
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text: formatTime(),
    })

    // ÉTAPE B : le nouveau bloc commence ici
    const mettreAJour = () => {
      heure.setProperty(hmUI.prop.TEXT, formatTime())
    }

    time.onPerMinute(mettreAJour)

    hmUI.createWidget(hmUI.widget.WIDGET_DELEGATE, {
      resume_call: () => {
        mettreAJour()
      },
    })
    // le nouveau bloc finit ici
  },

  onDestroy() {
    console.log('cadran destroy')
  },
})