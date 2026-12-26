import * as hmUI from '@zos/ui'

WatchFace({
  onInit() {
    console.log('index page.js on init invoke')
  },

  build() {
    hmUI.createWidget(hmUI.widget.TEXT, {
      x: 0,
      y: 183,
      w: 466,
      h: 100,
      color: 0xff8a1f,
      text_size: 72,
      align_h: hmUI.align.CENTER_H,
      align_v: hmUI.align.CENTER_V,
      text: 'SALUT',
    })
  },

  onDestroy() {
    console.log('index page.js on destroy invoke')
  },
})
